// Converte os itens de src/packs do formato do Foundry V13 (sistema Tormenta20 1.5) para o do
// Foundry V14 (sistema 1.6). Item já convertido não muda, então dá para rodar de novo depois de
// trazer itens novos da versão V13. As regras estão em tools/efeitos-v14.mjs.
//
// Uso: node tools/converter-v14.mjs             (todos os packs)
//      node tools/converter-v14.mjs dragao-brasil
//      node tools/converter-v14.mjs --relatorio relatorio.md   (grava a lista de casos especiais)
//      node tools/converter-v14.mjs --seco      (só conta, não grava)
import fs from "node:fs";
import path from "node:path";
import { ROOT, SRC, packNames, listJson } from "./lib.mjs";
import { converteItem } from "./efeitos-v14.mjs";

const args = process.argv.slice(2);
const SECO = args.includes("--seco");
const iRel = args.indexOf("--relatorio");
const relatorio = iRel >= 0 ? args.splice(iRel, 2)[1] : null;
const sistema = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "dados", "tormenta20-1.6.7.json"), "utf8"));

const casos = new Map(); // caso -> [ "pack › item: detalhe" ]
let mudados = 0, efeitos = 0;
for (const pack of packNames(args)) {
  for (const f of listJson(path.join(SRC, pack))) {
    const doc = JSON.parse(fs.readFileSync(f, "utf8"));
    if (!doc._key?.startsWith("!items!")) continue;
    const mudou = converteItem(doc, sistema, (caso, detalhe) => {
      if (!casos.has(caso)) casos.set(caso, []);
      casos.get(caso).push(`${pack} › ${doc.name}: ${detalhe}`);
    });
    if (!mudou) continue;
    mudados++; efeitos += doc.effects?.length ?? 0;
    if (!SECO) fs.writeFileSync(f, JSON.stringify(doc, null, 2) + "\n");
  }
}

console.log(`${SECO ? "Mudariam" : "✔ Convertidos"}: ${mudados} itens (${efeitos} efeitos).`);
for (const [caso, lista] of casos) console.log(`   ${lista.length} · ${caso}`);
if (relatorio) {
  const md = [...casos].map(([caso, lista]) => `## ${caso} (${lista.length})\n\n${lista.map(l => `- ${l}`).join("\n")}\n`);
  fs.writeFileSync(relatorio, `# Conversão para o V14: casos especiais\n\n${md.join("\n")}`);
}
