// Copia packs/ para backup/packs-<data-hora>/ antes de mexer nos compilados.
// Uso: npm run backup
import fs from "node:fs";
import path from "node:path";
import { ROOT, PACKS } from "./lib.mjs";

const stamp = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 19);
const dest = path.join(ROOT, "backup", `packs-${stamp}`);
fs.cpSync(PACKS, dest, { recursive: true, filter: s => !/[\\/]LOCK$/.test(s) });
console.log(`✔ Backup em ${path.relative(ROOT, dest)}`);
