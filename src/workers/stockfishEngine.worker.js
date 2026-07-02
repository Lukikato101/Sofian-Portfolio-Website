import stockfishSource from 'stockfish.js/stockfish.wasm.js?raw';
import wasmUrl from 'stockfish.js/stockfish.wasm?url';

const wasmPath = JSON.stringify(wasmUrl);
const patchedSource = stockfishSource.replace(
  'locateFile:function(e){return e}',
  `locateFile:function(e){return e.endsWith(".wasm")?${wasmPath}:e}`,
);

// stockfish.wasm.js is a classic worker script, not an ES module.
const runStockfish = new Function(patchedSource);
runStockfish();
