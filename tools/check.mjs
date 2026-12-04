// Confere src/packs sem compilar: JSON válido, _id/_key, ids repetidos,
// pasta inexistente e links @UUID para itens do módulo que não existem.
// Uso: npm run check   (ou npm run check -- herois-de-arton)
import fs from "node:fs";
import path from "node:path";
import { SRC, MODULE_ID, packNames, listJson, readModule } from "./lib.mjs";

const all = readModule().packs.map(p => p.name);
const wanted = packNames(process.argv.slice(2));
const ids = {};          // pack -> Set(ids de item)
const folders = {};      // pack -> Set(ids de pasta)
const docs = [];         // { pack, file, doc }
let problemas = 0;
const erro = (msg) => { problemas++; console.log("✖ " + msg); };

for (const pack of all) {
  ids[pack] = new Set(); folders[pack] = new Set();
  for (const f of listJson(path.join(SRC, pack))) {
    const rel = path.relative(SRC, f);
    let doc;
    try { doc = JSON.parse(fs.readFileSync(f, "utf8")); }
    catch (e) { if (wanted.includes(pack)) erro(`${rel}: JSON inválido (${e.message})`); continue; }
    const isFolder = doc._key?.startsWith("!folders!");
    const set = isFolder ? folders[pack] : ids[pack];
    if (wanted.includes(pack)) {
      if (!/^[A-Za-z0-9]{16}$/.test(doc._id ?? "")) erro(`${rel}: _id ausente ou fora do padrão (16 letras/números)`);
      if (!doc._key) erro(`${rel}: sem _key (o build preenche sozinho)`);
      if (set.has(doc._id)) erro(`${rel}: _id ${doc._id} repetido no pack ${pack}`);
    }
    set.add(doc._id);
    docs.push({ pack, rel, doc, isFolder });
  }
}

const re = new RegExp(`Compendium\\.${MODULE_ID}\\.([a-z0-9-]+)\\.(?:Item\\.)?([A-Za-z0-9]{16})`, "g");
for (const { pack, rel, doc, isFolder } of docs) {
  if (!wanted.includes(pack)) continue;
  if (!isFolder && doc.folder && !folders[pack].has(doc.folder)) erro(`${rel}: pasta ${doc.folder} não existe no pack`);
  if (isFolder && doc.folder && !folders[pack].has(doc.folder)) erro(`${rel}: pasta-mãe ${doc.folder} não existe no pack`);
  const text = JSON.stringify(doc);
  for (const m of text.matchAll(re)) {
    const [, p, id] = m;
    if (!ids[p]) erro(`${rel}: link para pack inexistente "${p}" (${m[0]})`);
    else if (!ids[p].has(id)) erro(`${rel}: link quebrado ${m[0]}`);
  }
}
const total = docs.filter(d => wanted.includes(d.pack) && !d.isFolder).length;
console.log(problemas ? `\n${problemas} problema(s) em ${total} itens.` : `✔ Tudo certo: ${total} itens conferidos.`);
process.exit(problemas ? 1 : 0);
