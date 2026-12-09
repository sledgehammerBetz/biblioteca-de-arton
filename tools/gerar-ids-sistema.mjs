// Gera tools/dados/tormenta20-<versão>.json: ids e nomes dos compêndios do sistema
// Tormenta20 e a lista de ícones dele. O npm run check usa esse arquivo para conferir
// links Compendium.tormenta20.* e imagens systems/tormenta20/*, sem baixar nada.
// Uso (precisa de git e internet; só quando o sistema mudar de versão):
//   npm run ids-sistema               (versão padrão abaixo)
//   npm run ids-sistema -- 1.5.016    (outra versão)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { load as yamlLoad } from "js-yaml";
import { ROOT } from "./lib.mjs";

const versao = process.argv[2] ?? "1.5.015";
const repo = "https://gitlab.com/vizael/Tormenta20.git";
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "t20-"));

console.log(`Baixando o sistema Tormenta20 v${versao}...`);
execFileSync("git", ["clone", "-q", "--depth", "1", "--branch", `v${versao}`, repo, tmp], { stdio: "inherit" });

function walk(dir, ext) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, ext));
    else if (!ext || e.name.endsWith(ext)) out.push(p);
  }
  return out.sort();
}

const fonte = path.join(tmp, "packs", "_source");
const packs = {};
for (const pack of fs.readdirSync(fonte).sort()) {
  const docs = {};
  for (const f of walk(path.join(fonte, pack), ".yml")) {
    const doc = yamlLoad(fs.readFileSync(f, "utf8"));
    if (!doc?._id || doc._key?.startsWith("!folders!")) continue;
    docs[doc._id] = doc.name ?? "";
  }
  packs[pack] = Object.fromEntries(Object.entries(docs).sort());
}
const icones = ["icons", "assets"].flatMap(d => walk(path.join(tmp, d)))
  .map(f => "systems/tormenta20/" + path.relative(tmp, f).split(path.sep).join("/"));

const saida = path.join(ROOT, "tools", "dados", `tormenta20-${versao}.json`);
fs.mkdirSync(path.dirname(saida), { recursive: true });
fs.writeFileSync(saida, JSON.stringify({
  _sobre: `Ids dos compêndios e ícones do sistema Tormenta20 v${versao} (${repo}, tag v${versao}). Gerado por tools/gerar-ids-sistema.mjs; não editar à mão.`,
  versao, packs, icones,
}, null, 1) + "\n");
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`✔ ${path.relative(ROOT, saida)}: ${Object.values(packs).reduce((n, p) => n + Object.keys(p).length, 0)} documentos, ${icones.length} ícones.`);
