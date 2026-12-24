// Confere src/packs sem compilar. Regras em tools/regras.json.
//
// ERROS (o check falha, o PR fica vermelho):
//   JSON inválido, _id/_key, _id repetido (no pack ou entre packs), pasta inexistente,
//   link @UUID quebrado para item do módulo ou do sistema, pack/pasta que o T20 Toolkit usa,
//   item repetido sem nenhuma diferença (Regra 3), efeito no formato antigo (Foundry V13).
// AVISOS (aparecem, mas não falham; com --estrito viram erro):
//   nome repetido entre packs, fonte fora do padrão, tipo fora da pasta certa, subtipo vazio,
//   PM no texto com custo 0, custo sem execução, custo sem PM no texto, links velhos (world.*, distincoes.*),
//   imagem que não existe, lista-mestra (docs/listas) desatualizada.
// LISTAS-MESTRAS: linha "entra" cujo item sumiu do pack e situação inválida são erro.
//
// Uso: npm run check                         (todos os packs)
//      npm run check -- herois-de-arton      (só um pack; links e repetidos olham todos)
//      npm run check -- --tudo               (lista todos os casos, não só os 10 primeiros)
//      npm run check -- --estrito            (avisos também falham)
import fs from "node:fs";
import path from "node:path";
import { ROOT, SRC, MODULE_ID, packNames, listJson, readModule } from "./lib.mjs";
import { lerLista, itensDoPack, SITUACOES } from "./listas-lib.mjs";
import { eAntigo } from "./efeitos-v14.mjs";

const args = process.argv.slice(2);
const TUDO = args.includes("--tudo");
const ESTRITO = args.includes("--estrito");
const regras = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "regras.json"), "utf8"));
const sistema = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "dados", "tormenta20-1.6.7.json"), "utf8"));
const icones = new Set(sistema.icones);
const excecoes = regras.excecoes ?? {};

const modulo = readModule();
const all = modulo.packs.map(p => p.name);
const wanted = packNames(args);

// ---------- registro de problemas ----------
const achados = new Map(); // regra -> { nivel, itens: [] }
function anota(nivel, regra, msg) {
  if (!achados.has(regra)) achados.set(regra, { nivel, itens: [] });
  achados.get(regra).itens.push(msg);
}
const erro = (regra, msg) => anota("erro", regra, msg);
const aviso = (regra, msg) => anota("aviso", regra, msg);

// ---------- leitura ----------
const ids = {};      // pack -> Set(ids de item)
const pastas = {};   // pack -> Map(id -> {name, folder})
const docs = [];     // { pack, rel, doc, isFolder }
for (const pack of all) {
  ids[pack] = new Set(); pastas[pack] = new Map();
  for (const f of listJson(path.join(SRC, pack))) {
    const rel = path.relative(SRC, f).split(path.sep).join("/");
    let doc;
    try { doc = JSON.parse(fs.readFileSync(f, "utf8")); }
    catch (e) { if (wanted.includes(pack)) erro("JSON inválido", `${rel}: ${e.message}`); continue; }
    const isFolder = doc._key?.startsWith("!folders!") ?? false;
    if (wanted.includes(pack)) {
      if (!/^[A-Za-z0-9]{16}$/.test(doc._id ?? "")) erro("_id fora do padrão", `${rel}: _id ausente ou fora do padrão (16 letras/números)`);
      if (!doc._key) erro("sem _key", `${rel}: sem _key (o build preenche sozinho; rode npm run build)`);
      const set = isFolder ? pastas[pack] : ids[pack];
      if (set.has(doc._id)) erro("_id repetido no pack", `${rel}: _id ${doc._id} repetido no pack ${pack}`);
    }
    if (isFolder) pastas[pack].set(doc._id, { name: doc.name, folder: doc.folder });
    else ids[pack].add(doc._id);
    docs.push({ pack, rel, doc, isFolder });
  }
}
const itens = docs.filter(d => !d.isFolder);
const doPedido = d => wanted.includes(d.pack);

function caminho(pack, folderId) {
  const nomes = [];
  for (let id = folderId, n = 0; id && n < 20; n++) {
    const p = pastas[pack].get(id);
    if (!p) break;
    nomes.unshift(p.name);
    id = p.folder;
  }
  return nomes;
}

// ---------- T20 Toolkit (seção 2) ----------
for (const p of regras.toolkit.packs) if (!all.includes(p)) erro("T20 Toolkit", `pack "${p}" sumiu do module.json (o Toolkit procura por ele)`);
if (regras.toolkit.packComDistin && !all.some(p => p.includes("distin"))) erro("T20 Toolkit", `nenhum pack tem "distin" no nome`);
const nomesDePasta = new Set(Object.values(pastas).flatMap(m => [...m.values()].map(p => p.name)));
for (const n of regras.toolkit.pastas) if (!nomesDePasta.has(n)) erro("T20 Toolkit", `nenhuma pasta se chama "${n}"`);

// ---------- _id repetido entre packs ----------
const donoDoId = new Map();
for (const d of itens) {
  const outro = donoDoId.get(d.doc._id);
  if (outro && outro.pack !== d.pack && (doPedido(d) || doPedido(outro)))
    erro("_id repetido entre packs", `${d.doc._id}: ${outro.rel} e ${d.rel}`);
  else donoDoId.set(d.doc._id, d);
}

// ---------- item repetido (Regra 3: um item só é novo se tiver pelo menos 1 diferença) ----------
// Compara tudo o que muda no jogo: nome, tipo, texto (sem HTML), campos do system (menos fonte) e
// efeitos (chaves, valores, condições). Não contam: _id, pasta, imagem, ordem, flags e metadados.
const semHtml = v => String(v ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
const ordena = v => Array.isArray(v) ? v.map(ordena) : (v && typeof v === "object")
  ? Object.fromEntries(Object.keys(v).sort().map(k => [k, ordena(v[k])])) : v;
const assinatura = doc => {
  const { description, source, ...resto } = doc.system ?? {};
  const efeitos = (doc.effects ?? []).map(e => JSON.stringify([e.name, semHtml(e.description), e.transfer, e.disabled, e.statuses ?? [],
    (e.system?.changes ?? []).map(c => [c.key, c.type, String(c.value)])])).sort();
  return JSON.stringify([String(doc.name).trim().toLowerCase(), doc.type, semHtml(description?.value ?? description), ordena(resto), efeitos]);
};
const porAssinatura = new Map();
for (const d of itens) {
  const k = assinatura(d.doc);
  if (!porAssinatura.has(k)) porAssinatura.set(k, []);
  porAssinatura.get(k).push(d);
}
for (const lista of porAssinatura.values())
  if (lista.length > 1 && lista.some(doPedido))
    erro("Item repetido (nenhuma diferença)", `"${lista[0].doc.name}": ${lista.map(d => `${d.pack} [${d.doc._id}]`).join(", ")}`);

// ---------- nome + tipo repetido entre packs ----------
const porNome = new Map();
for (const d of itens) {
  const k = `${d.doc.type}|${String(d.doc.name).trim().toLowerCase()}`;
  if (!porNome.has(k)) porNome.set(k, []);
  porNome.get(k).push(d);
}
const okNome = excecoes.nomeRepetido ?? {};
for (const lista of porNome.values()) {
  const packsDif = new Set(lista.map(d => d.pack));
  if (packsDif.size < 2 || !lista.some(doPedido)) continue;
  if (lista.every(d => okNome[d.doc._id])) continue;
  aviso("Nome repetido entre packs", `"${lista[0].doc.name}" (${lista[0].doc.type}): ${lista.map(d => `${d.pack} [${d.doc._id}]`).join(", ")}`);
}

// ---------- por item ----------
const reFonte = regras.fonte.padroes.map(p => new RegExp(p));
const rePM = new RegExp(regras.pm.regex, "i");
const reMod = new RegExp(`Compendium\\.${MODULE_ID}\\.([a-z0-9-]+)\\.(?:Item\\.)?([A-Za-z0-9]{16})`, "g");
const reSis = /Compendium\.tormenta20\.([a-z0-9-]+)\.(?:(?:Item|Actor|JournalEntry|RollTable|Macro)\.)?([A-Za-z0-9]{16})/g;
const reMelhoria = /Compendium\.world\.item-upgrades\.ActiveEffect\.([A-Za-z0-9]{16})/g; // o sistema 1.6 cria este pack em cada mundo
const reVelho = /Compendium\.(world(?!\.item-upgrades\.)|distincoes|suplementos-de-arton[a-z-]*)\.[A-Za-z0-9.-]+/g;
const texto = v => typeof v === "string" ? v : JSON.stringify(v ?? "");

for (const d of docs) {
  if (!doPedido(d)) continue;
  const { pack, rel, doc, isFolder } = d;

  // pasta
  if (doc.folder && !pastas[pack].has(doc.folder))
    erro("Pasta inexistente", `${rel}: ${isFolder ? "pasta-mãe" : "pasta"} ${doc.folder} não existe no pack`);

  // links (no item inteiro, menos metadados: origin dos efeitos e _stats, que guarda
  // de onde o item foi copiado e não vira link na ficha)
  const semOrigem = { ...doc, _stats: undefined, effects: (doc.effects ?? []).map(({ origin, _stats, ...e }) => e) };
  const tudo = JSON.stringify(semOrigem);
  for (const m of tudo.matchAll(reMod)) {
    const [, p, id] = m;
    if (!ids[p]) erro("Link quebrado (módulo)", `${rel}: pack inexistente "${p}" (${m[0]})`);
    else if (!ids[p].has(id)) erro("Link quebrado (módulo)", `${rel}: ${m[0]}`);
  }
  for (const m of tudo.matchAll(reSis)) {
    const [, p, id] = m;
    const sp = sistema.packs[p];
    if (!sp) erro("Link quebrado (sistema)", `${rel}: pack do sistema inexistente "${p}" (${m[0]})`);
    else if (!(id in sp)) erro("Link quebrado (sistema)", `${rel}: ${m[0]}`);
  }
  for (const m of tudo.matchAll(reMelhoria))
    if (!(m[1] in sistema.packs.efeitos)) erro("Melhoria ou encanto que não existe no sistema", `${rel}: ${m[0]}`);
  for (const m of tudo.matchAll(reVelho)) aviso("Link velho (world.*, distincoes.*)", `${rel}: ${m[0]}`);
  if (isFolder) continue;

  const s = doc.system ?? {};
  const tipo = s.tipo ? `${doc.type}/${s.tipo}` : doc.type;
  const nomes = caminho(pack, doc.folder);

  // fonte
  const fonte = String(s.source ?? "").trim();
  if (!fonte) aviso("Fonte vazia", `${rel}`);
  else if (!reFonte.some(r => r.test(fonte))) aviso("Fonte fora do padrão", `${rel}: "${fonte}"`);

  // formato dos efeitos
  for (const e of (doc.effects ?? []).filter(eAntigo))
    erro("Efeito no formato do V13 (rode npm run converter-v14)", `${rel}: ${e.name}`);

  // melhorias e encantos: só nas listas do 1.6, cada um com o seu efeito
  const u = s.upgrades ?? {};
  const antigas = Object.keys(u).filter(k => /^(melhoria|encanto|materialEspecial)\d+$/.test(k) && u[k]);
  if (antigas.length) erro("Melhoria ou encanto no campo antigo (rode npm run converter-v14)", `${rel}: ${antigas.map(k => u[k]).join(", ")}`);
  const naLista = ["improvement", "material", "enchantment", "curse", "innovation"].flatMap(k => Array.isArray(u[k]) ? u[k] : []);
  const comEfeito = (doc.effects ?? []).filter(e => e.system?.upgrade?.type).map(e => e._stats?.compendiumSource);
  if (naLista.length !== comEfeito.length || naLista.some(x => !comEfeito.includes(x)))
    erro("Lista de melhorias diferente dos efeitos do item", `${rel}: ${naLista.length} na lista, ${comEfeito.length} com efeito`);

  // descrição
  if (!texto(s.description?.value ?? s.description).replace(/<[^>]*>|""/g, "").trim()) aviso("Descrição vazia", `${rel}`);

  // tipo x pasta
  const regraTipo = regras.tipos[tipo] ?? regras.tipos[doc.type];
  const livre = (regras.tiposPacksLivres ?? []).includes(pack);
  if (regraTipo?.pasta && !livre && !nomes.some(n => regraTipo.pasta.some(p => n.startsWith(p))))
    aviso(`Tipo fora da pasta (${tipo})`, `${rel}: esperado dentro de ${regraTipo.pasta.map(p => `"${p}"`).join(" ou ")}`);
  if (regraTipo?.subtipoObrigatorio && !String(s.subtipo ?? "").trim())
    aviso(`Subtipo vazio (${tipo})`, `${rel}`);

  // custo em PM (seção 5)
  if (doc.type === "poder") {
    const desc = texto(s.description?.value ?? s.description);
    const custo = Number(s.ativacao?.custo ?? 0);
    // o PM pode já ser cobrado por um efeito "ao usar" com custo (seção 5, "Opções ao usar"),
    // ou o item pode estar nas exceções aprovadas (regras.json › excecoes.pmTexto)
    const efeitoCobra = (doc.effects ?? []).some(e => e.system?.onuse && e.system.abilityUse?.custo);
    if (!custo && rePM.test(desc) && !efeitoCobra && !excecoes.pmTexto?.[doc._id]) aviso("PM no texto, custo 0", `${rel}`);
    // execução "" é o padrão do próprio sistema (446 poderes do T20 1.5.015) para PM pago junto com
    // outra ação ("quando faz um ataque, pode gastar 1 PM"); só avisa se o campo nem existe.
    if (custo && s.ativacao?.execucao === undefined) aviso("Custo em PM sem execução", `${rel}: custo ${custo}`);
    if (custo && !/\bPM\b/.test(desc) && !efeitoCobra && !excecoes.custoSemTexto?.[doc._id]) aviso("Custo em PM, mas o texto não fala em PM", `${rel}: custo ${custo}`);
  }

  // imagem
  const img = String(doc.img ?? "");
  if (img.startsWith(`modules/${MODULE_ID}/`)) {
    const local = path.join(ROOT, decodeURI(img.slice(`modules/${MODULE_ID}/`.length)));
    if (!fs.existsSync(local)) aviso("Imagem não existe", `${rel}: ${img}`);
  } else if (img.startsWith("systems/tormenta20/") && !icones.has(img)) {
    aviso("Imagem não existe", `${rel}: ${img} (não existe no sistema ${sistema.versao})`);
  }
}

// ---------- listas-mestras (docs/listas/<pack>.csv) ----------
const pendentes = [];
for (const pack of wanted) {
  const lista = lerLista(pack);
  if (!lista) { aviso("Lista-mestra ausente", `docs/listas/${pack}.csv não existe (rode npm run listas -- ${pack})`); continue; }
  const atuais = new Map(itensDoPack(pack).map(i => [i.id, i]));
  const naLista = new Set();
  for (const r of lista) {
    const onde = `docs/listas/${pack}.csv linha ${r._linha}`;
    if (!SITUACOES.includes(r.situacao)) { erro("Lista-mestra: situação inválida", `${onde}: "${r.situacao}" (use ${SITUACOES.join(", ")})`); continue; }
    if (!r.nome) erro("Lista-mestra: linha sem nome", onde);
    if (r.situacao !== "entra") continue;
    naLista.add(r.id);
    const it = atuais.get(r.id);
    if (!it) { erro("Lista-mestra: item sumiu do pack", `${onde}: "${r.nome}" [${r.id}] está como "entra" mas não existe no pack`); continue; }
    const dif = ["nome", "tipo", "pasta", "fonte"].filter(c => (r[c] ?? "") !== (it[c] ?? ""));
    if (dif.length) aviso("Lista-mestra desatualizada (rode npm run listas)", `${onde}: "${it.nome}" mudou ${dif.join(", ")}`);
  }
  for (const [id, it] of atuais) if (!naLista.has(id))
    aviso("Item fora da lista-mestra (rode npm run listas)", `${pack}: "${it.nome}" [${id}] (${it.pasta})`);
  const falta = lista.filter(r => r.situacao === "falta").length, decidir = lista.filter(r => r.situacao === "decidir").length;
  if (falta || decidir) pendentes.push(`${pack}: ${falta} falta, ${decidir} para decidir`);
}

// ---------- relatório ----------
const LIMITE = 10;
let nErros = 0, nAvisos = 0;
const linhasResumo = [];
const ordenado = [...achados.entries()].sort((a, b) => (a[1].nivel === b[1].nivel ? 0 : a[1].nivel === "erro" ? -1 : 1));
for (const [regra, { nivel, itens: lista }] of ordenado) {
  const falha = nivel === "erro" || ESTRITO;
  if (falha) nErros += lista.length; else nAvisos += lista.length;
  console.log(`\n${falha ? "✖ ERRO" : "⚠ aviso"} · ${regra}: ${lista.length}`);
  for (const l of (TUDO ? lista : lista.slice(0, LIMITE))) console.log(`   ${l}`);
  if (!TUDO && lista.length > LIMITE) console.log(`   ... e mais ${lista.length - LIMITE} (use npm run check -- --tudo)`);
  linhasResumo.push(`| ${falha ? "✖ erro" : "⚠ aviso"} | ${regra} | ${lista.length} |`);
}
const total = itens.filter(doPedido).length;
const fim = nErros
  ? `✖ ${nErros} erro(s) e ${nAvisos} aviso(s) em ${total} itens.`
  : `✔ Sem erros em ${total} itens${nAvisos ? ` (${nAvisos} aviso(s))` : ""}.`;
if (pendentes.length) console.log(`\nℹ Pendências nas listas-mestras: ${pendentes.join("; ")}.`);
console.log("\n" + fim);

// Resumo na página do GitHub Actions
if (process.env.GITHUB_STEP_SUMMARY) {
  const md = [`### npm run check`, "", fim, ""];
  if (linhasResumo.length) md.push("| Nível | Regra | Casos |", "|---|---|---|", ...linhasResumo, "");
  if (pendentes.length) md.push(`Pendências nas listas-mestras: ${pendentes.join("; ")}.`, "");
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md.join("\n") + "\n");
}
process.exit(nErros ? 1 : 0);
