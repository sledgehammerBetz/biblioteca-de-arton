// Gera tools/dados/tormenta20-<versão>.json: ids e nomes dos compêndios do sistema
// Tormenta20 e a lista de ícones dele. O npm run check usa esse arquivo para conferir
// links Compendium.tormenta20.* e imagens systems/tormenta20/*, sem baixar nada.
// Guarda também as condições e as melhorias/encantos oficiais, que o tools/converter-v14.mjs usa.
// Uso (precisa de git e internet; só quando o sistema mudar de versão):
//   npm run ids-sistema               (versão padrão abaixo)
//   npm run ids-sistema -- 1.6.8      (outra versão, da 1.6 em diante)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { ROOT } from "./lib.mjs";

const versao = process.argv[2] ?? "1.6.7";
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

// Desde a 1.6 a fonte dos compêndios do sistema é src/packs/<pack>/**.json (uma pasta por pack).
const fonte = path.join(tmp, "src", "packs");
const packs = {};
const condicoes = {};  // status -> campos do efeito oficial
const melhorias = {};  // identificador (pungent, formidable...) -> efeitos oficiais (um por tipo de item, se mudar)
for (const pack of fs.readdirSync(fonte).sort()) {
  const docs = {};
  for (const f of walk(path.join(fonte, pack), ".json")) {
    const doc = JSON.parse(fs.readFileSync(f, "utf8"));
    if (!doc?._id || doc._key?.startsWith("!folders!")) continue;
    docs[doc._id] = doc.name ?? "";
    if (!doc._key?.startsWith("!effects!")) continue;
    const { changes, status, onuse, abilityUse, upgrade, identifier } = doc.system;
    if (status && doc.statuses?.length)
      condicoes[doc.statuses[0]] = { nome: doc.name, changes, status };
    else if (identifier && upgrade?.type)
      (melhorias[identifier] ??= []).push({ id: doc._id, nome: doc.name, img: doc.img, description: doc.description,
        transfer: doc.transfer, disabled: doc.disabled, changes, onuse, abilityUse, upgrade });
  }
  packs[pack] = Object.fromEntries(Object.entries(docs).sort());
}
const ordenado = o => Object.fromEntries(Object.entries(o).sort(([x], [y]) => x < y ? -1 : 1));
const icones = ["icons", "assets"].flatMap(d => walk(path.join(tmp, d)))
  .map(f => "systems/tormenta20/" + path.relative(tmp, f).split(path.sep).join("/"));

const saida = path.join(ROOT, "tools", "dados", `tormenta20-${versao}.json`);
fs.mkdirSync(path.dirname(saida), { recursive: true });
fs.writeFileSync(saida, JSON.stringify({
  _sobre: `Ids dos compêndios e ícones do sistema Tormenta20 v${versao} (${repo}, tag v${versao}). Gerado por tools/gerar-ids-sistema.mjs; não editar à mão.`,
  versao, packs, condicoes: ordenado(condicoes), melhorias: ordenado(melhorias), icones,
}, null, 1) + "\n");
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`✔ ${path.relative(ROOT, saida)}: ${Object.values(packs).reduce((n, p) => n + Object.keys(p).length, 0)} documentos, ${icones.length} ícones.`);
