// Atualiza as listas-mestras docs/listas/<pack>.csv a partir do src/packs.
//  - Cada item do pack vira (ou continua) uma linha "entra", com id, tipo, pasta e fonte atuais.
//    A coluna obs de cada linha "entra" é mantida.
//  - Linhas "falta", "decidir" e "fora" são escritas à mão e mantidas como estão.
//    Uma linha "falta" some quando entra no pack um item com o mesmo nome (o script avisa).
//  - Linha "entra" cujo item saiu do pack é removida (o script avisa).
// Uso: npm run listas                 (todos os packs)
//      npm run listas -- livro-basico (só um)
import { packNames } from "./lib.mjs";
import { lerLista, escreverLista, normaliza, itensDoPack } from "./listas-lib.mjs";

for (const pack of packNames(process.argv.slice(2))) {
    const antes = lerLista(pack) ?? [];
    const obsPorId = new Map(antes.filter(r => r.situacao === "entra" && r.id).map(r => [r.id, r.obs]));
    const itens = itensDoPack(pack);
    const ids = new Set(itens.map(i => i.id));
    const nomes = new Set(itens.map(i => normaliza(i.nome)));
    const novos = itens.filter(i => !obsPorId.has(i.id));
    const sairam = antes.filter(r => r.situacao === "entra" && r.id && !ids.has(r.id));
    const manuais = [];
    for (const r of antes) {
      if (r.situacao === "entra") continue;
      if (r.situacao === "falta" && nomes.has(normaliza(r.nome))) {
        console.log(`  ✔ ${pack}: "${r.nome}" estava como falta e agora está no pack.`);
        continue;
      }
      manuais.push(r);
    }
    for (const r of sairam) console.log(`  ⚠ ${pack}: "${r.nome}" [${r.id}] saiu do pack e saiu da lista.`);
    escreverLista(pack, [...itens.map(i => ({ situacao: "entra", ...i, obs: obsPorId.get(i.id) ?? "" })), ...manuais]);
    const conta = s => manuais.filter(r => r.situacao === s).length;
    console.log(`${pack}: ${itens.length} entra (${novos.length} novos), ${conta("falta")} falta, ${conta("decidir")} decidir, ${conta("fora")} fora.`);
}
