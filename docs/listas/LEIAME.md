# Listas-mestras: o que cada livro tem e o que fica de fora

Um arquivo por pack (`<pack>.csv`), separado por `;` (abre direto no Excel). Só nome, tipo,
pasta e página: **nenhum texto dos livros**.

| Coluna | O que é |
|---|---|
| `situacao` | `entra` (está no pack), `falta` (deve entrar, ainda não entrou), `decidir`, `fora` (fica de fora de propósito) |
| `nome` | nome do item (ou do grupo, nas linhas `fora`/`decidir`) |
| `tipo` | tipo no Foundry, ex.: `poder/concedido`, `consumivel/food` |
| `pasta` | caminho de pastas no pack, ex.: `Itens › Alimentação` |
| `fonte` | livro e página, igual ao `system.source` |
| `id` | `_id` do item (só nas linhas `entra`) |
| `obs` | motivo (obrigatório em `fora`) ou observação |

## Como usar

1. **Revisão de um livro:** cada coisa do livro que não está no pack vira uma linha `falta`,
   `decidir` ou `fora` (com o motivo). Assim a próxima revisão não pergunta de novo.
2. **Item novo:** depois de criar o item em `src/packs`, rode `npm run listas -- <pack>`.
   A linha `entra` aparece sozinha, e a linha `falta` com o mesmo nome some.
3. **Item renomeado, movido ou apagado:** `npm run listas -- <pack>` atualiza.
   O PR mostra a mudança na lista.
4. O `npm run check` avisa quando a lista está desatualizada, e dá **erro** quando uma linha
   `entra` aponta para um item que não existe mais. Ele também mostra quantos `falta` e
   `decidir` ainda existem em cada pack.

As linhas `entra` são geradas; edite à mão só `falta`, `decidir`, `fora` e a coluna `obs`.
