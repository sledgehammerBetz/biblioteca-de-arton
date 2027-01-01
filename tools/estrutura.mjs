// src/packs -> docs/estrutura.md (padrões + árvore de pastas de cada pack).
// Uso: npm run estrutura
// O texto dos padrões fica em CABECALHO, abaixo; a árvore sai das pastas e itens do src.
import fs from "node:fs";
import path from "node:path";
import { ROOT, SRC, readModule, listJson } from "./lib.mjs";

const NIVEIS = 3;
const CABECALHO = `# Estrutura dos compêndios

Gerado por \`npm run estrutura\` a partir de \`src/packs\` (versão VERSAO). Entre parênteses, quantos itens há na pasta (com subpastas); até ${NIVEIS} níveis. As pastas aparecem em ordem alfabética, como no Foundry.

## Padrões

- **Um pack por livro.** A fonte de cada item (\`system.source\`) diz o livro e a página: \`T20 - Heróis de Arton (pág. 21)\`, \`Bestiário de Arton (pág. 162)\`, \`Dragão Brasil #233 (pág. 22)\`.
- **Mesmas pastas em todos os packs** (Dragão Brasil também):
  - \`Raças\` (item da raça) › \`Habilidades de Raça\` › \`<raça>\`
  - \`Classes\` › \`<classe>\`; \`Classes Variantes\` › \`<variante>\`; \`Opções de Classe\` (Deuses de Arton)
  - \`Origens\`
  - \`Poderes de Classe\` › \`<classe>\`; \`Poderes Gerais\` › \`<tipo>\`; \`Poderes Concedidos\`
  - \`Magias\` › \`Arcanas\` / \`Divinas\` / \`Universais\`
  - \`Itens\` › \`Alimentação\`, \`Alquímicos\`, \`Armas\` (Simples, Marciais, Exóticas, de Fogo, Munições), \`Armaduras e Escudos\` (Leves, Pesadas, Escudos), \`Equipamento de Aventura\`, \`Esotéricos\`, \`Ferramentas\`, \`Materiais Especiais\`, \`Melhorias\`, \`Vestuário\`, \`Veículos\`, \`Serviços\`, \`Animais\`, \`Tesouros\`
  - \`Itens Mágicos\` › \`Armas Específicas\` / \`Armaduras & Escudos Específicos\` / \`Acessórios Específicos\` / \`Esotéricos Específicos\`
  - \`Artefatos\` e \`Itens Litúrgicos\` no topo
  - \`Parceiros\`, \`Familiares\`, \`Montarias\` no topo
  - \`Armadilhas e Perigos\` › \`Armadilhas\` / \`Perigos\` / \`Perigos Complexos\`; \`Doenças\`; \`Condições\`
- **Distinções** ficam no pack do livro delas: \`Distinções\` › \`<distinção>\`. As opções de um poder da distinção (implantes, gambiarras, inovações...) são \`poder/ability\`, para o T20 Toolkit não as oferecer como poder geral.
- **Aventuras** (\`aventuras\`): uma pasta por aventura e, dentro dela, o mesmo padrão.
- **Dragão Brasil**: organizado por tipo, como os livros; a edição fica no nome da subpasta (ex.: \`Raças › Hyrule (DB #190)\`) e na fonte do item. Exceções: \`Divinas Organizações (DB #228)\` fica junta, e o material de antes do Jogo do Ano fica em \`Pré-Jogo do Ano (DB #145–#182)\`, com uma subpasta por matéria.
- **Tipos**: comida é consumível \`food\`; alquímicos \`alchemy\`; complicações \`poder/complicacao\`; poderes concedidos \`poder/concedido\` com subtipo = deus; distinções \`poder/distincao\` com subtipo = distinção.

## O que o T20 Toolkit usa

Conferido no código do Toolkit 0.16.0-beta.2:

- Reconhece o módulo pela flag \`"t20-toolkit": {"suplementos": true}\` no \`module.json\` (e pelo id \`biblioteca-de-arton\`).
- **Nomes de pack**: \`herois-de-arton\`, \`ameacas-de-arton\`, \`deuses-de-arton\` e \`atlas-de-arton\` (tabelas de tesouro). Os poderes de distinção são achados pelo tipo \`poder/distincao\`, em qualquer pack.
- **Item mágico na Loja**: o item conta como mágico se ele, ou uma pasta acima dele, tiver no nome "magic", "artefato", "avatar", "liturgic" ou "especific" (sem acento, minúsculo).
- **Tabelas de tesouro**: ficam fora os itens com "mágic", "artefato", "litúrgic", "avatar", "aliment", "animais" ou "montaria" no caminho da pasta; armadura só entra com "armadura" ou "escudo" no caminho.
- **Bases, negócios e domínios** (a partir da próxima versão do Toolkit): as fichas mostram a descrição e a imagem do item com o mesmo nome e aceitam o item arrastado. O Toolkit acha cada um pelo tipo \`comodo\` ou \`mobilia\`, ou pelo fim do nome: "(construção)", "(ativo)", "(tipo de base)" e "(domínio)". Imagem repetida em mais de cinco opções do mesmo tipo conta como genérica e não aparece.
- Mudar esses nomes exige mudar o Toolkit junto.
`;

const INTRO = { "livro-basico": "Só o que o sistema Tormenta20 1.5 não tem." };

const mod = readModule();
let out = CABECALHO.replace("VERSAO", mod.version);
for (const p of mod.packs) {
  const dir = path.join(SRC, p.name);
  if (!fs.existsSync(dir)) continue;
  const pastas = new Map(); const itens = [];
  for (const f of listJson(dir)) {
    const d = JSON.parse(fs.readFileSync(f, "utf8"));
    if (d._key?.startsWith("!folders!")) pastas.set(d._id, d); else itens.push(d);
  }
  const filhos = new Map();
  for (const f of pastas.values()) { const k = f.folder ?? null; if (!filhos.has(k)) filhos.set(k, []); filhos.get(k).push(f); }
  const direto = new Map();
  for (const i of itens) direto.set(i.folder ?? null, (direto.get(i.folder ?? null) ?? 0) + 1);
  const total = id => (direto.get(id) ?? 0) + (filhos.get(id) ?? []).reduce((s, f) => s + total(f._id), 0);
  out += `\n## ${p.label} (\`${p.name}\`, ${itens.length} itens)\n\n`;
  if (INTRO[p.name]) out += `${INTRO[p.name]}\n\n`;
  const rec = (pai, nivel) => {
    const fs_ = (filhos.get(pai) ?? []).slice().sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    for (const f of fs_) {
      out += `${"  ".repeat(nivel)}- ${f.name} (${total(f._id)})\n`;
      if (nivel + 1 < NIVEIS) rec(f._id, nivel + 1);
    }
  };
  rec(null, 0);
}
fs.writeFileSync(path.join(ROOT, "docs", "estrutura.md"), out);
console.log("✔ docs/estrutura.md gerado.");
