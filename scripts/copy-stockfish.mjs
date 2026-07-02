import { copyFileSync, mkdirSync, existsSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const pkgDir = join(root, "node_modules", "stockfish.js");
const outDir = join(root, "public", "stockfish");
const PKG_VERSION = "10.0.2";
const CDN_BASE = `https://cdn.jsdelivr.net/npm/stockfish.js@${PKG_VERSION}`;

const files = ["stockfish.js", "stockfish.wasm.js", "stockfish.wasm"];

mkdirSync(outDir, { recursive: true });

async function ensureFile(file) {
  const src = join(pkgDir, file);
  const dest = join(outDir, file);

  if (existsSync(src)) {
    copyFileSync(src, dest);
    console.log(`[copy-stockfish] copied ${file} from node_modules`);
    return;
  }

  const url = `${CDN_BASE}/${file}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`[copy-stockfish] failed to fetch ${url}: ${response.status}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  writeFileSync(dest, buffer);
  console.log(`[copy-stockfish] downloaded ${file} from jsDelivr`);
}

for (const file of files) {
  await ensureFile(file);
}

console.log("[copy-stockfish] stockfish assets ready in public/stockfish/");
