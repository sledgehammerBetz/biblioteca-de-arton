# Como uma mudança entra no módulo

O repositório no GitHub é a **única fonte** do `src/packs`. O `src` do PC não é mais editado
(foi renomeado para `src-antigo` em dezembro de 2026). O PC recebe só os packs compilados.

## Passo a passo

1. **Pedido.** Exemplo: "adiciona os itens X do livro Y".
2. **Branch e PR.** Numa branch, o Claude:
   - cria cada item novo com `npm run novo` (id único, arquivo e pasta certos, modelo do tipo);
   - edita `src/packs/<pack>/...`;
   - roda `npm run listas -- <pack>` (a lista-mestra do livro acompanha);
   - escreve a entrada no `CHANGELOG.md` (seção `## Não lançado`);
   - abre o PR.
3. **Conferência automática.** O GitHub Actions (workflow *Conferir*) roda:
   - `npm run check`: erros fazem o PR ficar vermelho; avisos aparecem no resumo da execução;
   - `npm run changelog`: o src mudou e o CHANGELOG não, ou sumiu linha de versão lançada → vermelho;
   - `npm run build`: tudo compila.
4. **Revisão.** A aba *Files changed* do PR mostra os arquivos novos, alterados e apagados.
   Apagar um arquivo faz parte do PR: ninguém apaga nada à mão.
5. **Merge.** Betzfer clica em *Merge* (ou pede ao Claude: "pode juntar").
6. **Packs no PC.** O Claude compila a partir da `main` e copia para
   `D:\Projetos\biblioteca-de-arton\packs` (mais `CHANGELOG.md`, `README.md` e `module.json` se mudaram).
   O Foundry precisa estar fechado.
7. **Teste** no Foundry.

## Publicar uma versão

Ver "Publicar uma versão" no README.

## Onde ficam as regras

- `templates/`: modelos de item (ver `templates/LEIAME.md`).
- `docs/listas/`: lista-mestra de cada pack (ver `docs/listas/LEIAME.md`).
- `tools/regras.json`: o que o `npm run check` exige (Toolkit, fonte, tipo × pasta, PM, exceções).
- `tools/dados/tormenta20-1.6.7.json`: ids, ícones e catálogo de melhorias do sistema, para conferir links
  e converter itens.
  Quando o sistema mudar de versão: `npm run ids-sistema -- <versão>`.
