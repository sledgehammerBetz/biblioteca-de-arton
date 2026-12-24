// Cria um item novo em src/packs a partir de um modelo de templates/.
// O modelo traz só o essencial (tipo, ícone, fonte, descrição); o Foundry preenche o resto
// com os valores padrão do sistema ao abrir o item.
//
// Uso:
//   npm run novo -- <pack> "<Pasta › Subpasta>" <modelo> "<Nome>" [opções]
// Exemplo:
//   npm run novo -- deuses-de-arton "Poderes Concedidos › Marah" poder-concedido "Paz Interior" --fonte "T20 - Deuses de Arton (pág. 47)" --subtipo Marah
// Opções:
//   --fonte "<livro (pág. N)>"   preenche system.source (formato da seção 4)
//   --subtipo <texto>            preenche system.subtipo (deus, distinção, classe...)
//   --criar-pastas               cria as pastas que ainda não existem
// Sem argumentos: lista os modelos.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { ROOT, SRC, packNames, listJson, safeName, fillKeys } from "./lib.mjs";
import { converteItem } from "./efeitos-v14.mjs";

const MODELOS = path.join(ROOT, "templates");
const modelos = fs.readdirSync(MODELOS).filter(f => f.endsWith(".json")).map(f => f.slice(0, -5)).sort();

const args = process.argv.slice(2);
const opc = {}; const pos = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--criar-pastas") opc.criarPastas = true;
  else if (args[i] === "--fonte") opc.fonte = args[++i];
  else if (args[i] === "--subtipo") opc.subtipo = args[++i];
  else pos.push(args[i]);
}
const [pack, pastaTxt, modelo, nome] = pos;
if (!pack || !pastaTxt || !modelo || !nome) {
  console.log(`Uso: npm run novo -- <pack> "<Pasta › Subpasta>" <modelo> "<Nome>" [--fonte "..."] [--subtipo X] [--criar-pastas]\n\nModelos: ${modelos.join(", ")}`);
  process.exit(1);
}
packNames([pack]); // sai com erro se o pack não existe
if (!modelos.includes(modelo)) { console.error(`Modelo "${modelo}" não existe. Modelos: ${modelos.join(", ")}`); process.exit(1); }

// ids já usados no módulo inteiro (itens e pastas)
const usados = new Set();
for (const f of listJson(SRC)) { try { usados.add(JSON.parse(fs.readFileSync(f, "utf8"))._id); } catch {} }
const LETRAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
function novoId() {
  for (;;) {
    const id = Array.from(crypto.randomBytes(16), b => LETRAS[b % LETRAS.length]).join("");
    if (!usados.has(id)) { usados.add(id); return id; }
  }
}

// pastas do pack: id -> { name, folder, dir }
const raiz = path.join(SRC, pack);
const pastas = new Map();
for (const f of listJson(raiz).filter(f => path.basename(f) === "_Folder.json")) {
  const d = JSON.parse(fs.readFileSync(f, "utf8"));
  pastas.set(d._id, { name: d.name, folder: d.folder ?? null, dir: path.dirname(f) });
}
const filhaDe = (paiId, nomePasta) =>
  [...pastas.entries()].find(([, p]) => (p.folder ?? null) === paiId && p.name === nomePasta)?.[0];

const partes = pastaTxt.split("›").map(s => s.trim()).filter(Boolean);
let paiId = null, dir = raiz;
for (const parte of partes) {
  let id = filhaDe(paiId, parte);
  if (!id) {
    if (!opc.criarPastas) {
      const irmas = [...pastas.values()].filter(p => (p.folder ?? null) === paiId).map(p => p.name).sort();
      console.error(`✖ A pasta "${parte}" não existe em ${pack}${paiId ? ` › ${partes.slice(0, partes.indexOf(parte)).join(" › ")}` : ""}.`);
      console.error(`  Pastas que existem aí: ${irmas.join(", ") || "(nenhuma)"}`);
      console.error(`  Para criar, repita o comando com --criar-pastas.`);
      process.exit(1);
    }
    id = novoId();
    const novoDir = path.join(dir, safeName(parte));
    fs.mkdirSync(novoDir, { recursive: true });
    const pasta = { name: parte, sorting: "a", folder: paiId, type: "Item", color: null, flags: {}, description: "", _id: id, sort: 0, _key: `!folders!${id}` };
    fs.writeFileSync(path.join(novoDir, "_Folder.json"), JSON.stringify(pasta, null, 2) + "\n");
    pastas.set(id, { name: parte, folder: paiId, dir: novoDir });
    console.log(`+ pasta nova: ${path.relative(ROOT, novoDir)}`);
  }
  paiId = id; dir = pastas.get(id).dir;
}

const doc = JSON.parse(fs.readFileSync(path.join(MODELOS, `${modelo}.json`), "utf8"));
doc._id = novoId();
doc.name = nome;
doc.folder = paiId;
if (opc.fonte) doc.system.source = opc.fonte;
if (opc.subtipo !== undefined) doc.system.subtipo = opc.subtipo;
converteItem(doc, {}); // preenche o tipo de melhoria de armas e equipamentos
fillKeys(doc);
const arquivo = path.join(dir, `${safeName(nome)}_${doc._id}.json`);
fs.writeFileSync(arquivo, JSON.stringify(doc, null, 2) + "\n");

console.log(`✔ ${path.relative(ROOT, arquivo)}`);
console.log(`\nPróximos passos:
  1. Escrever system.description.value (só o necessário para o item funcionar) e os efeitos.
  2. npm run listas -- ${pack}
  3. Linha no CHANGELOG.md, em "## Não lançado".
  4. npm run check -- ${pack}`);
