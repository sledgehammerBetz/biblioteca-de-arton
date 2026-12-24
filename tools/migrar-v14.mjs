// Converte src/packs do formato do sistema Tormenta20 1.5 (Foundry v13) para o do 1.6 (Foundry v14).
//
// Por que existe: a migração do próprio sistema pula módulos que têm manifest/download, como este.
// Sem converter, as opções "ao usar" deixam de aparecer nas janelas de rolagem e as que estavam
// ligadas viram bônus permanentes na ficha.
//
// O que muda em cada efeito:
//   changes[] com mode numérico        -> system.changes[] com type em texto
//   flags.tormenta20.onuse/self/custo… -> system.onuse e system.abilityUse
//   flags.tormenta20.condition/…       -> system.status
//   flags.tormenta20.durationScene     -> duration.expiry "sceneEnd"
//   nome da opção                      -> description (o nome passa a ser o do item, como no sistema)
// E em cada item: melhorias/encantos no campo novo e dano "padrao" que o 1.6 não resolve.
//
// Pode rodar de novo sem medo: efeito já convertido é ignorado. Serve também para itens trazidos da
// main (v13) ou exportados de uma instalação antiga.
//
// Uso: npm run migrar-v14               (converte tudo que ainda estiver no formato antigo)
//      npm run migrar-v14 -- --simular  (só mostra o que mudaria)
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT, SRC, listJson } from "./lib.mjs";

export const VERSAO_SISTEMA = "1.6.7";
export const VERSAO_CORE = "14.369";
export const reId = /^[A-Za-z0-9]{16}$/;

const MODOS = ["custom", "multiply", "add", "downgrade", "upgrade", "override"];
const USOS = ["self", "ability", "attack", "consumable", "equipment", "power", "skill", "spell"];
// Tipo de item -> tipo usado pelas melhorias e encantos do 1.6
const TIPO_MELHORIA = {
  arma: "weapon", ammo: "weapon", leve: "armor", pesada: "armor", escudo: "shield",
  esoterico: "esoteric", ferramenta: "tool", traje: "clothing", acessorio: "accessory",
};
const UUID_MELHORIA = "Compendium.world.item-upgrades.ActiveEffect.";
const ID_LANCINANTE = "ezfahJOBQ7Ql4C4G";
const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/** _id de 16 letras/números, sempre o mesmo para o mesmo texto. */
export function idFixo(texto) {
  const h = crypto.createHash("sha256").update(texto).digest();
  return Array.from({ length: 16 }, (_, i) => ABC[h[i] % ABC.length]).join("");
}

const escapa = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const reEscapa = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** "2" vira 2 e "true" vira true; "+2" e "1d6" continuam texto (é assim que o v14 grava). */
function valor(v) {
  if (typeof v !== "string") return v;
  const t = v.trim();
  if (t === "true") return true;
  if (t === "false") return false;
  return /^-?(0|[1-9]\d*)(\.\d+)?$/.test(t) ? Number(t) : v;
}

function duracao(d = {}, cena) {
  const base = { value: null, units: "seconds", expiry: null, expired: false };
  if (cena) return { ...base, expiry: "sceneEnd" };
  if (d.rounds) return { ...base, value: d.rounds, units: "rounds", expiry: "turnStart" };
  if (d.turns) return { ...base, value: d.turns, units: "turns", expiry: "turnStart" };
  if (d.seconds) return { ...base, value: d.seconds, expiry: "turnStart" };
  return base;
}

/** Chaves que o 1.5 corrigia sozinho ao carregar e o 1.6 não corrige mais em efeito já convertido. */
const chave = k => k
  .replace(/^(system\.tracos\.resistencias\.[^.]+)\.value$/, "$1.bonus")
  .replace(/^(system\.atributos\.[^.]+)\.(base|racial)$/, "$1.value");

/** Efeito que ainda está no formato do 1.5. */
export const formatoAntigo = e => Array.isArray(e.changes) || !!e.flags?.tormenta20;

/** O nome antigo sem repetir o nome do item na frente: "Item: texto" vira "texto". */
function semPrefixo(nome, item) {
  const m = nome.match(new RegExp(`^${reEscapa(item)}\\s*[:–-]\\s+(.+)$`, "is"));
  return m ? m[1].charAt(0).toUpperCase() + m[1].slice(1) : nome;
}

/** Converte um efeito. `ctx`: { alvos: Set de nomes que outra mudança procura, avisos: [] } */
export function converteEfeito(ef, item, ctx) {
  const f = ef.flags?.tormenta20 ?? {};
  const onuse = !!f.onuse;
  const antigas = ef.changes ?? [];
  const nomeAntigo = ef.name;
  const onde = `${item.name} › ${nomeAntigo}`;

  const changes = antigas.map(c => ({
    key: chave(c.key), value: valor(c.value), priority: c.priority ?? (c.mode ?? 0) * 10,
    type: MODOS[c.mode ?? 0], phase: "initial",
  }));
  // Dano por rodada (em chamas, sangrando): no 1.6 a chave é outra.
  if (!onuse) for (const c of changes) if (c.key === "dano" && c.value !== "roll") Object.assign(c, { key: "danoContinuo", type: "custom" });

  let nome = nomeAntigo, descricao = ef.description ?? "", types = [], names = [], custo = null;
  if (onuse) {
    types = USOS.filter(t => f[t]);
    names = [...new Set(String(f.items ?? "").split(/[;,]/).map(s => s.trim()).filter(Boolean))];
    // No 1.6 a lista de itens SOMA com o tipo no uso de itens (no 1.5 restringia): com lista, o tipo
    // de item sai. Perícia e atributo continuam exigindo os dois.
    if (names.length) types = types.filter(t => ["self", "skill", "ability"].includes(t));
    // No 1.6 a opção da própria arma só aparece nela mesma com "self".
    if (item.type === "arma" && f.attack && ef.transfer && !names.length && !types.includes("self")) types.unshift("self");

    // Custo no 1.6.7 (janela de uso, lida em ability-use.hbs e ability-use.mjs):
    //   null = sem custo próprio; número = PM; 0 = a magia inteira sai de graça, como o truque.
    // Por isso opção sem custo vira null, e "Truque" vira 0 quando não é da própria magia
    // (nela, truque é "self" sem custo).
    const bruto = String(f.custo ?? "").trim();
    const propriaMagia = item.type === "magia" && types.includes("self");
    if (Number(bruto)) custo = Number(bruto);
    else if (/^truque$/i.test(bruto)) {
      if (!propriaMagia) custo = 0;
      if (!propriaMagia && item.type !== "magia" && !f.spell) ctx.avisos.push(`Truque em opção que não é de magia: ${onde}`);
    }
    // Opção sem custo da própria magia não pode ser "self", senão seria lida como truque: usa o nome.
    else if (propriaMagia) {
      types = types.filter(t => t !== "self");
      if (!types.includes("skill") && !types.includes("ability")) names = [...new Set([item.name, ...names])];
    }

    const temporario = f.durationScene || ef.duration?.rounds || ef.duration?.seconds;
    const variosTemporarios = temporario && (item.effects ?? []).filter(e => e.flags?.tormenta20?.onuse
      && (e.flags.tormenta20.durationScene || e.duration?.rounds || e.duration?.seconds)).length > 1;
    if (!f.upgrade && !ctx.alvos.has(nomeAntigo) && nomeAntigo !== item.name) {
      if (!variosTemporarios) nome = item.name;
      descricao = `<p>${escapa(semPrefixo(nomeAntigo, item.name))}</p>${descricao}`;
    }
  }

  let duration = duracao(ef.duration, f.durationScene);
  // Efeito de liga/desliga que vale na ficha: com duração, o 1.6 o trataria como temporário.
  if (!onuse && ef.transfer && ef.duration?.rounds) duration = duracao();

  const { mode, changes: _c, flags, _id, _key, _stats, system, ...resto } = ef;
  const flagsNovas = Object.fromEntries(Object.entries(flags ?? {})
    .filter(([k]) => !["tormenta20", "ActiveAuras", "t20", "statuscounter"].includes(k)));
  return {
    ...resto,
    name: nome, type: "base", description: descricao, origin: ef.origin ?? null,
    start: null, showIcon: 1, duration, flags: flagsNovas,
    system: {
      changes,
      targets: [],
      status: f.condition && (f.category || f.stack || f.childEffect) ? {
        category: f.category ?? "", ignoreImunity: !!f.ignoreImunity, upgrade: f.stack ?? "", childEffect: f.childEffect ?? [],
      } : null,
      onuse,
      abilityUse: { description: "", automatic: onuse && !ef.disabled, aumenta: onuse && !!f.aumenta, custo, names, types },
      aura: { isAura: false, range: 0 },
      identifier: "",
      upgrade: { type: null, itemType: [] },
    },
    _stats: { ...(_stats ?? {}), coreVersion: VERSAO_CORE, systemId: "tormenta20", systemVersion: VERSAO_SISTEMA },
    _id, _key,
  };
}

/** Melhorias, encantos e material: liga cada um ao efeito que o item já tem para ele. */
function converteMelhorias(doc, antigos, catalogo) {
  const u = doc.system?.upgrades;
  if (!u || Array.isArray(u.improvement)) return;
  const itemType = TIPO_MELHORIA[doc.type === "arma" ? "arma" : doc.system.tipo];
  const material = typeof u.material === "string" ? u.material : "";
  const novo = { itemType: itemType ? [itemType] : [], improvement: [], material: [], enchantment: [], curse: [], innovation: [] };
  for (const [k, v] of Object.entries(u)) if (k !== "material") novo[k] = v;
  novo.materialEspecial1 = material;
  const pedidos = [
    ...[1, 2, 3, 4].map(i => ["improvement", u[`melhoria${i}`]]),
    ...[1, 2, 3].map(i => ["enchantment", u[`encanto${i}`]]), ["material", material],
  ].filter(([, v]) => v);
  for (const [tipo, chave] of pedidos) {
    const m = catalogo.find(c => c.type === tipo && c.identifier === chave && c.itemType.includes(itemType));
    if (!m) continue;
    const rotulo = new RegExp(`^${reEscapa(m.name.replace(/\s*\(.*\)$/, ""))}(:|\\s*\\(|$)`, "i");
    const iguais = doc.effects.filter((e, i) => !e.system.upgrade.type
      && (antigos[i]?.flags?.tormenta20?.upgrade === chave || rotulo.test(antigos[i]?.name ?? "")));
    // Só entra no campo novo quando há um único efeito para ela. Sem isso, a ficha do 1.6 criaria
    // outra cópia do efeito e o bônus contaria em dobro; o campo antigo continua mostrando a melhoria.
    if (iguais.length !== 1) continue;
    const [e] = iguais;
    e.system.identifier = m.identifier;
    e.system.upgrade = { type: tipo, itemType: m.itemType };
    e._stats.compendiumSource = UUID_MELHORIA + m._id;
    novo[tipo].push(UUID_MELHORIA + m._id);
  }
  // A regra do crítico lancinante procura um efeito com esta marca.
  if (Object.values(u).includes("lancinating") && !doc.effects.some(e => e.system.identifier === "lancinating")) {
    const m = catalogo.find(c => c._id === ID_LANCINANTE);
    const _id = idFixo(`${doc._id}.lancinating`);
    const modelo = converteEfeito({
      name: "Lancinante", img: doc.img, tint: "#ffffff", disabled: true, transfer: false, statuses: [], sort: 0,
      description: "<p>Marca o encanto lancinante. O multiplicador do crítico já segue a regra do sistema.</p>",
      changes: [], flags: { tormenta20: {} }, _id, _key: `!items.effects!${doc._id}.${_id}`,
    }, doc, { alvos: new Set(), avisos: [] });
    modelo.system.identifier = "lancinating";
    modelo.system.upgrade = { type: "enchantment", itemType: m.itemType };
    modelo._stats.compendiumSource = UUID_MELHORIA + m._id;
    novo.enchantment.push(UUID_MELHORIA + m._id);
    doc.effects.push(modelo);
  }
  doc.system.upgrades = novo;
}

/** Dano "padrao" no segundo termo só é resolvido no 1.6 em arma leve ou ágil. */
function converteDanoPadrao(doc) {
  if (doc.type !== "arma") return 0;
  const s = doc.system;
  if (s.empunhadura === "leve" || s.propriedades?.agi) return 0;
  let n = 0;
  for (const r of s.rolls ?? []) for (const p of r.parts ?? []) if (p?.[0] === "padrao") {
    p[0] = s.proposito === "disparo" ? "" : "@for";
    n++;
  }
  return n;
}

/** Converte um item inteiro (muda o próprio objeto). Devolve true se mudou algo. */
export function converteItem(doc, ctx) {
  const antes = JSON.stringify(doc);
  if (Array.isArray(doc.effects)) {
    const antigos = doc.effects;
    doc.effects = antigos.map(e => {
      if (!formatoAntigo(e)) return e;
      const novo = converteEfeito(e, { ...doc, effects: antigos }, ctx);
      if (!reId.test(novo._id ?? "") || ctx.idsRepetidos.has(novo._id)) {
        novo._id = idFixo(`${doc._id}.${e._id}`);
        novo._key = `!items.effects!${doc._id}.${novo._id}`;
        ctx.idsTrocados++;
      }
      return novo;
    });
    converteMelhorias(doc, antigos, ctx.catalogo);
  }
  ctx.padrao += converteDanoPadrao(doc);
  const mudou = JSON.stringify(doc) !== antes;
  if (mudou && doc._stats) Object.assign(doc._stats, { coreVersion: VERSAO_CORE, systemId: "tormenta20", systemVersion: VERSAO_SISTEMA });
  return mudou;
}

/** Contexto comum: nomes de efeito que outras opções procuram e ids repetidos entre itens. */
export function contexto(docs, catalogo) {
  const alvos = new Set(), vistos = new Map();
  for (const d of docs) for (const e of d.effects ?? []) {
    vistos.set(e._id, (vistos.get(e._id) ?? 0) + 1);
    for (const c of e.changes ?? e.system?.changes ?? []) if (c.key === "efeito") alvos.add(c.value);
  }
  const idsRepetidos = new Set([...vistos].filter(([, n]) => n > 1).map(([id]) => id));
  return { alvos, idsRepetidos, catalogo, avisos: [], idsTrocados: 0, padrao: 0 };
}

function main() {
  const simular = process.argv.includes("--simular");
  const sistema = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "dados", `tormenta20-${VERSAO_SISTEMA}.json`), "utf8"));
  const arquivos = listJson(SRC).map(f => ({ f, doc: JSON.parse(fs.readFileSync(f, "utf8")) }))
    .filter(({ doc }) => !doc._key?.startsWith("!folders!"));
  const ctx = contexto(arquivos.map(a => a.doc), sistema.melhorias);
  let mudados = 0;
  for (const { f, doc } of arquivos) {
    if (!converteItem(doc, ctx)) continue;
    mudados++;
    if (!simular) fs.writeFileSync(f, JSON.stringify(doc, null, 2) + "\n");
  }
  for (const a of ctx.avisos) console.log(`⚠ ${a}`);
  console.log(`${simular ? "Mudariam" : "✔ Convertidos:"} ${mudados} itens (${ctx.idsTrocados} ids de efeito trocados, ${ctx.padrao} danos "padrao" ajustados).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
