import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import StockfishWasmWorker from "../workers/stockfishEngine.worker.js?worker";
import StockfishAsmWorker from "../workers/stockfishAsm.worker.js?worker";

const pieceValues = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

const pieceSquareTables = {
  p: [
    0, 0, 0, 0, 0, 0, 0, 0,
    5, 10, 10, -20, -20, 10, 10, 5,
    5, -5, -10, 0, 0, -10, -5, 5,
    0, 0, 0, 20, 20, 0, 0, 0,
    5, 5, 10, 25, 25, 10, 5, 5,
    10, 10, 20, 30, 30, 20, 10, 10,
    50, 50, 50, 50, 50, 50, 50, 50,
    0, 0, 0, 0, 0, 0, 0, 0,
  ],
  n: [
    -50, -40, -30, -30, -30, -30, -40, -50,
    -40, -20, 0, 5, 5, 0, -20, -40,
    -30, 5, 10, 15, 15, 10, 5, -30,
    -30, 0, 15, 20, 20, 15, 0, -30,
    -30, 5, 15, 20, 20, 15, 5, -30,
    -30, 0, 10, 15, 15, 10, 0, -30,
    -40, -20, 0, 0, 0, 0, -20, -40,
    -50, -40, -30, -30, -30, -30, -40, -50,
  ],
  b: [
    -20, -10, -10, -10, -10, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 10, 10, 5, 0, -10,
    -10, 5, 5, 10, 10, 5, 5, -10,
    -10, 0, 10, 10, 10, 10, 0, -10,
    -10, 10, 10, 10, 10, 10, 10, -10,
    -10, 5, 0, 0, 0, 0, 5, -10,
    -20, -10, -10, -10, -10, -10, -10, -20,
  ],
  r: [
    0, 0, 0, 0, 0, 0, 0, 0,
    5, 10, 10, 10, 10, 10, 10, 5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    0, 0, 0, 5, 5, 0, 0, 0,
  ],
  q: [
    -20, -10, -10, -5, -5, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 5, 5, 5, 0, -10,
    -5, 0, 5, 5, 5, 5, 0, -5,
    0, 0, 5, 5, 5, 5, 0, -5,
    -10, 5, 5, 5, 5, 5, 0, -10,
    -10, 0, 5, 0, 0, 0, 0, -10,
    -20, -10, -10, -5, -5, -10, -10, -20,
  ],
  k: [
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -20, -30, -30, -40, -40, -30, -30, -20,
    -10, -20, -20, -20, -20, -20, -20, -10,
    20, 20, 0, 0, 0, 0, 20, 20,
    20, 30, 10, 0, 0, 10, 30, 20,
  ],
};

function squareIndex(row, col) {
  return row * 8 + col;
}

function evaluateBoard(game) {
  const board = game.board();
  let score = 0;

  for (let row = 0; row < board.length; row += 1) {
    for (let col = 0; col < board[row].length; col += 1) {
      const square = board[row][col];
      if (!square) continue;
      const index = squareIndex(row, col);
      const table = pieceSquareTables[square.type] || Array(64).fill(0);
      const tableValue = square.color === "w" ? table[index] : table[63 - index];
      const sign = square.color === "w" ? 1 : -1;
      score += sign * (pieceValues[square.type] + tableValue);
    }
  }

  if (game.isCheckmate()) {
    score += game.turn() === "w" ? -100000 : 100000;
  }

  score += (game.moves().length - 20) * 5;

  return score;
}

function orderMoves(moves) {
  return moves
    .map((move) => {
      let score = 0;
      if (move.flags.includes("c") || move.flags.includes("e")) {
        score += 200 + (pieceValues[move.captured] || 0);
      }
      if (move.san.includes("x")) score += 20;
      if (move.san.includes("+")) score += 15;
      if (move.san.includes("#")) score += 40;
      if (move.promotion) score += 80;
      return { move, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((item) => item.move);
}

// Add search control (node/time limits) to avoid long blocking searches
function alphabeta(game, depth, alpha, beta, isMaximizing, ctrl = null) {
  if (depth === 0 || game.isGameOver()) {
    return evaluateBoard(game);
  }

  // Check search limits
  if (ctrl) {
    ctrl.nodes += 1;
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    if ((ctrl.nodeLimit && ctrl.nodes > ctrl.nodeLimit) || (ctrl.timeLimit && now - ctrl.startTime > ctrl.timeLimit)) {
      ctrl.stopped = true;
      return evaluateBoard(game);
    }
  }

  const moves = orderMoves(game.moves({ verbose: true }));
  if (moves.length === 0) return evaluateBoard(game);

  if (isMaximizing) {
    let best = -Infinity;
    for (const move of moves) {
      if (ctrl && ctrl.stopped) break;
      game.move(move);
      const score = alphabeta(game, depth - 1, alpha, beta, false, ctrl);
      game.undo();
      best = Math.max(best, score);
      alpha = Math.max(alpha, score);
      if (alpha >= beta) break;
    }
    return best;
  }

  let best = Infinity;
  for (const move of moves) {
    if (ctrl && ctrl.stopped) break;
    game.move(move);
    const score = alphabeta(game, depth - 1, alpha, beta, true, ctrl);
    game.undo();
    best = Math.min(best, score);
    beta = Math.min(beta, score);
    if (alpha >= beta) break;
  }
  return best;
}

// Iterative deepening with node/time limits to keep AI responsive
function findBestMoves(game, maxDepth, maxCandidates = 3, options = {}) {
  const { timeLimit = 400, nodeLimit = 20000 } = options;
  const moves = game.moves({ verbose: true });

  // Quick fallback: if very few moves, score shallow and return
  if (moves.length <= 6) {
    const scored = moves.map((move) => {
      game.move(move);
      const score = evaluateBoard(game);
      game.undo();
      return { move, score };
    });
    return scored.sort((a, b) => b.score - a.score).slice(0, maxCandidates);
  }

  const ctrl = { nodes: 0, nodeLimit, timeLimit, startTime: (typeof performance !== "undefined" ? performance.now() : Date.now()), stopped: false };
  let bestCandidates = [];

  for (let depth = 1; depth <= maxDepth; depth++) {
    const scored = moves.map((move) => {
      if (ctrl.stopped) return { move, score: -Infinity };
      game.move(move);
      const score = alphabeta(game, depth - 1, -Infinity, Infinity, game.turn() === "w", ctrl);
      game.undo();
      return { move, score };
    });

    scored.sort((a, b) => b.score - a.score);
    bestCandidates = scored.slice(0, maxCandidates);

    if (ctrl.stopped) break;
  }

  return bestCandidates;
}

function formatEvaluation(score, texts) {
  if (score >= 10000) return texts.whiteWins;
  if (score <= -10000) return texts.blackWins;
  const sign = score >= 0 ? "+" : "";
  return `${sign}${(score / 100).toFixed(1)}`;
}

function createAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  return AudioContext ? new AudioContext() : null;
}

function playTone(audioCtx, frequency, duration = 0.08, volume = 0.12, type = "triangle") {
  if (!audioCtx) return;
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  oscillator.start();
  oscillator.stop(audioCtx.currentTime + duration);
}

export default function AIChess({ lang = 'en', title = null, desc = null }) {
  const [game, setGame] = useState(new Chess());
  const [isThinking, setIsThinking] = useState(false);
  const [orientation, setOrientation] = useState("white");
  const [lastMove, setLastMove] = useState(null);
  const [soundOn, setSoundOn] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [hintMove, setHintMove] = useState(null);
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalSquares, setLegalSquares] = useState([]);
  const [boardWidth, setBoardWidth] = useState(320);
  const [showGameOverMenu, setShowGameOverMenu] = useState(false);
  const boardRef = useRef(null);

  const playStrings = {
    en: {
      ready: "Ready to play",
      thinking: "Thinking...",
      moved: "Your turn",
      yourTurn: "Your move",
      invalidMove: "Invalid move, try again",
      moveAccepted: "Move accepted, waiting on opponent...",
      check: "Check!",
      gameOverPrompt: "Game finished. Choose an action below.",
      hintTitle: "Move hint",
      historyTitle: "Move history",
      soundOn: "Sound On",
      soundOff: "Sound Off",
      showHint: "Show Hint",
      hideHint: "Hide Hint",
      flipBoard: "Flip Board",
      resetGame: "Reset",
      white: "White",
      black: "Black",
      gameOver: "Game over",
      checkmateWhite: "Checkmate! White wins",
      checkmateBlack: "Checkmate! Black wins",
      draw: "Draw",
      turnLabel: "Turn:",
      bestMoveSuggestion: "Best suggestion:",
      playAgain: "Play Again",
      youWin: "You win!",
      youLose: "You lose",
      gameDraw: "It's a draw",
      gameOverTitle: "Game Over",
      keepBoard: "Review Board",
    },
    id: {
      ready: "Siap main",
      thinking: "Sedang berpikir...",
      moved: "Giliranmu",
      yourTurn: "Giliranmu",
      invalidMove: "Gerakan tidak valid, coba lagi",
      moveAccepted: "Gerakan diterima, menunggu lawan...",
      check: "Skak!",
      gameOverPrompt: "Permainan selesai. Pilih aksi di bawah.",
      hintTitle: "Hint Gerakan",
      historyTitle: "Riwayat Gerakan",
      soundOn: "Suara On",
      soundOff: "Suara Off",
      showHint: "Tampilkan Hint",
      hideHint: "Sembunyikan Hint",
      flipBoard: "Balikkan Papan",
      resetGame: "Mulai Ulang",
      white: "Putih",
      black: "Hitam",
      gameOver: "Permainan selesai",
      checkmateWhite: "Skakmat! Putih menang",
      checkmateBlack: "Skakmat! Hitam menang",
      draw: "Seri",
      turnLabel: "Giliran:",
      bestMoveSuggestion: "Saran terbaik:",
      playAgain: "Main Lagi",
      youWin: "Kamu menang!",
      youLose: "Kamu kalah",
      gameDraw: "Permainan seri",
      gameOverTitle: "Permainan Selesai",
      keepBoard: "Lihat Papan",
    },
    ja: {
      ready: "プレイの準備ができました",
      thinking: "思考中...",
      moved: "あなたの番です",
      yourTurn: "あなたの番です",
      invalidMove: "無効な手です。もう一度試してください",
      moveAccepted: "手が受け入れられました。相手の番です...",
      check: "チェック!",
      gameOverPrompt: "ゲームが終了しました。以下の操作を選択してください。",
      hintTitle: "ヒント",
      historyTitle: "手の履歴",
      soundOn: "サウンド On",
      soundOff: "サウンド Off",
      showHint: "ヒントを表示",
      hideHint: "ヒントを非表示",
      flipBoard: "盤を反転",
      resetGame: "リセット",
      white: "白",
      black: "黒",
      gameOver: "ゲーム終了",
      checkmateWhite: "チェックメイト！白の勝ち",
      checkmateBlack: "チェックメイト！黒の勝ち",
      draw: "引き分け",
      turnLabel: "手番:",
      bestMoveSuggestion: "最善の候補:",
      playAgain: "もう一度プレイ",
      youWin: "あなたの勝ち!",
      youLose: "あなたの負け",
      gameDraw: "引き分けです",
      gameOverTitle: "ゲーム終了",
      keepBoard: "盤面を見る",
    },
  };

  const cleanPlayStrings = {
    en: {
      ...playStrings.en,
      evaluationLabel: "Position evaluation:",
      whiteWins: "White wins",
      blackWins: "Black wins",
    },
    id: {
      ...playStrings.id,
      evaluationLabel: "Evaluasi posisi:",
      whiteWins: "Putih menang",
      blackWins: "Hitam menang",
    },
    ja: {
      ready: "準備できました",
      thinking: "考え中...",
      moved: "あなたの番です",
      yourTurn: "あなたの番です",
      invalidMove: "その手は使えません",
      moveAccepted: "手を進めました",
      check: "チェック!",
      gameOverPrompt: "ゲーム終了です",
      hintTitle: "ヒント",
      historyTitle: "手の履歴",
      soundOn: "音あり",
      soundOff: "音なし",
      showHint: "ヒントを見る",
      hideHint: "ヒントを隠す",
      flipBoard: "盤を反転",
      resetGame: "リセット",
      white: "白",
      black: "黒",
      gameOver: "ゲーム終了",
      checkmateWhite: "チェックメイト! 白の勝ち",
      checkmateBlack: "チェックメイト! 黒の勝ち",
      draw: "引き分け",
      turnLabel: "手番:",
      bestMoveSuggestion: "おすすめ:",
      evaluationLabel: "局面評価:",
      whiteWins: "白の勝ち",
      blackWins: "黒の勝ち",
      playAgain: "もう一度",
      youWin: "勝ち!",
      youLose: "負け",
      gameDraw: "引き分け",
      gameOverTitle: "終了",
      keepBoard: "盤面を見る",
    },
  };

  const texts = cleanPlayStrings[lang] || cleanPlayStrings.en;
  const [engineMessage, setEngineMessage] = useState(texts.ready);
  const audioCtxRef = useRef(null);
  const thinkingTimeoutRef = useRef(null);
  const engineRef = useRef(null);
  const engineReadyRef = useRef(false);
  const engineModeRef = useRef("none");
  const engineInitAttemptRef = useRef(0);
  const pendingEnginePromises = useRef([]);

  const ENGINE_WORKERS = [
    { mode: "wasm", WorkerCtor: StockfishWasmWorker },
    { mode: "asm", WorkerCtor: StockfishAsmWorker },
  ];

  function isEngineUsable() {
    return Boolean(engineRef.current && engineReadyRef.current);
  }

  useEffect(() => {
    if (isThinking) return undefined;
    const timeoutId = window.setTimeout(() => setEngineMessage(texts.ready), 0);
    return () => window.clearTimeout(timeoutId);
  }, [isThinking, texts.ready]);

  function attachEngineHandlers(worker) {
    worker.onmessage = (evt) => {
      const data = typeof evt.data === "string" ? evt.data : evt.data?.data ?? evt.data;
      if (typeof data === "string" && data.startsWith("bestmove")) {
        const parts = data.split(" ");
        const best = parts[1];
        pendingEnginePromises.current.forEach((pending) => pending.resolve(best));
        pendingEnginePromises.current = [];
      } else if (typeof data === "string" && (data.includes("uciok") || data.includes("readyok"))) {
        engineReadyRef.current = true;
      }
    };

    worker.onerror = () => {
      if (engineRef.current === worker) {
        stopEngine();
        tryNextEngine();
      }
    };
  }

  function bootEngineWorker(worker, mode) {
    engineRef.current = worker;
    engineModeRef.current = mode;
    engineReadyRef.current = false;
    attachEngineHandlers(worker);
    worker.postMessage("uci");
    worker.postMessage("isready");
  }

  function tryNextEngine() {
    const nextIndex = engineInitAttemptRef.current;
    engineInitAttemptRef.current += 1;
    const candidate = ENGINE_WORKERS[nextIndex];
    if (!candidate) {
      engineRef.current = null;
      engineModeRef.current = "local";
      return;
    }

    try {
      const worker = new candidate.WorkerCtor();
      bootEngineWorker(worker, candidate.mode);
      window.setTimeout(() => {
        if (engineRef.current === worker && !engineReadyRef.current) {
          stopEngine();
          tryNextEngine();
        }
      }, 2500);
    } catch (error) {
      tryNextEngine();
    }
  }

  function initEngine() {
    if (engineRef.current || engineInitAttemptRef.current > 0) return;
    tryNextEngine();
  }

  function stopEngine() {
    try {
      if (engineRef.current) {
        engineRef.current.terminate();
        engineRef.current = null;
      }
      engineReadyRef.current = false;
      engineModeRef.current = "none";
    } catch (e) {
      // ignore
    }
  }

  function requestEngineBestMove(fen, movetime = 200) {
    return new Promise((resolve, reject) => {
      if (!isEngineUsable()) {
        return reject(new Error("engine-not-ready"));
      }
      pendingEnginePromises.current.push({ resolve, reject });
      try {
        engineRef.current.postMessage(`position fen ${fen}`);
        engineRef.current.postMessage(`go movetime ${movetime}`);
      } catch (err) {
        pendingEnginePromises.current = pendingEnginePromises.current.filter(p => p.resolve !== resolve);
        reject(err);
      }
      // safety timeout
      setTimeout(() => {
        const idx = pendingEnginePromises.current.findIndex(p => p.resolve === resolve);
        if (idx !== -1) {
          pendingEnginePromises.current.splice(idx, 1);
          reject(new Error('engine-timeout'));
        }
      }, movetime + 800);
    });
  }

  const isGameOver = game.isGameOver();
  const currentEvaluation = formatEvaluation(evaluateBoard(game), texts);

  useEffect(() => {
    // init engine on mount
    initEngine();
    return () => stopEngine();
  }, []);

  const measureBoardWidth = () => {
    const measured = boardRef.current?.getBoundingClientRect().width;
    const nextWidth = measured && measured > 0 ? Math.min(Math.floor(measured), 520) : 320;
    setBoardWidth((prev) => (prev === nextWidth ? prev : nextWidth));
  };

  useLayoutEffect(() => {
    const rafId = window.requestAnimationFrame(measureBoardWidth);
    measureBoardWidth();
    let observer;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measureBoardWidth);
      if (boardRef.current) {
        observer.observe(boardRef.current);
      }
    }

    window.addEventListener("resize", measureBoardWidth);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      window.removeEventListener("resize", measureBoardWidth);
    };
  }, []);

  useEffect(() => {
    if (!showHint || isGameOver) {
      setHintMove(null);
      return;
    }

    // Prefer engine hint (fast) if available
    if (isEngineUsable()) {
      requestEngineBestMove(game.fen(), 150)
        .then((bestMoveUCI) => {
          // convert UCI like e2e4 or e7e8q to SAN by trying moves
          try {
            const g = new Chess(game.fen());
            const promotion = bestMoveUCI.length > 4 ? bestMoveUCI[4] : 'q';
            const move = g.move({ from: bestMoveUCI.slice(0, 2), to: bestMoveUCI.slice(2, 4), promotion });
            setHintMove(move ? move.san : null);
          } catch (e) {
            setHintMove(null);
          }
        })
        .catch(() => {
          const best = findBestMoves(game, 3, 1);
          setHintMove(best[0]?.move?.san ?? null);
        });
    } else {
      const best = findBestMoves(game, 3, 1);
      setHintMove(best[0]?.move?.san ?? null);
    }
  }, [game, showHint, isGameOver]);

  useEffect(() => {
    return () => {
      if (thinkingTimeoutRef.current) {
        clearTimeout(thinkingTimeoutRef.current);
      }
    };
  }, []);

  function initAudio() {
    if (!audioCtxRef.current) {
      audioCtxRef.current = createAudioContext();
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
  }

  function playMoveSound(capture = false) {
    if (!soundOn) return;
    initAudio();
    if (!audioCtxRef.current) return;
    playTone(audioCtxRef.current, capture ? 660 : 420, 0.08, 0.12, capture ? "square" : "triangle");
  }

  function playClickSound() {
    if (!soundOn) return;
    initAudio();
    if (!audioCtxRef.current) return;
    playTone(audioCtxRef.current, 520, 0.06, 0.1, "triangle");
  }

  function playErrorSound() {
    if (!soundOn) return;
    initAudio();
    if (!audioCtxRef.current) return;
    playTone(audioCtxRef.current, 220, 0.15, 0.14, "sine");
  }

  function playCheckSound() {
    if (!soundOn) return;
    initAudio();
    if (!audioCtxRef.current) return;
    playTone(audioCtxRef.current, 660, 0.1, 0.18, "square");
    playTone(audioCtxRef.current, 520, 0.08, 0.08, "triangle");
  }

  function playGameOverSound(isWin = true) {
    if (!soundOn) return;
    initAudio();
    if (!audioCtxRef.current) return;
    if (isWin) {
      playTone(audioCtxRef.current, 720, 0.18, 0.16, "triangle");
      playTone(audioCtxRef.current, 880, 0.14, 0.12, "triangle");
    } else {
      playTone(audioCtxRef.current, 180, 0.22, 0.16, "sine");
      playTone(audioCtxRef.current, 140, 0.18, 0.12, "sine");
    }
  }

  function getGameResultText(currentGame, resultTexts) {
    if (!currentGame.isGameOver()) return "";
    if (currentGame.isCheckmate()) {
      return currentGame.turn() === "w" ? resultTexts.checkmateBlack : resultTexts.checkmateWhite;
    }
    if (currentGame.isDraw()) {
      return resultTexts.draw;
    }
    return resultTexts.gameOver;
  }

  function getPlayerOutcome(currentGame) {
    if (!currentGame.isGameOver()) return null;
    if (currentGame.isDraw()) return "draw";
    if (currentGame.isCheckmate()) {
      return currentGame.turn() === "w" ? "loss" : "win";
    }
    return "draw";
  }

  function getGameOverHeadline(currentGame, resultTexts) {
    const outcome = getPlayerOutcome(currentGame);
    if (outcome === "win") return resultTexts.youWin;
    if (outcome === "loss") return resultTexts.youLose;
    return resultTexts.gameDraw;
  }

  function handleGameEnd(currentGame, playerWon = null) {
    const outcome = playerWon ?? getPlayerOutcome(currentGame);
    setShowGameOverMenu(true);
    setEngineMessage(getGameResultText(currentGame, texts));
    playGameOverSound(outcome === "win");
  }

  function makeMove(move) {
    const gameCopy = new Chess(game.fen());
    try {
      const result = gameCopy.move(move);
      return result ? gameCopy : null;
    } catch (error) {
      return null;
    }
  }

  function requestAIMove(nextGame) {
    if (!nextGame || nextGame.isGameOver()) {
      setIsThinking(false);
      setEngineMessage(texts.yourTurn);
      return;
    }

    setEngineMessage(texts.thinking);
    setIsThinking(true);
    thinkingTimeoutRef.current = setTimeout(() => {
      // Prefer engine worker for stronger & faster moves
      if (isEngineUsable()) {
        requestEngineBestMove(nextGame.fen(), 600)
          .then((bestMoveUCI) => {
            try {
              if (!bestMoveUCI || bestMoveUCI === '(none)' || bestMoveUCI === '0000') throw new Error('invalid-move');
              const promotion = bestMoveUCI.length > 4 ? bestMoveUCI[4] : 'q';
              const g = new Chess(nextGame.fen());
              const mv = g.move({ from: bestMoveUCI.slice(0, 2), to: bestMoveUCI.slice(2, 4), promotion });
              if (!mv) throw new Error('invalid-move');
              const capture = mv.flags.includes('c') || mv.flags.includes('e');
              setGame(new Chess(g.fen()));
              setLastMove({ from: mv.from, to: mv.to });
              if (g.isGameOver()) {
                handleGameEnd(g);
                setIsThinking(false);
                return;
              }
              if (g.inCheck()) {
                setEngineMessage(texts.check);
                playCheckSound();
              } else {
                setEngineMessage(texts.moved);
              }
              setIsThinking(false);
              playMoveSound(capture);
            } catch (e) {
              doLocalSearch(nextGame);
            }
          })
          .catch(() => doLocalSearch(nextGame));
      } else {
        doLocalSearch(nextGame);
      }
    }, 900);
  }

  // fallback local search wrapped as function
  function doLocalSearch(searchGame) {
    const moveCount = searchGame.history().length;
    const depth = moveCount < 10 ? 5 : moveCount < 22 ? 4 : 3;
    const bestMoves = findBestMoves(searchGame, depth, 3, { timeLimit: 900, nodeLimit: 45000 });
    if (bestMoves.length === 0) {
      setIsThinking(false);
      setEngineMessage(texts.yourTurn);
      return;
    }

    let chosenMove = bestMoves[0];
    if (bestMoves[1] && bestMoves[0].score - bestMoves[1].score < 140 && Math.random() < 0.3) {
      chosenMove = bestMoves[1];
    }

    const capture = chosenMove.move.flags.includes('c') || chosenMove.move.flags.includes('e');
    const updatedGame = new Chess(searchGame.fen());
    updatedGame.move(chosenMove.move);
    setGame(updatedGame);
    setLastMove({ from: chosenMove.move.from, to: chosenMove.move.to });
    if (updatedGame.isGameOver()) {
      handleGameEnd(updatedGame);
      setIsThinking(false);
      return;
    }
    if (updatedGame.inCheck()) {
      setEngineMessage(texts.check);
      playCheckSound();
    } else {
      setEngineMessage(texts.moved);
    }
    setIsThinking(false);
    playMoveSound(capture);
  }

  function onDrop(sourceSquare, targetSquare) {
    if (isThinking || isGameOver) return false;

    const move = {
      from: sourceSquare,
      to: targetSquare,
      promotion: "q",
    };

    const updatedGame = makeMove(move);
    if (!updatedGame) {
      setEngineMessage(texts.invalidMove);
      playErrorSound();
      return false;
    }

    setGame(updatedGame);
    setLastMove({ from: sourceSquare, to: targetSquare });
    if (updatedGame.isGameOver()) {
      handleGameEnd(updatedGame);
      return true;
    }
    if (updatedGame.inCheck()) {
      setEngineMessage(texts.check);
      playCheckSound();
    } else {
      setEngineMessage(texts.moveAccepted);
    }
    playClickSound();
    setIsThinking(true);
    requestAIMove(updatedGame);

    return true;
  }

  // Click-to-move: select piece, show legal squares, click destination to move
  function onSquareClick(square) {
    if (isThinking || isGameOver) return;

    const piece = game.get(square);

    // If there is an active selection
    if (selectedSquare) {
      // clicking the same square clears selection
      if (selectedSquare === square) {
        setSelectedSquare(null);
        setLegalSquares([]);
        return;
      }

      // if square is legal destination, make move
      if (legalSquares.includes(square)) {
        const move = { from: selectedSquare, to: square, promotion: 'q' };
        const updatedGame = makeMove(move);
        if (!updatedGame) {
          setEngineMessage(texts.invalidMove);
          playErrorSound();
          setSelectedSquare(null);
          setLegalSquares([]);
          return;
        }

        setGame(updatedGame);
        setLastMove({ from: selectedSquare, to: square });
        setSelectedSquare(null);
        setLegalSquares([]);
        if (updatedGame.isGameOver()) {
          handleGameEnd(updatedGame);
          return;
        }
        if (updatedGame.inCheck()) {
          setEngineMessage(texts.check);
          playCheckSound();
        } else {
          setEngineMessage(texts.moveAccepted);
        }
        playClickSound();
        setIsThinking(true);
        requestAIMove(updatedGame);
        return;
      }

      // clicking another piece of same color switches selection
      if (piece && piece.color === game.turn()) {
        setSelectedSquare(square);
        const moves = game.moves({ square, verbose: true }) || [];
        setLegalSquares(moves.map((m) => m.to));
        return;
      }

      // otherwise clear selection
      setSelectedSquare(null);
      setLegalSquares([]);
      return;
    }

    // No active selection: if clicked own piece, select and show moves
    if (piece && piece.color === game.turn()) {
      setSelectedSquare(square);
      const moves = game.moves({ square, verbose: true }) || [];
      setLegalSquares(moves.map((m) => m.to));
    }
  }

  function resetGame() {
    setGame(new Chess());
    setIsThinking(false);
    setLastMove(null);
    setHintMove(null);
    setSelectedSquare(null);
    setLegalSquares([]);
    setShowGameOverMenu(false);
    setShowHint(false);
    setEngineMessage(playStrings[lang]?.ready || playStrings.en.ready);
    if (thinkingTimeoutRef.current) {
      clearTimeout(thinkingTimeoutRef.current);
    }
  }

  function flipBoard() {
    setOrientation((current) => (current === "white" ? "black" : "white"));
  }

  function toggleSound() {
    if (!soundOn) {
      initAudio();
      playClickSound();
    }
    setSoundOn((current) => !current);
  }

  function toggleHint() {
    setShowHint((current) => !current);
  }

  const historyMoves = game.history().join(", ");
  const playerOutcome = getPlayerOutcome(game);
  const gameOverHeadline = isGameOver ? getGameOverHeadline(game, texts) : "";
  const gameOverDetail = isGameOver ? getGameResultText(game, texts) : "";
  const squareHighlightStyles = lastMove
    ? {
        [lastMove.from]: { backgroundColor: "rgba(124, 58, 237, 0.35)" },
        [lastMove.to]: { backgroundColor: "rgba(79, 70, 229, 0.45)" },
      }
    : {};
  // combine with selection and legal move dots
  const combinedSquareStyles = { ...squareHighlightStyles };
  if (selectedSquare) {
    combinedSquareStyles[selectedSquare] = {
      ...(combinedSquareStyles[selectedSquare] || {}),
      boxShadow: "inset 0 0 0 4px rgba(99,102,241,0.45)",
    };
  }
  for (const sq of legalSquares || []) {
    combinedSquareStyles[sq] = {
      ...(combinedSquareStyles[sq] || {}),
      backgroundImage: "radial-gradient(circle at center, rgba(79,70,229,0.95) 0 18%, transparent 19%)",
    };
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">{title || "Main Catur Interaktif"}</h2>
            <p className="text-zinc-400 mt-2 max-w-2xl">
              {desc || "Bermain dengan papan yang menampilkan indikator berpikir, suara gerakan, dan saran langkah interaktif."}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={flipBoard}
              className="rounded-2xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm font-semibold transition hover:bg-zinc-700"
            >
              {texts.flipBoard}
            </button>
            <button
              type="button"
              onClick={resetGame}
              className="rounded-2xl border border-violet-500 bg-violet-500/10 px-4 py-3 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/20"
            >
              {texts.resetGame}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                soundOn
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20"
                  : "border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
              }`}
            >
              {soundOn ? texts.soundOn : texts.soundOff}
            </button>
            <button
              type="button"
              onClick={toggleHint}
              className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                showHint
                  ? "border-sky-500 bg-sky-500/10 text-sky-200 hover:bg-sky-500/20"
                  : "border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
              }`}
            >
              {showHint ? texts.hideHint : texts.showHint}
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-[#0b0b12] p-5 border border-zinc-800 shadow-[0_30px_80px_rgba(15,23,42,0.4)]">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-sm text-zinc-400">
                {isThinking ? (
                  <span className="inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-violet-400" />
                ) : (
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                )}
                <span>{engineMessage}</span>
              </div>
              <div className="text-zinc-400 text-sm">
                {texts.evaluationLabel} <span className="text-white">{currentEvaluation}</span>
              </div>
            </div>
            <span className="text-zinc-400 text-sm">
              {isGameOver
                ? texts.gameOver
                : `${texts.turnLabel} ${game.turn() === "w" ? texts.white : texts.black}`}
            </span>
          </div>

          <div ref={boardRef} className="relative mx-auto w-full max-w-[520px] aspect-square select-none touch-none">
            <div
              className="mx-auto"
              style={{
                width: Math.min(Math.max(240, boardWidth), 520),
                height: Math.min(Math.max(240, boardWidth), 520),
              }}
            >
              <Chessboard
                position={game.fen()}
                onPieceDrop={onDrop}
                onSquareClick={onSquareClick}
                boardOrientation={orientation}
                arePiecesDraggable={!isThinking && !isGameOver}
                boardWidth={Math.min(Math.max(240, boardWidth), 520)}
                snapToCursor={true}
                dropOffBoardAction="snapback"
                animationDuration={220}
                customBoardStyle={{
                  borderRadius: "1.5rem",
                  boxShadow: "0 25px 70px rgba(15, 23, 42, 0.65)",
                  touchAction: "none",
                  userSelect: "none",
                  WebkitTapHighlightColor: "transparent",
                }}
                customDarkSquareStyle={{ backgroundColor: "#27272a" }}
                customLightSquareStyle={{ backgroundColor: "#f8f2e7" }}
                customDropSquareStyle={{
                  boxShadow: "inset 0 0 0 4px rgba(79, 70, 229, 0.55)",
                }}
                customSquareStyles={combinedSquareStyles}
              />
            </div>

            {isGameOver && showGameOverMenu && (
              <div
                className="absolute inset-0 z-20 flex items-center justify-center rounded-3xl bg-[#0b0b12]/80 p-4 backdrop-blur-sm"
                role="dialog"
                aria-modal="true"
                aria-labelledby="chess-game-over-title"
              >
                <div className="w-full max-w-sm rounded-3xl border border-zinc-700 bg-zinc-900/95 p-6 text-center shadow-2xl shadow-violet-950/40">
                  <div
                    className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${
                      playerOutcome === "win"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : playerOutcome === "loss"
                          ? "bg-rose-500/15 text-rose-300"
                          : "bg-amber-500/15 text-amber-300"
                    }`}
                  >
                    <i
                      className={
                        playerOutcome === "win"
                          ? "ri-trophy-line"
                          : playerOutcome === "loss"
                            ? "ri-emotion-sad-line"
                            : "ri-scales-3-line"
                      }
                    />
                  </div>

                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-violet-300">
                    {texts.gameOverTitle}
                  </p>
                  <h3 id="chess-game-over-title" className="text-2xl font-bold text-white">
                    {gameOverHeadline}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">{gameOverDetail}</p>
                  <p className="mt-3 text-xs text-zinc-500">{texts.gameOverPrompt}</p>

                  <div className="mt-6 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={resetGame}
                      className="rounded-2xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-900/30"
                    >
                      {texts.playAgain}
                    </button>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={flipBoard}
                        className="rounded-2xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-zinc-700"
                      >
                        {texts.flipBoard}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowGameOverMenu(false)}
                        className="rounded-2xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-zinc-700"
                      >
                        {texts.keepBoard}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {showHint && hintMove && !isGameOver && (
            <div className="mt-6 rounded-2xl border border-sky-500/40 bg-sky-500/5 p-4 text-sm text-sky-100">
              <h3 className="font-semibold text-white mb-2">{texts.hintTitle}</h3>
              <p>{`${texts.bestMoveSuggestion} ${hintMove}`}</p>
            </div>
          )}

          {historyMoves && (
            <div className="mt-6 rounded-2xl border border-zinc-800 bg-[#09090b] p-4 text-sm text-zinc-400">
              <h3 className="font-semibold text-white mb-2">{texts.historyTitle}</h3>
              <p>{historyMoves}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
