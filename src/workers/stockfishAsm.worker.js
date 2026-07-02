import stockfishSource from 'stockfish.js/stockfish.js?raw';

// stockfish.js is the self-contained asm.js build (no separate .wasm file).
const runStockfish = new Function(stockfishSource);
runStockfish();
