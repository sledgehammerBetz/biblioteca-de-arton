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
const PRE_REQUISITO = {
  pungent: "accurate", atrocious: "cruel", magnificent: "formidable", energy: "formidable",
  guardian: "defending", undermeasure: "adjusted",
};
// Efeitos antigos feitos à mão com o total (Magnífica +4): viram o oficial mais o do pré-requisito.
const TOTAL_NO_EFEITO = {
  pungent: { ataque: 2 }, atrocious: { dano: 2 }, magnificent: { ataque: 4, dano: 4 }, energy: { ataque: 4, ignoraRD: 20 },
};
// Nomes diferentes que a versão V13 usava para a mesma chave.
const CHAVE_CERTA = { defender: "defending", fortification: "ortification" };
// Sem efeito próprio, já contam nos números da arma (dado de dano, margem e multiplicador de crítico).
const NOS_NUMEROS_DA_ARMA = new Set(["adamant", "mithril", "massive", "keen"]);
// Em armadura e escudo a Defesa, a penalidade e as resistências já contam; perícias, não.
const FORA_DOS_NUMEROS_DA_ARMADURA = new Set(["macabre", "golden", "gems"]);
const JA_INCLUIDO = "<p><em>Já incluído nos números deste item: este efeito não soma nada.</em></p>";
const CHAVE_ANTIGA = /^(melhoria|encanto|materialEspecial)\d+$/;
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

const plano = s => String(s ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const textoDoEfeito = e => plano(e.description) || e.name;
const semAcento = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const tipoDeMelhoria = item => item.type === "arma" ? "weapon" : TIPO_DE_MELHORIA[item.system.tipo];

/** Efeito oficial da chave. Defensor, Adamante e outros têm uma versão para cada tipo de item. */
function oficialDe(sistema, chave, item) {
  const versoes = sistema.melhorias?.[chave];
  if (!versoes) throw new Error(`${item.name}: melhoria "${chave}" não existe no sistema`);
  const tipo = tipoDeMelhoria(item);
  if (chave === "invulnerable") return versoes.find(m => m.nome.includes(tipo === "shield" ? "Escudo" : "Armadura"));
  return versoes.find(m => m.upgrade.itemType.includes(tipo)) ?? versoes[0];
}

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
  const changes = chave === "reinforced" && antigo.changes ? antigo.changes.map(mudanca) : copia(oficial.changes);
  return montar(antigo, {
    name: oficial.nome, img: oficial.img, description: oficial.description,
    // Protetor, Guardião e outros vêm do sistema sem transferir: o bônus não chegaria à ficha.
    transfer: oficial.transfer || (!oficial.onuse && changes.length > 0), disabled: oficial.disabled, duration: SEM_DURACAO,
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

/** Efeito feito à mão que representa a melhoria: "Veloz: um ataque extra", "Exploradora (defensora)". */
function efeitoFeitoAMao(item, oficial) {
  const raiz = semAcento(oficial.nome).replace(/ \(.*/, "").replace(/[ao]$/, "").replace(/[-]/g, "[- ]");
  const re = new RegExp(`^(?:devot[^:]*: )?${raiz}[ao]?(?![a-z])|^[^:]*\\(${raiz}[ao]?\\)`);
  const achados = (item.effects ?? []).filter(e => e.type === "base" && !e.system.upgrade.type && !e.system.status
    && re.test(semAcento(textoDoEfeito(e))));
  return achados.find(e => !e.system.onuse || e.system.abilityUse.automatic) ?? achados[0];
}

const resumo = changes => JSON.stringify(changes.map(c => [c.key, c.type, c.value]));

/** O efeito feito à mão passa a ser o da melhoria, com as mudanças e o texto que já tinha. */
function ligaAoOficial(e, chave, oficial) {
  if (!plano(e.description)) e.description = `<p>${escapa(e.name)}</p>`;
  e.name = oficial.nome;
  e.system.identifier = chave;
  e.system.upgrade = copia(oficial.upgrade);
  e._stats.compendiumSource = uuidMelhoria(oficial);
}

/** Troca as chaves antigas (melhoria1, encanto1, materialEspecial1) pelas listas e efeitos do 1.6. */
function instalaChaves(item, sistema, anota) {
  const u = item.system.upgrades;
  const chaves = [];
  for (const k of Object.keys(u).filter(k => CHAVE_ANTIGA.test(k))) {
    if (u[k]) chaves.push(CHAVE_CERTA[u[k]] ?? u[k]);
    delete u[k];
  }
  const instaladas = new Set(item.effects.filter(e => e.system?.upgrade?.type).map(e => e.system.identifier));
  const fila = [...new Set(chaves.flatMap(c => PRE_REQUISITO[c] ? [PRE_REQUISITO[c], c] : [c]))];
  for (const chave of fila) {
    if (instaladas.has(chave)) continue;
    const oficial = oficialDe(sistema, chave, item);
    // "Arremesso: ..." nos itens é uma ação própria deles, não o encanto.
    const amao = chave === "throwable" ? null : efeitoFeitoAMao(item, oficial);
    const soma = Object.fromEntries((amao?.system.changes ?? []).map(c => [c.key, c.value]));
    const total = TOTAL_NO_EFEITO[chave];
    const eTotal = !!amao && !!total && Object.entries(total).every(([k, v]) => soma[k] === v);
    const igual = !!amao && amao.system.abilityUse.automatic === oficial.abilityUse.automatic && !textoDoEfeito(amao).includes("(")
      && resumo(amao.system.changes) === resumo(oficial.changes);

    if (amao && !eTotal && !igual) {
      ligaAoOficial(amao, chave, oficial);
      anota("Efeito do item ligado à melhoria ou encanto", oficial.nome);
    } else {
      const _id = amao?._id ?? idDerivado(`${item._id}.${chave}`);
      const novo = efeitoDeMelhoria(item, {
        _id, origin: `Item.${item._id}`, tint: "#ffffff", _stats: { duplicateSource: null, exportSource: null },
        _key: `!items.effects!${item._id}.${_id}`,
      }, chave, oficial);
      const incluido = !amao && novo.system.changes.length > 0 && (item.type === "arma"
        ? NOS_NUMEROS_DA_ARMA.has(chave) : item.type === "equipamento" && !FORA_DOS_NUMEROS_DA_ARMADURA.has(chave));
      if (incluido) { novo.system.changes = []; novo.description += JA_INCLUIDO; }
      if (amao) item.effects[item.effects.indexOf(amao)] = novo;
      else item.effects.push(novo);
      anota(incluido ? "Melhoria ou encanto já incluído nos números do item" : "Melhoria ou encanto com o efeito oficial", oficial.nome);
    }
    instaladas.add(chave);
    u[oficial.upgrade.type].push(uuidMelhoria(oficial));
  }
}

/** Melhorias do item: itemType, listas de melhorias e efeitos no lugar das chaves antigas. */
function converteMelhorias(item, sistema, anota) {
  if (!["arma", "equipamento", "consumivel"].includes(item.type)) return;
  if (item.type !== "consumivel") item.system.upgrades ??= {};
  const u = item.system.upgrades;
  if (!u) return;
  if (!Array.isArray(u.improvement)) {
    if (typeof u.material === "string") { u.materialEspecial1 = u.material; u.material = []; }
    const tipo = tipoDeMelhoria(item);
    Object.assign(u, { itemType: tipo ? [tipo] : [], improvement: [], material: [], enchantment: [], curse: [], innovation: [] });
    for (const e of item.effects ?? []) if (e.system?.upgrade?.type) u[e.system.upgrade.type].push(e._stats.compendiumSource);
  }
  if (Object.keys(u).some(k => CHAVE_ANTIGA.test(k))) instalaChaves(item, sistema, anota);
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
    const oficial = chave && oficialDe(sistema, chave, item);
    if (oficial) {
      const novos = [efeitoDeMelhoria(item, e, chave, oficial)];
      const base = PRE_REQUISITO[chave];
      if (base && !item.effects.some(x => x.flags?.tormenta20?.upgrade === base)) {
        const _id = idDerivado(`${item._id}.${base}`);
        novos.unshift(efeitoDeMelhoria(item, { ...e, _id, _key: `!items.effects!${item._id}.${_id}` }, base, oficialDe(sistema, base, item)));
      }
      anota("Melhoria convertida para o efeito oficial", oficial.nome);
      return novos;
    }
    const novo = converteEfeito(item, e, { sistema, referidos, anota });
    // O sistema lê a origem de quem usa a mudança "efeito" e dá erro se estiver vazia.
    if (!novo.origin && novo.system.changes.some(c => c.key === "efeito")) novo.origin = `Item.${item._id}`;
    return [novo];
  });
  converteMelhorias(item, sistema, anota);
  return JSON.stringify(item) !== antes;
}
