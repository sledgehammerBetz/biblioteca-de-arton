# Modelos de item

Um arquivo por tipo, usado pelo `npm run novo`. Cada modelo traz só o essencial: `type`,
`system.tipo`, ícone padrão, `system.source`, descrição vazia e, em poderes e magias, a ativação.
O Foundry preenche o resto com os valores padrão do sistema Tormenta20 1.5 quando abre o item.

| Modelo | Para quê | Pasta (seção 4) |
|---|---|---|
| `poder-geral`, `poder-classe`, `poder-racial`, `poder-origem` | poderes | `Poderes Gerais`, `Poderes de Classe › <classe>`, `Raças › Habilidades de Raça › <raça>`, `Origens` |
| `poder-concedido` | poder concedido (`--subtipo <deus>`) | `Poderes Concedidos` |
| `poder-distincao` | poder de distinção (`--subtipo <distinção>`) | pasta `Distinções › <distinção>` do pack do livro |
| `poder-complicacao` | complicação | `Complicações` |
| `poder-ability` | habilidade, doença, armadilha, perigo | conforme o livro |
| `magia-arc`, `magia-div`, `magia-uni` | magias | `Magias › Arcanas / Divinas / Universais` |
| `arma` | armas | `Itens › Armas › Simples / Marciais / Exóticas / de Fogo` |
| `equipamento-leve`, `-pesada`, `-escudo` | armaduras e escudos | `Itens › Armaduras e Escudos` |
| `equipamento-acessorio`, `-traje`, `-ferramenta`, `-esoterico` | acessórios, vestuário, ferramentas, esotéricos | `Itens › <categoria>` ou `Itens Mágicos › Acessórios Específicos` |
| `consumivel-food`, `-alchemy`, `-potion`, `-material`, `-ammo` | comida, alquímico, poção, material especial, munição | `Itens › Alimentação / Alquímicos / ...` |
| `tesouro` | animais, veículos, tesouros | `Itens › <categoria>` |
| `race`, `classe` | raça e classe | `Raças`, `Classes` |

Parceiros, familiares e montarias usam `poder-geral` (como os que já existem), nas pastas
`Parceiros`, `Familiares` e `Montarias`.
