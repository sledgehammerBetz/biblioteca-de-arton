// Trava do CHANGELOG.md, para PRs. Compara a branch atual com a base (main):
//  1. se algum arquivo de src/packs mudou, o CHANGELOG.md também precisa mudar;
//  2. nenhuma linha de versão já lançada pode sumir ou mudar. Versão lançada = tudo a partir
//     do primeiro título "## <número>" (ex.: "## 2.1.0: ..."). O que ainda não saiu fica
//     acima dele, num título "## Não lançado".
// Uso: npm run changelog                 (base = origin/main)
//      npm run changelog -- origin/outra (outra base)
// Para mudar de propósito uma versão antiga (ex.: corrigir um erro de digitação), o PR
// precisa da etiqueta "changelog-antigo" no GitHub (o workflow passa CHANGELOG_LIBERADO=1).
import { execFileSync } from "node:child_process";

const base = process.argv[2] ?? process.env.CHANGELOG_BASE ?? "origin/main";
const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

let erros = 0;
const erro = msg => { erros++; console.log("✖ " + msg); };

const mudados = git("diff", "--name-only", `${base}...HEAD`).split("\n").filter(Boolean);
const mudouSrc = mudados.filter(f => f.startsWith("src/packs/"));
const mudouLog = mudados.includes("CHANGELOG.md");
if (mudouSrc.length && !mudouLog)
  erro(`${mudouSrc.length} arquivo(s) de src/packs mudaram, mas o CHANGELOG.md não. Toda mudança entra no CHANGELOG (regra de ouro 4).`);

const lancado = texto => {
  const linhas = texto.split(/\r?\n/);
  const i = linhas.findIndex(l => /^## \d+\.\d+\.\d+/.test(l));
  return i < 0 ? [] : linhas.slice(i);
};
const antes = lancado(git("show", `${base}:CHANGELOG.md`));
const depois = lancado(git("show", "HEAD:CHANGELOG.md"));
const sobra = new Map();
for (const l of depois) sobra.set(l, (sobra.get(l) ?? 0) + 1);
const sumiram = [];
for (const l of antes) {
  const n = sobra.get(l) ?? 0;
  if (n > 0) sobra.set(l, n - 1); else if (l.trim()) sumiram.push(l);
}
if (sumiram.length) {
  if (process.env.CHANGELOG_LIBERADO === "1") {
    console.log(`⚠ ${sumiram.length} linha(s) de versões lançadas mudaram (liberado pela etiqueta changelog-antigo).`);
  } else {
    erro(`${sumiram.length} linha(s) de versões já lançadas sumiram ou mudaram no CHANGELOG.md:`);
    for (const l of sumiram.slice(0, 15)) console.log(`   - ${l.slice(0, 160)}`);
    if (sumiram.length > 15) console.log(`   ... e mais ${sumiram.length - 15}`);
  }
}

console.log(erros ? `\n✖ CHANGELOG com problema.` : `✔ CHANGELOG ok (${mudados.length} arquivo(s) mudados em relação a ${base}).`);
process.exit(erros ? 1 : 0);
