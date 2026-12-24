// Regras de conversão dos efeitos do formato antigo (Foundry V13, sistema 1.5) para o do
// Foundry V14 (sistema 1.6). Usado por tools/converter-v14.mjs.
import crypto from "node:crypto";

const TIPO_DE_MUDANCA = ["custom", "multiply", "add", "downgrade", "upgrade", "override"];
const ALVOS_DE_USO = ["self", "ability", "attack", "consumable", "equipment", "power", "skill", "spell"];
const TIPO_DE_MELHORIA = {
  leve: "armor", pesada: "armor", escudo: "shield", esoterico: "esoteric",
  ferramenta: "tool", traje: "clothing", acessorio: "accessory",
};
// No sistema 1.6 a melhoria avançada soma com a básica (Certeira +1 e Pungente +1).
// No 1.5 o efeito da avançada já trazia o total (+2).
const PRE_REQUISITO = { pungent: "accurate", atrocious: "cruel" };
const VERSAO = { coreVersion: "14.369", systemId: "tormenta20", systemVersion: "1.6.7" };

// Efeitos de uso que duram 1 dia pelo texto do item, sem que o nome do efeito diga isso.
const DURA_UM_DIA = new Set(["Cerimonialista Divino"]);
// Consumíveis gastos ao lançar uma magia: o efeito não dura o dia inteiro.
const CATALISADORES = new Set(["Língua Amaldiçoada"]);

const SEM_DURACAO = { value: null, units: "seconds", expiry: null, expired: false };
const ATE_O_FIM_DA_CENA = { value: null, units: "seconds", expiry: "sceneEnd", expired: false };
const UM_DIA = { value: 1, units: "days", expiry: "roundStart", expired: false };

const uuidMelhoria = m => `Compendium.world.item-upgrades.ActiveEffect.${m.id}`;
const escapa = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const copia = v => structuredClone(v);

/** Id estável, para que rodar a conversão de novo gere o mesmo arquivo. */
function idDerivado(texto) {
  const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  return Array.from(crypto.createHash("sha256").update(texto).digest().subarray(0, 16), b => letras[b % 62]).join("");
}

function valor(v) {
  if (typeof v !== "string") return v;
  if (/^-?(0|[1-9]\d*)(\.\d+)?$/.test(v)) return Number(v);
  if (v === "true" || v === "false") return v === "true";
  return v;
}

const mudanca = c => ({
  key: c.key, type: TIPO_DE_MUDANCA[c.mode], value: valor(c.value), phase: "initial", priority: c.priority ?? null,
});

export const eAntigo = e => Array.isArray(e.changes);

/** Tempo contado do efeito antigo, ou null. Com mais de uma unidade, vale a rodada. */
function tempoContado(d = {}) {
  if (Number(d.rounds)) return { value: Number(d.rounds), units: "rounds", expiry: "turnStart", expired: false };
  if (Number(d.turns)) return { value: Number(d.turns), units: "turns", expiry: "turnStart", expired: false };
  if (Number(d.seconds)) return { value: Number(d.seconds), units: "seconds", expiry: "turnStart", expired: false };
  return null;
}

function duraUmDia(item, efeito) {
  if (item.type === "consumivel") return !CATALISADORES.has(item.name);
  const { units, special } = item.system.duracao ?? {};
  return units === "day" || /\b1 dia\b/.test(`${special ?? ""} ${efeito.name}`) || DURA_UM_DIA.has(item.name);
}

function efeitoDeMelhoria(item, antigo, chave, oficial) {
  // O item já traz a própria penalidade de armadura: fica só o que o efeito antigo somava.
  const changes = chave === "reinforced" ? antigo.changes.map(mudanca) : copia(oficial.changes);
  return montar(antigo, {
    name: oficial.nome, img: oficial.img, description: oficial.description,
    transfer: oficial.transfer, disabled: false, duration: SEM_DURACAO,
    system: { changes, onuse: oficial.onuse, abilityUse: copia(oficial.abilityUse), upgrade: copia(oficial.upgrade), identifier: chave },
    _stats: { compendiumSource: uuidMelhoria(oficial) },
  });
}

/** Junta os campos que não mudam do efeito antigo com os novos, na ordem do sistema 1.6. */
function montar(antigo, novo) {
  const { system = {}, _stats = {}, ...campos } = novo;
  const flags = Object.fromEntries(Object.entries(antigo.flags ?? {})
    .filter(([k]) => !["tormenta20", "ActiveAuras", "statuscounter"].includes(k)));
  return {
    _id: antigo._id, type: "base", name: antigo.name, img: antigo.img, description: antigo.description ?? "",
    disabled: antigo.disabled, transfer: antigo.transfer, statuses: antigo.statuses ?? [],
    start: null, showIcon: 1, origin: antigo.origin ?? null, tint: antigo.tint, sort: antigo.sort ?? 0,
    folder: null, flags,
    ...campos,
    duration: copia(campos.duration),
    system: {
      changes: [], targets: [], status: null, onuse: false,
      abilityUse: { description: "", automatic: false, aumenta: false, custo: null, names: [], types: [] },
      aura: { isAura: false, range: 0 }, identifier: "", upgrade: { type: null, itemType: [] },
      ...system,
    },
    _stats: { ...antigo._stats, ...VERSAO, ..._stats },
    _key: antigo._key,
  };
}

function converteEfeito(item, e, { sistema, referidos, anota }) {
  const f = e.flags?.tormenta20 ?? {};
  const status = e.statuses?.[0];
  const oficial = f.condition ? sistema.condicoes[status] : null;
  const contado = tempoContado(e.duration);
  let changes = e.changes.map(mudanca);
  let duration = f.durationScene ? ATE_O_FIM_DA_CENA : contado ?? SEM_DURACAO;

  // ---------- condição ----------
  if (f.condition) {
    if (oficial) changes = copia(oficial.changes);
    else anota("Condição que o sistema não tem (mantida como estava)", e.name);
    const s = oficial?.status;
    return montar(e, { duration, system: { changes, status: s ? copia(s) : {
      category: f.category ?? "", ignoreImunity: !!f.ignoreImunity, upgrade: f.stack || "", childEffect: f.childEffect ?? [],
    } } });
  }

  // ---------- efeito passivo ou aplicado pelo chat ----------
  if (!f.onuse) {
    const extra = {};
    if (changes.some(c => c.key === "dano")) {
      changes.forEach(c => { if (c.key === "dano") c.key = "danoContinuo"; });
      anota("Dano por turno: chave dano virou danoContinuo", e.name);
    }
    // No 1.5 a duração de 1 rodada só servia para mostrar o ícone no token. No 1.6 ela
    // faria o efeito do item vencer: sai a duração e o ícone passa a aparecer sempre.
    if (e.transfer && contado && !f.durationScene) {
      duration = SEM_DURACAO; extra.showIcon = 2;
      anota("Passivo com duração: duração retirada", e.name);
    }
    return montar(e, { duration, ...extra, system: { changes } });
  }

  // ---------- efeito ao usar ----------
  const proprio = !!f.self;
  let types = ALVOS_DE_USO.filter(k => f[k]);
  let names = String(f.items ?? "").split(/[;,]/).map(s => s.trim()).filter(Boolean);
  const truque = String(f.custo ?? "").trim() === "Truque";
  // Custo 0 fica vazio: com 0 a janela do 1.6 não envia o custo e a magia sai de graça.
  const custo = Number(f.custo) || null;

  if (proprio) duration = SEM_DURACAO; // aprimoramento: escolhido na janela, não é aplicado no alvo
  else if (!e.transfer && !f.durationScene && !contado && !["comodo", "mobilia"].includes(item.type)) {
    // O 1.5 nunca oferecia estes efeitos. O 1.6 ofereceria para sempre a quem tem o item;
    // com duração, vão para o chat e só valem para quem os recebe.
    duration = duraUmDia(item, e) ? UM_DIA : ATE_O_FIM_DA_CENA;
    anota(`Efeito de uso agora aplicado pelo chat (${duration === UM_DIA ? "1 dia" : "cena"})`, e.name);
  }
  const temporario = duration !== SEM_DURACAO;

  // Magia: o 1.6 trata todo aprimoramento próprio sem custo como truque (magia sem PM).
  // Ligar pelo nome do item, e não por "self", evita isso.
  if (proprio && item.type === "magia" && !custo && !truque) {
    types = types.filter(t => t !== "self");
    names = [...new Set([...names, item.name])];
    anota("Aprimoramento sem custo que não é truque: ligado pelo nome da magia", e.name);
  }

  // O 1.6 mostra a descrição na janela de uso. Efeito temporário fica com o nome próprio,
  // porque o chat lista pelo nome; e o nome citado em outra mudança "efeito" não pode mudar.
  const campos = {};
  if (!temporario && !referidos.has(e.name)) {
    const prefixo = `${item.name}: `;
    const texto = e.name.startsWith(prefixo) ? e.name.slice(prefixo.length) : e.name;
    campos.name = item.name;
    if (texto !== item.name) campos.description = `<p>${escapa(texto[0].toUpperCase() + texto.slice(1))}</p>`;
  }
  return montar(e, {
    duration, ...campos,
    disabled: temporario ? e.disabled : true,
    system: { changes, onuse: true, abilityUse: { description: "", automatic: !e.disabled, aumenta: !!f.aumenta, custo, names, types } },
  });
}

/** Melhorias do item: itemType, campo material e efeitos oficiais no lugar das chaves antigas. */
function converteMelhorias(item, anota) {
  if (!["arma", "equipamento", "consumivel"].includes(item.type)) return;
  if (item.type !== "consumivel") item.system.upgrades ??= {};
  const u = item.system.upgrades;
  if (!u || Array.isArray(u.improvement)) return;
  if (typeof u.material === "string") { u.materialEspecial1 = u.material; u.material = []; }
  const tipo = item.type === "arma" ? "weapon" : TIPO_DE_MELHORIA[item.system.tipo];
  Object.assign(u, { itemType: tipo ? [tipo] : [], improvement: [], enchantment: [], curse: [], innovation: [] });
  for (const e of item.effects ?? []) if (e.system?.upgrade?.type) {
    const lista = u[e.system.upgrade.type];
    lista.push(e._stats.compendiumSource);
    for (let i = 1; i <= 4; i++) if (u[`melhoria${i}`] === e.system.identifier) u[`melhoria${i}`] = "";
  }
  for (const [k, v] of Object.entries(u)) if (/^(melhoria|encanto|materialEspecial)\d$/.test(k) && v)
    anota("Melhoria ou encanto sem efeito próprio (chave antiga mantida)", v);
}

/**
 * Converte um item no lugar. Devolve true se mudou algo. Rodar de novo não muda nada.
 * @param {object} item     documento de item
 * @param {object} sistema  tools/dados/tormenta20-<versão>.json
 * @param {(caso: string, detalhe: string) => void} anota  recebe os casos para o relatório
 */
export function converteItem(item, sistema, anota = () => {}) {
  const antes = JSON.stringify(item);
  const antigos = (item.effects ?? []).filter(eAntigo);
  const referidos = new Set(antigos.flatMap(e => e.changes.filter(c => c.key === "efeito").map(c => c.value)));

  if (antigos.length) item.effects = item.effects.flatMap(e => {
    if (!eAntigo(e)) return [e];
    const chave = e.flags?.tormenta20?.upgrade;
    const oficial = chave && sistema.melhorias[chave];
    if (chave && !oficial) throw new Error(`${item.name}: melhoria "${chave}" não existe no sistema`);
    if (oficial) {
      const novos = [efeitoDeMelhoria(item, e, chave, oficial)];
      const base = PRE_REQUISITO[chave];
      if (base && !item.effects.some(x => x.flags?.tormenta20?.upgrade === base)) {
        const _id = idDerivado(`${item._id}.${base}`);
        novos.unshift(efeitoDeMelhoria(item, { ...e, _id, _key: `!items.effects!${item._id}.${_id}` }, base, sistema.melhorias[base]));
      }
      anota("Melhoria convertida para o efeito oficial", oficial.nome);
      return novos;
    }
    const novo = converteEfeito(item, e, { sistema, referidos, anota });
    // O sistema lê a origem de quem usa a mudança "efeito" e dá erro se estiver vazia.
    if (!novo.origin && novo.system.changes.some(c => c.key === "efeito")) novo.origin = `Item.${item._id}`;
    return [novo];
  });
  converteMelhorias(item, anota);
  return JSON.stringify(item) !== antes;
}
