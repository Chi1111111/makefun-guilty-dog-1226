import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";

if (!existsSync(source)) throw new Error("entry.jpg not found beside main.ts");
const size = statSync(source).size;
if (size <= 10 * 1024) throw new Error(`entry.jpg too small: ${size} bytes`);
const header = readFileSync(source).subarray(0, 3);
if (header[0] !== 0xff || header[1] !== 0xd8 || header[2] !== 0xff) {
  throw new Error("entry.jpg is not a valid JPEG file");
}

mkdirSync(outDir, { recursive: true });
const destination = join(outDir, "entry.jpg");
copyFileSync(source, destination);
console.log(JSON.stringify({ ok: true, file: "entry.jpg", bytes: size }));
