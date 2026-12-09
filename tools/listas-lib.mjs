// Leitura e escrita das listas-mestras docs/listas/<pack>.csv.
// Formato: CSV com ";" (abre direto no Excel em português), UTF-8 com BOM.
// Colunas: situacao;nome;tipo;pasta;fonte;id;obs
//   situacao = entra   (o item está no pack; id preenchido; linha mantida por npm run listas)
//            | falta   (deve entrar e ainda não entrou)
//            | decidir (Betzfer ainda não decidiu)
//            | fora    (fica de fora de propósito; dizer o motivo em obs)
import fs from "node:fs";
import path from "node:path";
import { ROOT, SRC, listJson } from "./lib.mjs";

export const LISTAS = path.join(ROOT, "docs", "listas");
export const COLUNAS = ["situacao", "nome", "tipo", "pasta", "fonte", "id", "obs"];
export const SITUACOES = ["entra", "falta", "decidir", "fora"];

export const arquivoDaLista = pack => path.join(LISTAS, `${pack}.csv`);

function separa(linha) {
  const out = []; let cur = ""; let aspas = false;
  for (let i = 0; i < linha.length; i++) {
    const c = linha[i];
    if (aspas) {
      if (c === '"' && linha[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') aspas = false;
      else cur += c;
    } else if (c === '"') aspas = true;
    else if (c === ";") { out.push(cur); cur = ""; }
    else cur += c;
  }
  out.push(cur);
  return out;
}

/** Lê a lista de um pack. Devolve null se o arquivo não existe. */
export function lerLista(pack) {
  const f = arquivoDaLista(pack);
  if (!fs.existsSync(f)) return null;
  const linhas = fs.readFileSync(f, "utf8").replace(/^﻿/, "").split(/\r?\n/).filter(l => l.trim());
  const cab = separa(linhas.shift() ?? "").map(s => s.trim());
  return linhas.map((l, i) => {
    const v = separa(l);
    const row = Object.fromEntries(cab.map((c, j) => [c, (v[j] ?? "").trim()]));
    row._linha = i + 2;
    return row;
  });
}

const cel = v => {
  const s = String(v ?? "");
  return /[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** Escreve a lista de um pack (ordenada: entra primeiro, por pasta e nome). */
export function escreverLista(pack, rows) {
  const ordem = Object.fromEntries(SITUACOES.map((s, i) => [s, i]));
  const cmp = (a, b) => (ordem[a.situacao] ?? 9) - (ordem[b.situacao] ?? 9)
    || a.pasta.localeCompare(b.pasta, "pt-BR") || a.nome.localeCompare(b.nome, "pt-BR") || a.id.localeCompare(b.id);
  const corpo = rows.map(r => ({ ...Object.fromEntries(COLUNAS.map(c => [c, r[c] ?? ""])) })).sort(cmp);
  fs.mkdirSync(LISTAS, { recursive: true });
  const txt = [COLUNAS.join(";"), ...corpo.map(r => COLUNAS.map(c => cel(r[c])).join(";"))].join("\r\n") + "\r\n";
  fs.writeFileSync(arquivoDaLista(pack), "﻿" + txt);
}

/** Nome normalizado para comparar (sem acento, minúsculo, sem sufixo entre parênteses). */
export const normaliza = s => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/\s*\([^)]*\)\s*$/, "").replace(/[^a-z0-9]+/g, " ").trim();

/** Itens de um pack com tipo, caminho de pastas ("A › B") e fonte. */
export function itensDoPack(pack) {
  const pastas = new Map(); const itens = [];
  for (const f of listJson(path.join(SRC, pack))) {
    const doc = JSON.parse(fs.readFileSync(f, "utf8"));
    if (doc._key?.startsWith("!folders!")) pastas.set(doc._id, doc);
    else itens.push(doc);
  }
  const caminho = id => {
    const nomes = [];
    for (let n = 0; id && n < 20; n++) { const p = pastas.get(id); if (!p) break; nomes.unshift(p.name); id = p.folder; }
    return nomes.join(" › ");
  };
  return itens.map(d => ({
    id: d._id, nome: d.name,
    tipo: d.system?.tipo ? `${d.type}/${d.system.tipo}` : d.type,
    pasta: caminho(d.folder), fonte: d.system?.source ?? "",
  }));
}
