// "Aumento de Atributo" (do sistema) e "Aspirante a herói" (deste módulo): ao soltar o poder na ficha,
// uma janela pergunta o atributo e o item já entra com o +1 ligado e o atributo no nome.
// Só vale para o que é solto na ficha: o Planejador do T20 Toolkit cria os itens por conta própria
// (e soma o Aspirante na base da ficha), por isso isto não usa preCreateItem.

export const ATRIBUTOS = {
  for: "Força",
  des: "Destreza",
  con: "Constituição",
  int: "Inteligência",
  sab: "Sabedoria",
  car: "Carisma"
};

const PACK_SISTEMA = "tormenta20.poderes";

/** As seis cópias do sistema ("Aumento de Atributo (Força)" etc.). São do sistema: só saem da janela do compêndio. */
export const COPIAS_DO_SISTEMA = [
  "RKcCBGyvCDq5EPIZ", "cr6POqphFdzTMdAk", "4HdbtBRKRs32aYY9",
  "OrpbURX7AtUgiLr0", "oen0soFiqviygSEW", "jlL6VapowKsjpyfB"
];

const simples = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();

/** O item é um dos dois poderes, ainda sem atributo escolhido? */
export function pedeAtributo(item) {
  return item?.type === "poder" && ["aumento de atributo", "aspirante a heroi"].includes(simples(item.name));
}

/** Dados do item com o atributo escolhido: nome com o atributo e um único efeito, ligado. */
export function comAtributo(dados, atributo) {
  const nome = `${dados.name} (${ATRIBUTOS[atributo]})`;
  return {
    ...dados,
    name: nome,
    effects: [{
      name: nome,
      img: dados.img,
      disabled: false,
      transfer: true,
      // ".value" (e não ".bonus") para a Constituição contar nos PV e o atributo-chave nos PM.
      changes: [{ key: `system.atributos.${atributo}.value`, mode: 2, value: "1", priority: null }],
      flags: { tormenta20: { onuse: false, durationScene: false } }
    }]
  };
}

/** Quantos Aumentos de Atributo a ficha já tem em cada atributo. */
export function aumentosNaFicha(itens) {
  const total = {};
  for (const item of itens) {
    if (item.type !== "poder") continue;
    for (const [chave, nome] of Object.entries(ATRIBUTOS)) {
      if (simples(item.name) === simples(`Aumento de Atributo (${nome})`)) total[chave] = (total[chave] ?? 0) + 1;
    }
  }
  return total;
}

async function escolherECriar(actor, uuid) {
  const doc = await fromUuid(uuid);
  if (!doc) return;
  const ehAumento = simples(doc.name) === "aumento de atributo";
  const tem = ehAumento ? aumentosNaFicha(actor.items) : {};
  const atributo = await foundry.applications.api.DialogV2.wait({
    window: { title: doc.name },
    position: { width: 420 },
    content: `<p>Qual atributo recebe +1?</p>${ehAumento ? "<p>O mesmo atributo só pode ser escolhido uma vez por patamar.</p>" : ""}`,
    buttons: Object.entries(ATRIBUTOS).map(([action, nome]) => ({
      action,
      label: tem[action] ? `${nome} (já tem ${tem[action]})` : nome
    })),
    rejectClose: false
  });
  if (!(atributo in ATRIBUTOS)) return;
  const dados = doc.pack ? game.items.fromCompendium(doc) : doc.toObject();
  await actor.createEmbeddedDocuments("Item", [comAtributo(dados, atributo)]);
}

globalThis.Hooks?.on("dropActorSheetData", (actor, _ficha, dados) => {
  if (dados?.type !== "Item" || !dados.uuid || !actor.isOwner) return;
  const item = fromUuidSync(dados.uuid, { strict: false });
  if (!pedeAtributo(item) || item.parent?.uuid === actor.uuid) return;
  escolherECriar(actor, dados.uuid).catch((erro) => {
    console.error("Biblioteca de Arton | escolha de atributo", erro);
    ui.notifications.error(`Não foi possível adicionar ${item.name}. Veja o console (F12).`);
  });
  return false; // A ficha não cria o item genérico: quem cria é a janela.
});

globalThis.Hooks?.on("renderCompendium", (app, elemento) => {
  if (app.collection?.collection !== PACK_SISTEMA) return;
  const raiz = elemento instanceof HTMLElement ? elemento : elemento?.[0];
  for (const id of COPIAS_DO_SISTEMA) raiz?.querySelector(`[data-entry-id="${id}"]`)?.remove();
});
