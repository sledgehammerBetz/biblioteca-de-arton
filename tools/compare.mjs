// Compara packs/ com um backup (o mais recente, se não disser qual).
// Serve para confirmar que extract -> build gerou packs iguais aos originais.
// Uso: npm run compare            (usa a pasta mais nova em backup/)
//      npm run compare -- backup/packs-2026-12-03-22-22-46
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { ClassicLevel } from "classic-level";
import { ROOT, PACKS } from "./lib.mjs";

let base = process.argv[2];
if (!base) {
  const dir = path.join(ROOT, "backup");
  const all = fs.existsSync(dir) ? fs.readdirSync(dir).filter(d => d.startsWith("packs-")).sort() : [];
  if (!all.length) { console.error("Nenhum backup em backup/. Rode npm run backup antes."); process.exit(1); }
  base = path.join(dir, all.at(-1));
}
base = path.resolve(ROOT, base);
console.log(`Comparando packs/ com ${path.relative(ROOT, base)}\n`);

async function read(dir) {
  // Abre uma cópia, para não mexer no backup nem no pack.
  const tmp = fs.mkdtempSync(path.join(ROOT, ".cmp-"));
  fs.cpSync(dir, tmp, { recursive: true, filter: s => !/[\\/]LOCK$/.test(s) });
  const db = new ClassicLevel(tmp, { keyEncoding: "utf8", valueEncoding: "json" });
  const m = new Map();
  for await (const [k, v] of db.iterator()) m.set(k, v);
  await db.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  return m;
}

let total = 0;
for (const pack of fs.readdirSync(base)) {
  if (!fs.existsSync(path.join(PACKS, pack))) { console.log(`✖ ${pack}: não existe em packs/`); total++; continue; }
  const A = await read(path.join(base, pack)), B = await read(path.join(PACKS, pack));
  const diff = [];
  for (const [k, v] of A) if (!B.has(k) || !isDeepStrictEqual(v, B.get(k))) diff.push(k);
  for (const k of B.keys()) if (!A.has(k)) diff.push(k);
  total += diff.length;
  console.log(diff.length ? `✖ ${pack}: ${diff.length} diferença(s), ex.: ${diff.slice(0, 3).join(", ")}` : `✔ ${pack}: igual (${A.size} registros)`);
}
console.log(total ? `\n${total} diferença(s).` : "\n✔ Packs idênticos ao backup.");
process.exit(total ? 1 : 0);
