# Histórico de mudanças

Da versão mais nova para a mais antiga.

## Não lançado

- **Correções da revisão geral (01/01)**: 108 itens corrigidos. Nenhum item mudou de nome, de pasta ou de compêndio.
  - **Deslocamento que ficava em 0 (18 itens)**: voo, natação, escalada ou escavação igual ao deslocamento agora aparece na ficha. São 7 poderes de Místico e Dobrador, Salto Oceânico, Em Chamas, Dádiva das Guildas, Necroespada, Âncora Naufragista, Carta Clow: Alada, Urodelo, Asas do Dragão, Passo Leve, Tratamento Monstruoso e Escolhido de Oceano.
  - **Botões que não apareciam no chat (28 itens, 45 efeitos)**: Poder do Vínculo, Futuro Melhor, Instante Estoico, Sorriso da Fortuna, Suflê Rubro, Buquê de Thantalla, Inspirar Bravura e outros. O botão "Terminar Cena" do mestre também apaga esses efeitos, mesmo os que duram um dia.
  - **Opções ligadas a um nome que não existe no sistema (27 itens, 58 opções)**: "Ataque Desarmado" virou "Ataque desarmado" (todo o Golpe Elemental do Dobrador dependia disso); o mesmo para espada curta, longa e bastarda, arco curto, Soco do Mestre, Seta Infalível, Lança Ígnea, Autoridade Feudal e Ofício: Cozinheiro.
  - **Coureiro e Defesa Ágil**: o efeito aumentava a penalidade de armadura em vez de reduzir. O sistema não deixa um efeito reduzir essa penalidade, então o nome do efeito avisa para reduzir na própria armadura.
  - **Outros**: Fúria Primitiva (PV temporários), Paradoxo do Gume (margem de ameaça em cliques), Memorizar Conhecimento (escola Adivinhação), Armadura Gélida e Perturbação Sombria (execução), Atrás das Linhas Inimigas e Forma Vegetal (imunidade a atordoado), Afinidade Dracônica (saiu a redução de veneno, que não existe no sistema) e Hálito Peçonhento (o dano de veneno agora é perda de vida).
  - **Textos (22 itens)**: erros de digitação e restos de diagramação.
  - **Números conferidos com os livros (5 itens)**: Yidishan (sem o Con +1), Memorizar Conhecimento (3 PM), Narga (+1d8), Greng (texto do adepto) e Defensor Rochoso Desperto (+3 na Defesa).

- **Construções especiais das aventuras (01/01)**: 17 itens novos em `aventuras`.
  - **Guerra Artoniana › Domínios**: o Baronato de Karst (pág. 123), com a ficha pronta do domínio, e as 11 estruturas únicas que o grupo ganha na campanha (pág. 123–126 e 210): Guilda dos Arqueiros, Restaurante Barril de Fogo, A Torre de Loras, Estábulo dos Cavalariços, Templo-Biblioteca de Tibar, Orquestra Vazia, Filial do Presunto, A Guarda de Karst, Capela da Guerra, Píer dos Piratas e Exclave Kovith.
  - **A Libertação de Valkaria › Bases**: Torre dos Libertadores e seus três cômodos próprios, Cristal Dimensional, Runa de Levitação e Quarto Adicional (Dragão Brasil #211, pág. 69–74).
  - **Fim dos Tempos › Bases**: Residência Paterfax (Arco 2, pág. 44).
  - Os efeitos vêm desligados, como os das outras construções. Com o T20 Toolkit, as fichas de domínio e de base já aplicam as regras.

- **Um ícone para cada opção (01/01)**: as 80 construções de domínio, os 41 cômodos, os 6 tipos de base, os 45 ativos de negócio e as 15 mobílias que usavam o mesmo ícone genérico agora têm um ícone que combina com o que são. O T20 Toolkit passa a mostrar essa imagem nas fichas. Itens que já estão nas fichas não mudam.

- **Tipos de base (01/01)**: os cinco bônus fixos (Centro de Poder, Esconderijo, Fortificação, Móvel e Residência) agora vêm desligados, como os das construções. Com o T20 Toolkit, a ficha da base já dá o bônus, e ele somava em dobro. Sem o Toolkit, ligue o efeito na ficha de cada residente. Itens que já estão nas fichas não mudam.

## 2.5.0: Regras de idade e escolha de atributo

- **Faixas etárias em um item por idade (29/12)**: em `herois-de-arton` › Regras Opcionais › Idade › Faixas Etárias, os 9 itens viraram 6, com o nome da idade: Criança, Adolescente, Adulto, Maduro, Velho e Ancião.
  - **Criança** reúne Sem Origem, Tamanho Menor e Protegido dos Deuses; **Adolescente** reúne Origem em Construção e Ímpeto Juvenil. Os efeitos foram reunidos, e o nome de cada habilidade do livro continua no texto.
  - Saíram os itens separados Sem Origem, Tamanho Menor e Origem em Construção. As cópias que já estão em fichas não mudam.

- **Envelhecimento do livro básico (29/12)**: 2 itens novos em `livro-basico` › Regras Opcionais › Idade: Maduro (45+ anos) e Velho (70+ anos), pág. 108, com os modificadores dos seis atributos sempre ligados. Velho já traz o total acumulado, por isso substitui Maduro. Heróis de Arton troca esta regra pela das faixas etárias: usar só uma das duas na ficha.

- **PV e PM nas faixas etárias (29/12)**: Criança, Adolescente, Velho e Ancião mudavam o atributo sem mudar os PV e PM. Agora a Constituição conta nos PV e o atributo-chave conta nos PM (`system.atributos.X.bonus` virou `system.atributos.X.value`). Cópias que já estão em fichas não mudam: troque pelo item novo.

- **Aumento de Atributo e Aspirante a herói automáticos (29/12)**: ao soltar um dos dois na ficha, uma janela pergunta o atributo e o item entra com o +1 já ligado e o atributo no nome, como "Aumento de Atributo (Força)". Fechar a janela não cria nada.
  - **Aumento de Atributo**: é do sistema, no compêndio Poderes. As seis cópias por atributo saem da janela do compêndio, mas continuam existindo, porque o Planejador do T20 Toolkit escolhe por elas. O código fica em `scripts/escolha-atributo.js`.
  - **Aspirante a herói** (`atlas-de-arton`, pasta Origens): os efeitos agora usam `system.atributos.X.value`, como os do sistema. Com `.bonus`, o +1 em Constituição não aumentava os PV. Itens que já estão nas fichas não mudam.

- **Mudanças de atributo agora contam nos PV e PM (29/12)**: 97 itens trocaram `system.atributos.X.bonus` por `system.atributos.X.value`. O sistema calcula PV e PM antes de somar o `.bonus`, então o atributo mudava e os PV e PM não. Itens que já estão nas fichas não mudam.
  - **Raças e origens**: os oito chassis de Golem com atributo (Barro, Carne, Espelhos, Ferro, Gelo Eterno, Pedra, Sucata e Chassi Dourado), Herança de Al-Gazara, Bênção das Fadas e Cria da Favela.
  - **Poderes**: Imperador, Rei, Rei Mercenário, Visconde, Ritual do Lich, Rainha Amazona, Saúde Perfeita, Habilidade de Herói, Grão-Mestre por Aclamação, Autoridade Eclesiástica (Marah), Linhagem Abençoada Superior, Aprimoramento Divino e Tatuagem do Ritual de Iskandor.
  - **Itens**: Soro Supremo, Implante: Braço de Ogro e Medalhão dos Povos (o texto diz que a penalidade afeta PV e PM).
  - **Perdas permanentes**: Gripe do Fluxo, Infecção Escarlate, Podridão da Múmia, Praga Coral, Moléstia Demoníaca, Varíola, Maldição: Conhecimento Proibido, Bênção de Megalokk e o –1 em Carisma dos cinco simbiontes do Devorador.
  - **Itens vestidos ou empunhados**: os 14 cristais de invocação da DB #192, Coroa Imperial, Coroa de Allihanna, Gemas Eternas, A Joia da Alma, Botas de Alward, Medalha do Deicida, Glória de Mustaraf, Necroespada, Vingança Rubra, Cetro da Permuta Funesta, Botas Inquietas, Coroa de Flores, Ossos Dracônicos, Pira Póstera, Véu Diáfano, Braçadeiras da Força do Colosso (só o +4 fixo), Coroa da Majestade Distorcida, Couraça do Guardião Celeste, Braço das Uivantes e Mente do Devorador.
  - **Outros ganhos e perdas duradouros**: 18 Atividades em Valkaria, Tratamento Monstruoso, Noite no Cemitério Errante, Tomo do Pesadelo, Fígado de Lagarto-Trovão, A Mesa dos Santos Solares e Maldição (Mil Verrugas).
  - **Continuam com `.bonus`**: efeitos que duram até um dia ou que o texto diz não darem PV nem PM (magias, transformações, fúrias, comidas).
  - **Regra**: Livro Básico JdA, pág. 17: se a Constituição muda, os PV mudam junto. As exceções vêm escritas no próprio efeito.

## 2.4.0: Compêndios por livro

- **Compêndios reorganizados (26/12)**: de 14 para 12 compêndios, com os mesmos 4.939 itens e os mesmos ids.
  - **Distinções**: o compêndio `distincoes` deixou de existir. Cada distinção foi para o compêndio do seu livro, na pasta Distinções: `herois-de-arton` (36), `deuses-de-arton` (23), `dragao-brasil` (14), `revista-tormenta20` (Cavaleiro Cerúleo) e `aventuras` (Andarilho do Horizonte e Cavaleiro Libertador em A Libertação de Valkaria; Cavaleiro da Redenção em Fim dos Tempos).
  - **Aventuras**: `jornadas-heroicas` e `so-aventuras` viraram o compêndio `aventuras`, com uma pasta por aventura.
  - **Barra de compêndios**: dentro de Biblioteca de Arton, as subpastas Livros, Suplementos e Aventuras e Revistas.
  - **Pastas no mesmo padrão**: Origens Regionais e Origens Mundanas viraram Origens; Itens Regionais virou Itens (com Itens de Origem e Alimentação); Encartes › Empório Purpúrea foi para Itens › Alquímicos; Chapéus foi para Itens › Vestuário; no `guia-de-npcs`, Poderes virou Poderes Gerais e Poderes de Classe › Arcanista; em `aventuras`, Perigos, Armaduras, Serviços e Poderes usam os nomes dos outros livros.
  - **Links antigos**: o arquivo novo `scripts/redirecionamentos.js` leva os links de fichas, diários e macros para o endereço novo.
  - **Opções de distinção**: 83 itens (implantes, gambiarras, inovações, cabriolas, melhorias de ornitóptero, armadilhas etc.) agora são do tipo habilidade, para o Planejador do T20 Toolkit não os oferecer como poder.
  - **Correções**: fonte de Guardião da Realidade e Herói Henshin (12 poderes) é Deuses de Arton; a pasta Aeronauto Goblin agora se chama Aeronauta Goblin.

- **Construções de domínio**: os 13 bônus fixos (Adega, Antro de Jogatina, Botica, Cadafalso, Capela, Estrada, Obra de Arte, Palco, Quarto Luxuoso, Sala do Trono, Salão dos Mistérios, Torre de Vigia e Trupe de Malabaristas) agora vêm desligados, como os dos negócios. Com o T20 Toolkit, a janela Domínios já dá o bônus, e ele somava em dobro. Sem o Toolkit, ligue o efeito na ficha do regente. Itens que já estão nas fichas não mudam.

- **Melhorias e encantos da Dragão Brasil e da Revista**: 13 itens ganharam no texto a linha que diz em que o item se aplica ("Melhoria para armas de fogo."), que o T20 Toolkit lê para os oferecer na aba de melhorias e na Forja: Cano Duplo, Cartucho de Papel, Engraxado, Estampada, Lâmina-Bruxa, Munição Expansiva, Tambor, Tesoura e as munições Agulha, Cauda-de-Andorinha, Crescente de Lena, Punhal e Rombuda. As cinco munições pedem a próxima versão do Toolkit.

## 2.3.0: Revisão PDF por PDF, 349 itens novos e automação

- **Ids de efeito corrigidos (24/12)**: 45 efeitos de itens criados em 23/12 tinham `_id` fora do padrão de 16 letras e números, que o Foundry pode recusar. Nada mais muda nesses itens.

- **Marca de Arsenal (23/12)**: item novo no pack `revista-tormenta20`, pasta Bênçãos (Revista Tormenta20 #21, campanha Fulgor dos Deuses, pág. 24). Tem opções ao usar de +2 no ataque (primeiro turno do combate) e +2 em testes sociais com devotos ou simpatizantes de Arsenal, e as mesmas opções com +5 para a versão aprimorada da #25.

- **Dragão Brasil, revisão do pré-Jogo do Ano (#145 a #182) (23/12)**: última parte da revisão do pack `dragao-brasil`, com texto conferido, automação e 19 itens novos.
  - **Itens novos, parceiros**: Celene, Daeniel, Lauss, Sho Manuke, Sinistro, Noah, Grakgran Khore e Vondo Benthoneri (Arco da Fé, #177), Rei Tonberry (#180), Sir Lucian (#181) e Gorr (#182).
  - **Itens novos, equipamentos e poderes**: Espada Dorcha (#181), Lanterna da Culpa e Necroespada (#182), Bastão Mágico e Nuvem Voadora (Artefatos › Sun Wukong, #204), e os poderes Especialista em Itens Mágicos, Maestria em Itens Mágicos e Afinidade com Magia (#175).
  - **Correções**: Garra do Dragão diminuía a margem de ameaça em vez de aumentar, e não aumentava o multiplicador. Amigo da Magia dava +2 em toda resistência, e não só contra magia. Os bônus de Mata-Dragões e Excalibur contavam em dobro e entravam em outros itens nas rolagens rápidas (sem a janela de opções). Urso da Neve, Arauto e Sábio tinham efeitos que não faziam nada. Bastão de Mitral, Tomo de Especialista, Varinha de Aço-Rubi, Raios e Trovões e Vapores Tóxicos já vinham marcados em toda magia.
  - **Magias da #182 e Disparo Gélido**: aprimoramentos com custo em PM e aumento de dano.
  - **Comidas, armadilhas, traumas, perigos, golpes sujos, performances de bardo, gênios e Pacto Elemental**: botões no chat, testes, condições e rolagens.

- **Dragão Brasil #222 a #233: correção, automação e itens que faltavam (23/12)**: pack `dragao-brasil`, sem mudar nome nem pasta dos itens que já existiam.
  - **Cartas Clow, segunda parte (#216, pág. 33–52)**: 31 cartas novas, de Flor a Voz, em Artefatos › Cartas Clow (DB #215). A coleção fica com 52 cartas.
  - **Parceiros novos**: Nahobino, Aogami, Leanan Sidhe, Lilith e Ishtar (#205, pasta nova Parceiros › Shin Megami Tensei (DB #205)); Trilobita e Nautilon (#193) e Jagualle (#206), em Parceiros › Avulsos.
  - **Outros itens novos**: Fusão Demoníaca (#205, Poderes Gerais › Shin Megami Tensei (DB #205)), Lâmina de Essência (#205, Itens › Armas › Exóticas) e O Dado (#206, Artefatos).
  - **Correções**: Flechada Precisa Distante I, II e III diminuíam a margem de ameaça em vez de aumentar. Os parceiros dos Cães das Colinas (#229) tinham efeitos que não faziam nada; agora há um efeito por nível, para ligar só um. Escudo Elemental, Resistência Tenebrosa e Proteção da Terra também tinham opções sem efeito. Armadura Rochosa e Alma de Dragão perderam rolagens que não eram delas. A zipana passou a ser arma leve, como diz o texto.
  - **Lâminas de Sir Duncan**: melhorias e encantos de cada arma, formas alternativas, rolagens e custos.
  - **Classes**: Comandante, Sentinela, Capanga, Cruzado, Miragem e Místico com opções por elemento, botões, rolagens e custos; Guias Elementais com as ordens de cada guia.
  - **Poderes de combate (#227), Divinas Organizações (#228), Halak-Tûr (#231), Ubani (#233) e raças da #224**: opções ao usar, testes de resistência e rolagens.

- **Dragão Brasil #201 a #221 e Dobrador do Almanaque (23/12)**: 3 itens novos, 114 corrigidos ou automatizados.
  - Novos: Romper Fluxo de Mana e Inimigo Meu (distincoes › Heróis de Arton › Caçador de Dragões), que só existem na DB #201, e a arma mágica Agulha (Hornet), da DB #219.
  - Condições da DB #219: vulnerabilidades, imunidades e efeitos que faltavam em Abençoado, Arrefecido, Congelado, Eletrizado, Molhado, Intrépido, Leve, Veloz e Relaxado. Poderoso não reduzia o custo em PM.
  - Cartas Clow: opção de –1 PM para quem já conhece a magia da carta; custos das cartas ativas; a descrição da Balança tinha um trecho da carta Bolhas.
  - Dobrador: Dano Elemental por nível, tipos de dano de cada dobra, todos os efeitos de Golpe Elemental, Defesa Elemental e Modelo Avatar.
  - Despertar Ancestral: Essência Gélida, Fulgor Púrpura, Perfeição Marcial, Corte do Vácuo e outros 13 poderes.
  - Coração Derretido de Shou Lao: a margem de ameaça valia para todas as armas; agora só para ataque desarmado, e os outros efeitos do punho existem.
  - Arsenal do Deserto, Arma de Morte (dano de trevas), Legião Tapistana, dragões de Westeros, Arsenal da Alvorada e poderes raciais da DB #212.

- **Dragão Brasil #191 a #200 (23/12)**: 200 itens conferidos com as revistas, 104 corrigidos ou automatizados.
  - Cristais de Invocação (14, DB #192): dano e cura de cada nível, custo em PM das conjurações, voo, natação, deslocamento, redução de dano e bônus prontos.
  - Samurai: Espírito Incisivo aumentava a margem de ameaça em vez do multiplicador de crítico. Ataque Disciplinado e Avalanche das Três Mãos usavam um bônus que não entrava no ataque. Shogun, Kyudo, Ira Gentil, Honra dos Ancestrais e os Kiai ganharam opções prontas.
  - Miragem: Esquiva Instintiva e Espiral Ampla ficavam sempre ligadas, mas só valem durante a Dança da Areia. Demônio de Areia: Escorpião não causava a perda de PV; Urubu não somava Sabedoria nos PV; Coração de Trovão não dava a imunidade a medo.
  - Instinto Dracônico e Postura de Combate: Dragão Incansável diminuíam a margem de ameaça em vez de aumentar.
  - Refeições e Vitória Líquida valiam só por estar na mochila; agora o bônus sai por botão no chat.
  - Defesa Hostil: limite pelo nível de caçador. Tiro em Linha: o custo é 1 PM (a revista diz "1 PE").
  - Poderes dracônicos: asas, percepção às cegas e a penalidade de –1 contra habilidades de dragões.

- **Dragão Brasil #183 a #190 (23/12)**: 180 itens conferidos com as revistas, 140 corrigidos ou automatizados.
  - O Arsenal (DB #188): os encantos ameaçadora, energia oposta e ignorar redução de dano valiam para todas as armas do personagem; agora só para a própria. Entraram os encantos que faltavam (anticriatura, sanguinária, veloz, energética, tumular, drenante, trovejante), o tipo do dano elemental e os três escudos completos. Picareta de Marmaduk: ameaçadora dá +1 na margem, não +2 (a margem 20 duplica para 19).
  - Raças: Goron tinha Destreza –1 na ficha, mas não no texto. Jotunn (os três) agora são Grandes e têm o espaço extra e a redução do seu elemento. Imunidade a fogo, vulnerabilidade, visões e voo de Goron, Korok e Rito agora entram na ficha.
  - Runas dos Nove Reinos (24): dano, custo em PM, condições e bônus por runa adicional nos botões e na janela de ataque.
  - Espadas das edições #183 e #184, Master Sword, materiais e melhorias: opções prontas na janela de ataque.
  - Origens, poderes de ladino e de lutador e poderes dos Perpétuos: bônus em perícia que não mudavam o teste (Aparência Adaptável, Súplica aos Aesir) corrigidos; margem e crítico da Terceira Mão automatizados.
  - Bomba Improvisada: o custo é 1 PM (a revista diz "1 PE").
  - Colete à Prova de Balas: redução 10 contra perfuração.

- **Dragão Brasil: distinções e defeitos conhecidos (23/12)**:
  - As 14 distinções da revista (pasta Dragão Brasil do pack `distincoes`) foram conferidas poder por poder e automatizadas: opções na janela de ataque, magia ou perícia, rolagens, botões no chat e custo em PM.
  - Defeitos: Fúria Fria (Mestre da Fúria Fria) e Arsenal de Coral (Presa de Coral) diminuíam a margem de ameaça em vez de aumentar.
  - Cada distinção conta só os próprios poderes. Antes 16 distinções usavam a mesma etiqueta (`Dragao`), e ter poderes de duas delas somava errado. Vale também para Cavaleiro Cerúleo; a Marca não conta mais.
  - Acrobacia Aérea (Cavaleiro Cerúleo): o bônus na Defesa segue o número de poderes da distinção.
  - Deslocamentos que não apareciam na ficha: Carta Clow: Alada, Andar pelas Paredes (Dobrador), Escavadeira, Andar no Ar, Empuxo e Urodelo.
  - Bori Enredado: o +1 na CD virou opção ao lançar a magia. Afinidade Elemental (Místico): redução de 5 por círculo. Soro Supremo (Ameaças de Arton): os atributos passam a somar como bônus.

- **Fim dos Tempos (Arcos 1 e 2), todas as categorias (23/12)**: revisão das 150 fichas da pasta `Fim dos Tempos` (pack `jornadas-heroicas`), dos 8 poderes do Cavaleiro da Redenção (pack `distincoes`) e 57 itens novos.
  - Atividades em Valkaria: 56 das 66 agora aplicam sozinhas os bônus em perícias, atributos, deslocamento e CD, com rolagem dos PV e PM temporários. O efeito vale enquanto a atividade estiver na ficha; apague-a no fim da aventura. As outras 10 dão magias, poderes ou imunidades e ficam só no texto. Página da Corrida corrigida (76).
  - Atividades em Vectora: rolagem de atributo (Cirurgia e Turismo Planar), recuperação da estadia luxuosa e opção do Passeio de Balão.
  - Bebidas anãs e pratos do Castelo do Sabor: botão no chat para cada benefício, teste contra embriaguez e o –2 PM de quem está viciado.
  - Metal Arco-Íris: o +5 contra a Tormenta valia sempre, contra tudo; agora é opção ao usar. Rolagem do elemento e +6 contra corrompidos.
  - Ativos de negócio: 24 dos 45 com efeito ou opção. Os efeitos vêm desligados: com o módulo T20 Toolkit, que tem negócios próprios, deixe-os assim para não somar em dobro. Saíram textos do rodapé e das regras gerais que tinham entrado na Creche e na Torre Arcana.
  - Parceiros: Carregador com a carga de cada nível, Paollus com o Ataque Furtivo +2d6, Vyrda com o +1d8, Batatino ligado à magia Controlar Plantas.
  - Cavaleiro da Redenção: rolagem de Provocação Flamejante com o aumento por PM, usos por rodada de Conceder Segunda Chance, botões de Compartilhar Defesa. Os poderes usavam uma etiqueta comum a outras distinções; agora têm a própria, para a contagem sair certa.
  - Novos, itens: Copo de Ar, Truque na Mágica, Ensopado de Rabo de Lagarto e Olho de Sapo, Bebida do Mungo Joe e os 19 chapéus dos anões rivais (pasta nova `Itens/Chapéus`).
  - Novos, veículos e montaria: Carroça de Lagarto Interno, Foguete Goblin, Ornitóptero Goblin, Montaria: Serpe Mal Domada.
  - Novos, poderes concedidos: Palavra de Drelene, Procrastinação Criativa. Bênçãos: Capela de Marah, Noite no Cemitério Errante.
  - Novos, armadilhas: Teto Esmagador, Fosso Triplo, Sala Alagada, Símbolo da Cegueira e Surdez, Tesouro Infinito. Perigos complexos: Briga de Taverna (Calliko), Bombardeio ao Forte, Horda de Zumbis da Tormenta.
  - Novos, parceiros: Annabel, Arlo, Bartram, Belinda, Cletus, Dona Erneshia, Edwina, Elmer, Fermond, Grena, Gronko, Lena, Lorelei, Mabel, Moira, Morgan, Nada Mais que a Verdade, Quimby.
  - Ficaram de fora os NPCs que o livro só chama de "parceiro" de um tipo do livro básico (Abner, Astelle, Doran, Gaspar, Haran, Isabrine, Jansel, Jonid, Mortimer, Nadine, Nathanael, Raguria, Ritanna, Salisha, Tarik, Vadrinne, Zagar e outros), as passagens de catapulta e teletransporte, e o que já está em outros packs (Ignis, Kiki, Rexthor, Vigilante Mascarado).

- **Guerra Artoniana, todas as categorias (23/12)**: revisão das 44 fichas da pasta `Guerra Artoniana` (pack `jornadas-heroicas`) e 17 itens novos.
  - Armas (Artefato de Cross, Carthalkan, Zakharin, Doutrinadora, Lâmina de Sangue, Violência, Ódio, Arco Élfico): bônus que valiam para todas as armas do personagem agora são da própria arma. Dano, margem e multiplicador já contam adamante, mitral e maciça; encantos com custo estão nas opções ao usar. O bônus de Carthalkan contra a margem estava invertido e a Zakharin causava +2d8 em vez de +4d8 contra finntroll.
  - Muralha com Defesa +11, penalidade –4, RD 5 e +1 em resistência. Armadura do Cavaleiro Morto era um "tesouro" e virou armadura de verdade (Defesa +13, penalidade –6).
  - Braço Metálico: o +2 no ataque foi refeito (sem mudança de valor). Braço das Uivantes: o dano extra agora é de frio.
  - Consumíveis com rolagens, condições e testes: Frango Assado Mágico, Rubromel, Essência de Mana Especial e Lágrimas do Carrasco.
  - Montarias (Grifo, Gárgula, Serpe) com um efeito completo por nível; ligue só um.
  - Parceiros: Alyssa piorava a margem de ameaça em vez de melhorar; o ataque de Ayleth não funcionava; Lothar, Nargom e Ayleth ganharam os níveis que alcançam mais tarde na campanha; Shivara com os dois dados, o ataque de 3 PM e o botão de início de combate.
  - Bênção de Megalokk com um efeito por alteração; Caminho da Mão Vazia com botão no chat.
  - Pastas: O Tibar de Prata foi para `Artefatos`, Vassoura do Contra e Armadura do Cavaleiro Morto para `Itens Mágicos`; a pasta `Tesouros` ficou vazia e saiu. Pastas novas: `Itens/Armaduras` e `Bênçãos`.
  - Novos, itens: O Chapéu de Palha, Matriz Energética de Amrynn, Escafandro Kliren, Respirador Purista, Vinho Élfico de Lenórienn.
  - Novos, parceiros: Loras, Aeripharian, Amrynn, Drannor, Qinalla, Tropas de Svalas.
  - Novos, bênçãos: Essez, Barão Abelard, Baia de Hippion, Causo na Fogueira, Treinamento Miyashi-Do (saiu de dentro do Caminho da Mão Vazia), Tatuagem do Ritual de Iskandor.
  - Ficaram de fora os NPCs que o livro só chama de "parceiro" de um tipo do livro básico (Klunc, Almuth, Isilgro, Phryxos, Lasus, Syphus, Iskandor, Taulin, Ellete, Espinha, Exotropa) e o que já está em outros packs (Pistola-Tambor, Cavalo de Namalkah, Hippion, Dai-kabuto, Cocatriz, Glong, Ginete Altivo).

- **Coração de Rubi, todas as categorias (23/12)**: revisão das 22 fichas da pasta `Coração de Rubi` (pack `jornadas-heroicas`) e 4 itens novos.
  - Artefatos e itens mágicos: Coração de Rubi, Adaga do Último Suspiro e Espada da Tormenta com encantos, melhorias e material nas opções ao usar (a Espada já traz dano 1d12+2, margem 17); Cálices de Mulk com a perda de PV e o teste; Manopla dos Anões cobrava o PM duas vezes; Manoplas do Mestre Moldador com o aprimoramento de +3 PM.
  - Alimentação e alquímicos: Sementes Carmesim, Seiva Rubra e Pomada Protetora com rolagens e botões.
  - Parceiros: Artemis, Galix, Goro e Penellope com os benefícios do tipo e do nível; Masaru tinha bônus de ataque que não funcionavam no sistema; K, Lonien e Reynard ligados ao entrar na ficha.
  - Novos: Parvathar, o Pulmão da Montanha (artefato, pág. 66); Hariken (katana de Muramune, pág. 92); Stahg (Familiar) (pág. 27); Armas de Rhond (propriedades de classe) (pág. 109).
  - Pasta nova: `Coração de Rubi/Itens/Materiais Especiais`.
  - Ficaram de fora Ezequias, Schaven e Muramune, que o livro só chama de "parceiro" de um tipo do livro básico.

- **A Libertação de Valkaria, todas as categorias (23/12)**: revisão das 53 fichas da pasta `A Libertação de Valkaria` (pack `jornadas-heroicas`) e das 12 fichas das distinções do livro (pack `distincoes`), com 32 itens novos.
  - Escolhidos dos Deuses: opções e botões em quase todos (Azgher, Glórienn, Lin-Wu, Marah, Megalokk, Nimb, Tanna-Toh, Tenebra e outros). Escolhido de Arsenal/Keenn tinha um bônus de ataque que não funcionava no sistema; Escolhido de Tauron e Tenebra cobravam o PM duas vezes.
  - Artefatos: O Desbravador com Anticriatura correta (+4d8 por 2 PM, uma vez por rodada) e margem de ameaça do mangual corrigida e as cinco formas trocando dado, tipo de dano e crítico.
  - Honrarias de Candeh'ssa: Biblioteca, Churrascaria, Laboratório, Pesqueiro e Taverna automatizadas; Casa de Banho e Estalagem com os serviços de PV do livro.
  - Alimentação: os cinco acompanhamentos do misturadinho com botões ou rolagens e o preço da porção.
  - Poderes de Glórienn, Pássaro de Fogo e distinções Andarilho do Horizonte e Cavaleiro Libertador automatizados (Domínio de Terreno com um efeito para cada terreno; Inspirar Bravura cobrava o PM duas vezes).
  - Novos, pasta `Afinidades de Candeh'ssa`: 31 itens "Afinidade: NPC", com os três níveis de benefício de cada morador (pág. 22, 35 a 45 e 126).
  - Novo, pasta `Pontos Divinos`: Pontos Divinos (pág. 52).
  - Ficaram de fora os NPCs que o livro só chama de "parceiro" de um tipo do livro básico, sem habilidade própria (Hillard, Hironobu Kentaro, Drinna, mobília de Ranad).

- **Revista Tormenta20 (29 revistas), Encartes do Empório Purpúrea e receitas Sal & Tormenta (23/12)**: revisão completa das 54 fichas do pack `revista-tormenta20`, uma categoria por vez, e 23 itens novos.
  - Encartes e alquímicos: Cosmético Feérico, Desengripante Ósseo, Desescamidificador, Lubrificante de Ouvido, Perfume Purpúrea, Poção da Coragem e Primer Defesa Blindada ganharam botões que aplicam o efeito; as Essências de Mana e a Panaceia rolam os dados pelo cartão; ação de uso preenchida em todos.
  - Itens mágicos e artefatos: Cetro do Poder Usurpado aumenta o dano do Raio Arcano; Coroa das Serpes treina Adestramento e Cavalgar; Hexalépide e Pentalépide com a resistência a dragões; Lança do Guerreiro Dragão com alcance curto.
  - Alimentação, armas e materiais: Bolo de Linhaça, Licor de Lágrimas, Treckodimm, Espada Enigma (modos), Katar, Aço Sillariano, Tixonessica, Vidro Selentino, Tesoura e Casaco Braseiro automatizados. Quitina Razza ganhou efeitos e a fonte certa (Revista Tormenta20 #19, pág. 22).
  - Parceiros e montaria: efeitos completos por nível, custo em PM só na opção que gasta PM, botões de condição. Dame Lia tinha um bônus de ataque que não funcionava no sistema.
  - Poderes: Enigma da Espada, Alma das Nuvens e Asas Emplumadas automatizados; Enigma da Espada e Método Zaratt sem CD que não existe no texto.
  - Parceiros novos: Hip Higgarin (#03), Acácia, Alvolis e Capitão Tabalinn (#08), Trina e Zakkrad (#09), Sorriso (#10), Violeta e Íris (#12), Hanalendariana (#18), Flor-Luz Celestial (#24), Cassiella (#27) e Liriavel Cintilara (#29). Montaria nova: Mojo’sarindi (#13).
  - Outros itens novos: Bênção da Flor-Luz (#24), Corte Limpo (#05), Promessa de Cinzas (#22), Peçonha Flamejante (#14), Couro de Lyuba (#17), Couro de Selako e Dente de Selako (#18), Coração Purpúrea e Ceia do Reencontro (receitas).
  - Pastas novas no pack: `Bênçãos`, `Itens/Alquímicos` e `Itens/Tesouros de Criaturas`.
  - Ficaram de fora os NPCs que a revista só chama de "parceiro" de um tipo do livro básico, sem habilidade própria (Buhrik, Fargen, Calêndula, Hortênsia e outros).
  - `so-aventuras`: removido o Couro de Dragão incluído na revisão anterior, porque o sistema já tem o mesmo item.

- **Só Aventuras, revisão completa (23/12)**: décimo PDF da revisão, com Torre dos Pesadelos, que fica no mesmo pack. Os 14 itens de so-aventuras foram lidos contra os textos:
  - **Armadilhas**: as oito ganharam rolagem de dano, teste de resistência no cartão e botões de condição (Agarrado e Fraco).
  - **Itens**: Bálsamo da Drogadora com rolagem de cura; Fígado de Lagarto-Trovão com o efeito de +1 em Força (vem desligado) e sem ocupar espaço; Vitarium com a opção de +1 PV por dado em magias de cura.
  - **Parceiros**: Lislah com rolagem de cura; Judara com os benefícios de médica veterana, que faltavam no texto, e as rolagens.
  - **Tomo do Pesadelo**: teste de Vontade e o +1 em Inteligência, Sabedoria ou Carisma.
  - **Novos (16)**: parceiros Glong, Eltras, Capitã Joldan, Kalyadrix, Lana e Glop do Laboratório; artefatos Cálice dos Contos e A Mesa dos Santos Solares; itens mágicos Espada de Sir Gorboduc e Amuleto de Astos; Balista (navio), Corda de Teia de Aranha, Peçonha Arcana, Casulo de Seda, Couro de Dragão e Centelha Onírica Menor.
  - **Fora de propósito**: os itens das caçadoras que Ameaças de Arton republicou (Garra Feroz, Óleo de Besouro, Pó Azul, Presa de Serpente, Veste de Teia de Aranha e Gládio) não foram repetidos.

- **Guia de NPCs, revisão completa (23/12)**: os 32 itens do pack `guia-de-npcs` foram conferidos com o livro.
  - Parceiros: um efeito completo por nível no Brucutu (com os espaços de carga) e no Molosso Deheoni; Rainha Euphana rola a cura; Falcão tem o teste, os botões de +1 a +4 e a cegueira (o bônus de ataque não funcionava); Go Blinn tem o efeito de Meu Cantinho.
  - Armas: opções próprias no Machado de Lenha, Presuntador (energético), Avir (tumular, cajado arcano), Báculo da Fé (fogo ou frio) e Kum’shrak; antes, alguns desses bônus apareciam em todas as armas do personagem.
  - Itens mágicos e artefatos: Face Dracônica (+2 na CD), Braceletes das Escamas, Gemas Eternas (+2 na CD), Carthalkan (herdeiro da família Sharpblade) e Artefato de Cross (+1d12 a cada 2 pontos acima da Defesa); os bônus de atributo das coroas e das Gemas Eternas não mudam mais PV e PM.
  - Caminho da Mão Vazia: botão que vale até o fim da cena. Serpentes Dracônicas cobrava 1 PM duas vezes.
  - Item novo: Fragmentos de Runas (Itens › Tesouros de Criaturas).

- **Uma Visita a Vectora, revisão completa (23/12)**: os 55 itens do pack `uma-visita-a-vectora` foram conferidos com o livro.
  - Parceiros: um efeito por nível no Glop de Guarda e no Mecanosservo Guardião, opções no teste para a Coruja Conselheira e o Mecanosservo Ajudante.
  - Alquímicos e catalisadores: CD, ação, alcance e rolagens; Pó de Estrela Cadente e Mapa Planar agora aumentam +1 por dado de verdade; Cabelo de Fada e Fragmento de Mana Condensada reduzem os PM da magia.
  - Melhorias: Bênção da Guerra e Eletrificada têm a opção de bônus no ataque e no dano.
  - Serviços: rolagens (Noite de Wyrt, Clarividência, Rito da Troca Vital, Guia Urbano, Consulta na Biblioteca das Respostas e outros) e opções no teste; Noite de Wyrt tinha texto de outros dois lugares do livro no fim; Tratamento Monstruoso tem um efeito para cada benefício.
  - Páginas corrigidas em 10 itens.
  - Itens novos: Leitura na Ampulheta, Poção Batizada, Goblins Aeronautas (transporte), Carona Alada (transporte) e Teletransporte (transporte).
- **Deuses de Arton, correção (23/12)**: 36 poderes (Dádivas, Autoridades Eclesiásticas, Mensagem de Paz e Herança de Drash) mostravam por engano "Fortitude CD 20 evita a contaminação", e 3 tesouros estavam marcados como doença. Erro da revisão de hoje, corrigido.

- **Bestiário de Arton, itens e materiais (23/12)**: os 8 itens do pack `bestiario-de-arton` foram conferidos com o livro.
  - Corrigidos: redução de dano da Carapaça de Ankthyr e do Amuleto de Neruíte (não funcionava); Mel de Abelha-Grifo aumentava o total de PM, mas o livro aumenta o limite de PM por uso (agora é um lembrete no botão do chat).
  - Língua Amaldiçoada ganhou a opção de –2 PM em Rogar Maldição; Veneno Ósseo rola a perda de PV; Cera de Abelha-Grifo tem efeito para ignorar a penalidade de armadura em Furtividade; Penas de Fênix têm link para Dom da Ressurreição.
- **Bestiário de Arton, magias (23/12)**: Conjurar Noggs e Megalon ganharam os aprimoramentos com custo em PM; Megalon tem botões no chat para o alvo (Força e redução de dano) e para o dono do parceiro (Defesa, dano e redução de dano).
- **Bestiário de Arton, itens novos (23/12)**: pasta nova `Itens › Tesouros de Criaturas` com 19 itens que o livro manda extrair de criaturas: Ovo de Euríade, Lascas de Mitral, Couro de Crocodilo, Couro de Fobossuco, Liga Drolem, Centelha Elemental, Cinzas de Fênix, Essência de Morte, Pena Gélida, Destroços Recicláveis, Glândula Salivar, Glândula Salivar Monstruosa, Peças Reaproveitáveis, Centelha Onírica, Centelha Onírica Real, Âmbar Dourado, Orbe de Essência, Espinhos Putrefatos e Coração Ressecado de Quimera.

- **Bestiário de Arton, parceiros, montarias e familiares (23/12)**: os 22 parceiros e os 3 familiares do pack `bestiario-de-arton` foram conferidos com o livro.
  - Parceiros e montarias com níveis agora têm um efeito completo por nível (ligue só um): Abelha-Grifo, Chacal, Corcel das Trevas, Coruja-Gigante, Grifo Celestial e Hipogrifo.
  - Corrigidos: Cão Engenhoca (o +1 no ataque não funcionava), a redução de dano do Aspecto de Azgher, do Corcel das Trevas e do Lagarto-Elétrico (não funcionava) e a página de vários itens.
  - Novas opções ao usar: bônus em investida (Alce, Grifilho), dano uma vez por rodada (Alce, Chacal, Corcel das Trevas, Golfinho, Grifo Celestial), Aspecto de Thwor (1 PM, +1d12), Texugo, resistência a magia (Coruja-Gigante), desconto de PM (Aspecto de Tenebra, Canifado, Hipogrifo de Nimb, Lagarto-Elétrico, Vestígios).
  - Golfinho e Lagarto-Elétrico rolam o próprio dano e cobram 1 PM.
  - Links para as magias e os poderes citados.

- **Bestiário de Arton, categoria 1, Raças e habilidades de raça (23/12)**: 5 raças e 41 habilidades revisadas com o texto do livro.
  - **Armas naturais que não rolavam nada**: Cascos, Chifres, Cauda, Toque Psíquico, Forma Híbrida e as Formas de Lobo agora rolam ataque e dano com Força.
  - **Elfo-do-gelo**: a redução de frio 10 não somava na ficha e o +1d4 de frio não aparecia na janela de ataque; agora vale para ataques (já vem marcado), magias, poderes e consumíveis.
  - **Salamandra**: redução de fogo 10 e imunidade de Alma da Fornalha corrigidas; Calor Natural tem botões de +1d6 e +2d6 pela cena; Fraqueza Glacial soma +1 de dano de frio por dado.
  - **Vampiro**: as bênçãos contam para Chamado das Trevas (–1 por bênção) e Sensibilidade ao Sol (1d6 por bênção). Cura Acelerada passa a 10 PV no 11º nível, Forma de Morcego ganhou o +2 em Destreza que faltava, Drenar Sangue e Dominação custam a ação certa, Predador Sorrateiro ignora a penalidade de armadura, e Sede de Sangue tem botões para cada tipo de sangue e para a fome.
  - **Lobisomem**: botões para as duas formas, dois dados de Controlar Licantropia e a –5 da noite da transformação. As formas não cobram mais 1 PM à toa.
  - **Lâmia e Manotauro**: –1 PM em magia já conhecida, com links; penalidade ao carregar cavaleiro; botão de Abalado em Medo de Altura.
- **Redução de dano em outros packs (23/12)**: 9 itens usavam uma chave que o sistema recalcula, e o bônus sumia: Glop de Guarda, Criação dos Deuses, Essência Gélida, Proteção da Terra, Ser das Sombras, Vitarium, Comunhão Elétrica, Abraço da Chama e Proteger Sempre. Herança de Arbória: o tamanho Pequeno da forma Sorrateira também não era aplicado.

- **Atlas de Arton, categoria 2, Itens regionais e alimentação (23/12)**: 11 itens revisados.
  - Assado Deheoni, Buquê de Thantalla e Macarrão de Caravana ganharam botão no chat: quem come recebe a opção do prato na janela de uso. O +2 do Macarrão não entrava no teste.
  - Ferramenta agrícola custava T$ 100 (esse valor é o dinheiro que a origem dá); agora T$ 2, como a lança, com texto próprio. Treckod ocupava 10 espaços; agora ocupa ½, como as outras refeições.
  - Tatuagem Mística: o +1 na Defesa não funcionava; agora é um efeito para ligar. Lupa e Títulos de terras: textos e opções acertados. Todos os itens dizem de qual origem vêm.
- **Atlas de Arton, categoria 3, o que faltava (23/12)**: 11 itens novos.
  - Poder geral **Presente de Wynlla** (magia, p. 111) na pasta nova Poderes Gerais, com o desconto nos aprimoramentos.
  - **Perigo: Área de Caos Arcano** (p. 114) na pasta nova Perigos, com a rolagem de 1d8, o teste de Misticismo e o dano da explosão.
  - Em Itens Regionais: Fardo de madeira Tollon (p. 278) e os itens de origem com regra ou preço: Fragmento de estandarte, Vara de pesca, Peixes raros salgados, Réplica de peça artística élfica, Mercadorias sortidas, Mercadorias raras e variadas, Peças sobressalentes e Aparato mágico. As origens têm link para eles.

- **Atlas de Arton, categoria 1, Origens regionais (23/12)**: as 66 origens e o parceiro Alikunhá revisados com o texto do livro.
  - Todas ganharam a linha **Itens** do livro (só Desertor da Supremacia tinha), com link para os itens do sistema e da Biblioteca, e a página certa (470 a 479; antes quase todas diziam 472).
  - Barão Arruinado é de Trebuck (estava Khalifor). Querido Filho: faltava o verbo "recebe" no benefício.
  - Perícias que faltavam: Ofício (armeiro) em Anão de Armas, Armeiro Armado e Nobre Zakharoviano; Ofício (alquimista) em Aprendiz de Drogadora; Ofício (artesão) em Lenhador de Tollon. Proficiência com escudos em Andarilho Ubaneri, Desertor da Supremacia e Legionário, e com armas de fogo em Procurado.
  - Desertor da Supremacia: o +2 no ataque virou opção na janela de ataque. Nobre Zakharoviano dava sempre +2 PM; agora são +2 por patamar.
  - Troca de atributo da perícia (efeito desligado, para ligar se compensar): Duyshidakk Infiltrado, Emissário Ubaneri, Liricista de Lenórienn, Tradicionalista Svalano, Trapaceiro Ahleniense e Um com os Kami.
  - Automação nova: Aspirante a herói (um efeito por atributo), Aristocrata Dai’zenshi (PM temporários), Catador da Cidade Velha (botões de natação), Filhote da Revoada (dois dados por 1 PM), Barão Arruinado, Assistente Forense, Duplo Feérico, Estandarte Vivo, Membro do Principado, Nitamuraniano, Plebeu Arcano e Rebelde Agitador.
  - Alikunhá (Parceiro): texto repetido removido; cada elemento tem link para os tipos de parceiro.

- **Livro Básico, categoria 3, Artefatos, itens e serviços (23/12)**: revisados os 5 artefatos, a Adaga da Tormenta e os 3 animais de `livro-basico`, e criados 12 serviços.
  - **A Espada-Deus e Adaga da Tormenta**: os encantos valiam para todas as armas do personagem; agora são opções da própria arma. A espada ignora redução de dano e a adaga ganhou o +5 contra desarmar.
  - **O Baralho do Caos**: o +10 em Jogatina não entrava no teste. Corrigido, com a opção de –10, a rolagem de 1d100 e as cartas permanentes (Anel, Árvore, Noite, Trono) como efeitos desligados.
  - **A Joia da Alma e O Olho de Sszzaas**: opções para lançar magia pagando só os aprimoramentos; o Olho rola Misticismo.
  - **Os Rubis da Virtude**: a RD 2 usava uma chave que não soma; use um item por rubi.
  - **Pasta nova Itens › Serviços**: Estadia Comum, Confortável e Luxuosa (rolam a recuperação), Condução Terrestre, Marítima e Aérea, Tratamento de Curandeiro, Magia de 1º, 2º e 3º Círculo, Mensageiro e Estábulo. Antes ficavam de fora, mas os serviços dos outros livros já entravam.

- **Livro Básico, categoria 2, Armadilhas, perigos e doenças (23/12)**: conferidas as 16 armadilhas, os 3 perigos complexos e as 8 doenças de `livro-basico`, e criados 18 itens que faltavam.
  - **Armadilhas mágicas (7 novas)**: Runa de Proteção (com o tipo de dano à escolha), Símbolo do Medo, do Sono, da Dor, do Atordoamento, da Insanidade e da Morte.
  - **Perigo Complexo: Avalanche** (novo), com os danos de cada zona e o +5 de Procurar Caminho.
  - **Pasta nova Perigos (10 itens)**: Ácido, Calor e Frio, Falta de Sono, Fogo, Fome e Sede, Fumaça, Lava, Queda (+1d6 por 1,5m), Sufocamento e Área de Tormenta. Areia Movediça já está em Ameaças de Arton.
  - **Ajustes**: Gás Venenoso rola a duração; Tempestade em Alto Mar rola a duração e a CD da rodada; Jornada pelos Ermos tem o botão das três falhas.

- **Livro Básico, categoria 1, Origens (23/12)**: conferidas as 35 origens de `livro-basico` com o Jogo do Ano; itens, perícias e poderes estão certos.
  - **Treinamento**: cada perícia da origem virou um efeito desligado. Arraste a origem para a ficha e ligue só as perícias que escolheu entre os dois benefícios. Os Ofícios livres continuam por conta do jogador.
  - **Fazendeiro**: a perícia é Ofício (fazendeiro).

- **Guia de Deuses Menores, poderes concedidos (23/12)**: revisados os 60 poderes de `guia-de-deuses-menores`, um para cada deus do livro. Não falta nenhum.
  - **Estava errado**: Jogada Decisiva (somava +1 por patamar em vez de +2 e cobrava PM em dobro), Investida Tempestade (PM em dobro), Ego e Inspiração Concedida (o bônus não entrava no teste), Selvageria Marcial (chave inexistente), Sono Reparador (opção não aparecia), Irmão da Coragem (+2 em Vontade ligado para todos; faltava a imunidade a medo), Igual ao Lar (+1 em perícias sempre ligado), Chamado da Colmeia (o teste é Reflexos, não Fortitude), Alcançar os Céus (os +3m por PM não somavam).
  - **Bônus com condição**: Arsenal do Oceano só aparece com tridente; Espadachim Divino, Ginete Altivo e Um Contra Um deixaram de vir marcados em todo ataque.
  - **Botões novos**: Bolha Hídrica, Casco de Tartaruga, Conjurar Cristal, Manutenção Sagrada, Etiqueta à Toda Hora, Natureza Gloriosa, Revoada de Texugos, Pé na Estrada (com as imunidades) e Bênção do Frio (Enredado).
  - **Opções novas**: Disparo Sublime (crítico), Medo Verdadeiro, Dom de Armadilheiro e Inimigo dos Deuses (+2 na CD), Salto Anurídeo, Liberdade das Montanhas (dois dados), Poder da Amizade e –1 PM limitado à magia certa nos poderes que ensinam magia.
  - **Proficiências e perícias**: Alimento da Alma, Armas e Espólios, Pólvora Sagrada, Canção Divina (Sabedoria em Atuação) e Véu de Toris (sem penalidade de armadura).

- **Deuses de Arton, categoria 9, Distinções (23/12)**: revisados os 197 itens de `distincoes` (pasta Deuses de Arton), das 23 distinções do livro.
  - **Item novo**: "Montaria: Birrotor Henshin" (pasta Herói Henshin, p. 101), ligado ao poder Montaria Especial.
  - **CD que não mudava**: Quem Ri Por Último, Êxtase da Dançarina, Traçar Perfil, Autoridade Divina, Evolução Espiritual e Ira Dracônica usavam uma chave sem efeito em personagem; viraram opções ao usar.
  - **Erros corrigidos**: Cano Serrado (dado de dano inválido), Mira Calibrável (somava no multiplicador em vez da margem de ameaça), Monstro Supremo (dava –20 no teste em vez de ignorar RD), Graça de Khalmyr, Clone Sombrio (d6), Aspecto de Kallyadranoch (RD com tipo "???", agora um efeito por tipo), Interno: Dentro (faltava o –2 PM), Órgão Elemental (um tipo por opção), página da Mordida.
  - **Rolagens**: testes de Atuação, Investigação, Religião, Enganação, Misticismo e outros nos poderes que pedem teste; dados de Erudito, Sorte Visitante, Constante M, Meiose Glópica, Barganha Planar e Saúde Comprada.
  - **Bônus que crescem com a distinção**: Cabriolas de Bobo, Transe Dançante, Defender o Sonho, Prata da Casa, Moldar Sombra e Traçar Perfil contam os poderes sozinhos.
  - **Botões e opções**: Arremedar, Imitação Irritante, Predação Monstruosa, Herói da Realidade, Julgamento Heroico, Constante M, Dor sem Morte, Golpe Paralisante, Presença do Bem, Poder Monetário e os símbolos do Akzath; notas de "editar o efeito à mão" retiradas.
  - **Texto**: links para as magias e poderes citados, pontos finais e espaços sobrando.

- **Deuses de Arton, categoria 8, Parceiros (23/12)**: revisados os 8 parceiros e incluídos os 10 que faltavam.
  - Itens novos (pasta Parceiros): Aspecto de Allihanna, de Khalmyr, de Marah e de Valkaria, Montaria: Aspecto de Lin-Wu, e os gênios Yazzu, Jairuan, Gizzehi, Allaraz e Kemooz (p. 265 a 304).
  - Um efeito completo por nível nas montarias, no Pilly e no Paladino Único; antes o Pégaso Mestre já vinha ligado e o Gamo cobrava 10 PM ao ser usado em qualquer nível.
  - Automação nova: Luminar (cura, dano e bônus), Dragonete (alcance), Devotos Fervorosos (dano) e Paladino Único. Inoculadora (categoria 7) agora rola a perda de vida do veneno.

- **Deuses de Arton, categoria 7, Itens litúrgicos (23/12)**: revisados os 61 itens das p. 55 a 59 e os itens dos Avatares.
  - Armas refeitas pela tabela do livro básico: dano, crítico, empunhadura, tipo de dano, propriedades e melhorias (ex.: Alfange Dourado 18, Cimitarra Solar uma mão, Machado Lamnoriano 1d12 x3 em duas mãos, Machado da Bravura 1d8, Maça Monstruosa 1d8, 1d12 e 4d6). Quatro delas foram da pasta Simples para Marciais.
  - Corrigido: Dente do Leviatã e Raio de Sol somavam um valor negativo no ataque; Tridente Aquoso e Espada Imaculada cobravam 2 PM em todo ataque; Machado da Bravura dava PM por nível; Cajado das Matas (Campeão) +2 em vez de +4; Armadura do Julgamento com Defesa 11, 13 e 15 e penalidade –6; Vestido Noturno somava em todas as perícias; Véu do Desejo não mudava a CD; Labareda com ameaça 14 (cimitarra ameaçadora e precisa).
  - Automação nova: bolas de fogo, veneno, plasma, PM temporários, comida do Caldeirão, dano do Cubo Armadilha e outras opções e botões.
  - Espada-Calibre (categoria 6): o disparo só aparece no ataque da própria arma.

- **Deuses de Arton, categoria 6, Equipamentos e alquímicos (23/12)**: revisados os 75 itens das p. 48 a 54.
  - Itens novos: Casamento, Cerimônia Religiosa e Sacramento (nova pasta Itens › Serviços, pág. 54).
  - Corrigido: preço de Bolinho de Jade (T$ 4), Frasco Purificador (T$ 100) e Trombeta do Cruzado (T$ 100, 1 espaço); Ouro de Dragão dava dano em vez de ataque; Sandálias dava +2 em vez de –2; Canônico não mudava a CD; os catalisadores e pratos com opção não a mostravam a quem usa; texto do Emblema Religioso.
  - Automação nova: efeitos, rolagens ou botões na maioria dos pratos, catalisadores, preparados e vestuários que não tinham nenhum.

- **Deuses de Arton, categoria 5, Magias (23/12)**: revisadas as 29 magias.
  - Corrigido: a página de 25 magias (61 a 65); Poder de Kallyadranoch não mudava a CD e o aprimoramento não cobrava PM; Fúria dos Antepassados não aumentava o dano; Instante Estoico não subia para RD 20; Infortúnio de Sszzaas não aumentava a penalidade; Escapatória de Hyninn somava +10 com o aprimoramento de cena; Toque de Megalokk anulava o próprio bônus em Intimidação; Execução de Thwor, Toque de Megalokk, Couraça de Allihanna, Escapatória e Frescor de Lena tinham opções que não chegavam a aparecer.
  - Automação nova: condições dos aprimoramentos, imunidade a medo de Euforia de Valkaria, dois dados em Sorriso da Fortuna, PM temporário de Magia Dadivosa, luz e cone em Siroco de Azgher, dano por círculo em Traição Mágica.

- **Deuses de Arton, categoria 4, Poderes concedidos e deuses menores (23/12)**: revisados os 63 poderes concedidos do livro, os 3 do Guia de Deuses Menores, as 16 dádivas e a Devoção Ampla.
  - Corrigido: Palavra de Poder não descontava o PM; Ferramentas da Guerra dava RD 2 o tempo todo; os bônus de dano de Armas da Selvageria, Imolação Sagrada e Ferramentas da Guerra não chegavam a ninguém; Exaltar Honra não reduzia Enganação; Adaga Noturna cobrava 1 PM por ataque em vez de por cena; Nimb rolava 2d6 em vez de 1d6 em cada coluna.
  - Automação nova: rolagens, botões e opções nos poderes que não tinham nenhum, entre eles Magia Caótica, O Dobro ou Nada, Barreira de Coral, Poder do Vínculo, Júbilo na Dor, Estouro da Trobada e quase todas as dádivas (as que crescem com o status divino têm um efeito por status).
  - Links para os parceiros e familiares citados.

- **Deuses de Arton, categoria 3, Opções de classe (23/12)**: revisadas as 20 Autoridades Eclesiásticas, os 36 fundamentalistas, a Linhagem Abençoada e a Mensagem de Paz.
  - Automação nova: as Autoridades não tinham nenhum efeito e ganharam bônus, opções, rolagens e botões conforme o deus; Mensagem de Paz ganhou o teste, as penalidades e os gastos de PM.
  - Item novo: Ícone da Fênix (Itens, Esotéricos), entregue pela Autoridade de Thyatis, pág. 23.
  - Os textos dos fundamentalistas estavam certos; só mudaram travessões em alguns.

- **Deuses de Arton, categoria 2, Frade (23/12)**: revisadas a classe, as 5 habilidades e os 26 poderes.
  - Corrigido: Ampliar Sacrário cobrava 2 PM (o livro não cobra); Versiculário somava 1 PM ao custo da magia em vez de descontar; Sacrário da Erudição estava como ação de movimento (é padrão); Mago Branco já vinha marcado em toda magia.
  - Automação nova: área, alcance e duração em todos os sacrários; cura, dano e perda de vida nos da Misericórdia, da Verdade e do Ocaso; botões ou opções no das Sombras e no do Compartilhamento, em Bênção Fortalecedora, Canto Monástico, Estudante Diligente, Teologia Aplicada e Solo Santificado.

- **Deuses de Arton, categoria 1, Raças (23/12)**: revisadas as 22 heranças de suraggel e o Chassi Dourado. Os textos estavam certos.
  - Automação nova: Drashantyr (+1 PM e as seis reduções), Al-Gazara (sorteio e atributo), Deathok, Pelágia, Pyra, Skerry e Werra (proficiência); Arbória e Chacina ganharam as formas em botões, com custo e dano.
  - Corrigido: o dano de luz do Chassi Dourado não funcionava; Solaris e Sombria davam o bônus o tempo todo e agora se ligam de dia ou à noite, com a versão de +2; a redução de custo de Arbória e Chacina só aparece em Forma Selvagem.
  - Serena até Werra agora citam a pág. 37.

- **Ameaças de Arton, categoria 10, Montarias (23/12)**: revisadas as 40 montarias e os 4 poderes de montaria. Com isso termina a revisão do Ameaças de Arton.
  - Nova: Montaria: Mamute (pág. 351), que faltava.
  - Cada nível (Iniciante, Veterano, Mestre) virou um efeito completo: basta ligar o do seu nível ao montar. Antes alguns somavam entre si (Cavalo Glacial dava redução de frio 15 em vez de 10) e outros exigiam ligar dois ou três.
  - Corrigido: Urso das Cavernas Mestre (RD 5, dava 3 sozinho), Warg (+2 em Furtividade, dava em Acrobacia; faltava o Ataque Furtivo), Tumarkhân (a carga não funcionava), Tuntram (+2 para atropelar não funcionava), Platan (o golpe de 2d6 é do Veterano), Corcel de Kally Mestre (faltavam os 18m em terra), Dai-Kabuto e Platan (erros de digitação).
  - Danos próprios da montaria (Baleote, Corcel do Deserto, Dragão Jovem, Dromedário, Platan) saem do próprio item; antes somavam no seu ataque. Dragão Jovem tem a escolha da energia; Galhada (Fêmea), as três curas.
  - Magias e poderes citados viraram links, e a redução de custo só aparece no poder certo.
  - Páginas corrigidas: Leão (218), Rinoceronte Lanoso (219), Urso Panda (223) e Hippossauro (298).
  - Dois Como Um e Resistência Montada ganharam automação.

- **Ameaças de Arton, categoria 9, Familiares e parceiros (23/12)**: revisados os 10 familiares e os 21 parceiros.
  - Novos: os familiares Tentacute (pág. 195) e Papagaio Zumbi (pág. 253), que faltavam.
  - Familiares: todos diziam pág. 88; agora cada um tem a página certa. Stagh trazia o nome "Pakk" no texto. Terrier dava redução contra qualquer dano (agora só impacto), Estirge dava 1 PV temporário fixo (agora no botão), Aquin’ne não dava a natação sozinho e a CD do Dragão Filhote não funcionava.
  - Parceiros: Ko-kabuto somava +3 na Defesa (Iniciante e Mestre ligados juntos); Gambá dava o bônus em Investigação em vez de Iniciativa; a CD da Cocatriz e as opções do Verilêmur não funcionavam; o dano do Cão de Kally sai como fogo e o veneno do Elemental, como perda de vida.
  - Bônus fixos (perícias, Defesa, RD, carga) já entram ligados no nível Iniciante; os de Veterano e Mestre ficam desligados, para ligar no lugar.
  - Homúnculo, Malafex, Bogum e Tentacute ganharam a automação que faltava; Kill’bone, também o dano dobrado contra trolls. Magias e poderes citados viraram links.

- **Ameaças de Arton, categoria 8, Perigos, perigos complexos e fenômenos rubros (23/12)**: revisados os 7 perigos, os 11 perigos complexos e os fenômenos rubros de Armadilhas e Perigos (págs. 358 a 367). Nenhum tinha automação.
  - Todos com teste ganharam a resistência com a CD no cartão, as rolagens de dano, duração e sorteio, e botões com as condições.
  - Dano metade de um tipo e metade de outro (Labaredas Infernais, Temperaturas Implacáveis, Tempestade Elétrica) sai numa rolagem só, com os dois tipos.
  - Área Desencantada: botão que aumenta em 1 PM o custo das habilidades.
  - Grama Carnívora: o texto dizia "ND 3. a 11"; agora "ND 3 a 11.".

- **Ameaças de Arton, categoria 7, Armadilhas (23/12)**: revisadas as 19 armadilhas de Armadilhas e Perigos › Armadilhas (págs. 178, 179, 358 e 359). Os textos estavam certos; faltava a automação, agora igual à das armadilhas do livro básico: resistência com a CD no cartão, rolagem de dano com o tipo certo e botões com as condições. Runa de Aceleração e Runa de Desintegração trazem o dano de quem falha e o de quem passa; Besunte Galinificador tem o bônus dos kobolds em botão.

- **Ameaças de Arton, categoria 6, Doenças e maldições (23/12)**: revisadas as 12 doenças (págs. 359 e 360) e as 5 maldições (págs. 361 e 362). Os textos estavam certos; faltava toda a automação.
  - **Doenças** (ameacas-de-arton › Doenças): resistência com a CD, botões com as condições de cada passo (como nas doenças do livro básico), botão de perda de atributo e rolagens de PV e PM perdidos. Alergia Elemental tem um botão de vulnerabilidade para cada tipo de dano.
  - **Maldições** (Armadilhas e Perigos › Maldições): botões para as penalidades de Fúria de Allihanna, Maldição do Bardo, Mortuária e Toque de Tibar; Conhecimento Proibido sorteia o atributo perdido no dia.

- **Ameaças de Arton, categoria 5, Itens mágicos, simbiontes e artefatos (23/12)**: revisados os 13 itens de ameacas-de-arton › Itens Mágicos e Artefatos (págs. 61, 402 e 403).
  - **Item novo:** Espada de Coral (pág. 400), em Itens › Armas › Marciais: cimitarra de lanajuste que deixa a vítima sangrando em um crítico, T$ 1.815.
  - **Erros corrigidos:** os 5 simbiontes tiravam 1 de Carisma sempre, mas só tira quem falha no teste do implante (agora vem desligado); Uyzrrak Da’ukthra não tinha o +2d8 contra não duyshidakk e seus encantos por elemento estavam sem efeito ou com valor errado; os bônus das três armas mágicas valiam para qualquer outra arma da ficha; o Amuleto do Abutre não dava os +50 PM; a penalidade da Armadura do Devorador é –3 (sob medida).
  - **Automação:** benefícios de costela de lich no Fragmento de Filactério e no Pilão Conspurcado; ataque de espada curta do Chifre de Unicórnio; matéria vermelha e selada na Armadura do Devorador; o Flagelo conta como escudo leve e lança Jato Corrosivo com ação de movimento; voo das Asas em botão; Rompedor da Realidade ignora RD e tem o anticriatura.

- **Ameaças de Arton, categoria 4, Alquímicos (23/12)**: revisados os 18 itens de ameacas-de-arton › Itens › Alquímicos (págs. 282, 396 e 397).
  - **Erros corrigidos:** preço do Veneno Batráquio (T$ 30) e da Isca Putrefata (T$ 60); Gelo Extremo e Raio Cristalizado não tinham efeito; o Elixir Quimérico cobrava 1 PM para beber; as perdas de PV dos venenos eram opções que nunca apareciam, agora são rolagens; "Bomba de Fumaça" com maiúscula.
  - **Automação:** ação, alcance, área, resistência e CD dos preparados arremessados; Éter Elemental com um tipo de dano por elemento; perda de PV dos venenos para quem falha e para quem passa; Soro Supremo com botões para Força, Destreza ou Constituição e o teste de Ofício; venenos com Tipo e Efeito separados, como no sistema.

- **Ameaças de Arton, categoria 3, Equipamentos (23/12)**: revisados os 39 itens de ameacas-de-arton › Itens que não são alquímicos (págs. 392 a 398 e 403): armas, armaduras, escudo, esotéricos, vestuário, equipamento de aventura, alimentação e o encanto Lancinante Revisado.
  - **Erros corrigidos:** crítico da Espada Vespa (18); tipo de dano do Neko-te (corte); Traque é arma de fogo e tem alcance curto; Pistola-Punhal é ágil; Algravia dava +2 em qualquer perícia, agora +1 só nas de Carisma; Tomo do Rancor somava dados do tipo da magia em vez de 2d8+2 do tipo escolhido; Armadura de Ossos e Veste de Teia agora somam o bônus na ficha; páginas da Omelete e do Sashimi.
  - **Armas:** Lança de Fogo e Pistola-Punhal têm opção de modo arma de fogo (dano, crítico, alcance, Pontaria e sem Força); Arpão corpo a corpo; ataque adicional da Shuriken; penalidade do Açoite Finntroll em botão; opções versáteis.
  - **Alimentação:** o bônus não vale mais só por ter a comida no inventário; agora sai em botão ao consumir. Omelete ganhou a versão com ovos de dragão; Banquete, a versão com Mestre Cuca; Gorlogg, a recuperação extra.
  - **Outros:** cargas da Caixa de Voz e da Gema de Força, aumento de alcance da Caixa de Voz, bônus do Dente de Wisphago, e em Lancinante Revisado a indicação da configuração do sistema que faz a conta.

- **Ameaças de Arton, categoria 2, Magias (23/12)**: revisadas as 8 magias do livro (págs. 404 e 405), em ameacas-de-arton › Magias.
  - **Erros corrigidos:** em Transformação em Dragão, os aprimoramentos de Defesa e de asas trocavam o dano por 4d6 e 6d6, agora dão +1 na Defesa e voo 18m; dois aprimoramentos dela e quatro de Conjurar Mortos-Vivos apareciam fora da magia; o aprimoramento de dano de Momento de Tormenta não tinha efeito e o de alquebrar trocava o dano; os aprimoramentos de Dardo Gélido agora podem ser usados mais de uma vez; resistência de Açoite Flamejante e alcance de Momento de Tormenta; páginas.
  - **Automação:** Transformação em Dragão rola o sopro e tem opção de elemento (muda o dano e dá redução 30); Momento de Tormenta rola os quatro fenômenos; em Conjurar Mortos-Vivos, cada tipo de morto-vivo traz o próprio dano, resistência e condição; Katana Celestial tem opção contra mortos-vivos (d12); Jato Corrosivo, contra construtos e a condição vulnerável; Invocar Fagulha Elemental, a redução 10 por elemento.

- **Ameaças de Arton, categoria 1, Raças e habilidades de raça (23/12)**: revisadas as 42 raças e suas habilidades no livro (págs. 31 a 354).
  - **Erros corrigidos:** Feroz (Orc) e Táticas de Matilha (Moreau lobo) somavam no ataque, agora somam no dano; Espreitador (Moreau coruja) dava +2 em Sobrevivência, agora em Vontade; Garras do Voracis somava os atributos da raça outra vez; Reservatório Alquímico tinha o efeito de Auxílio de Mira; Atributos do Kaijin tinha Carisma –1 (é –2); Sopro de Dragão aumentava 1d6 (é 1d12); Regeneração Vegetal curava PV temporários; Cria das Águas dava os bônus de dentro d'água o tempo todo.
  - **Raças:** Gnoll agora traz Faro e o Trog Anão, Mordida; Moreau da Raposa ganhou Inteligência +1; Mashin virou o que o livro diz, um chassi de golem (Força +1, Carisma –1, Chassi, Criatura Artificial e Propósito de Criação); Golem, Mashin, Kallyanach e Kobolds listam com link os chassis, fontes de energia, tamanhos, maravilhas, bênçãos e talentos para arrastar.
  - **Golem:** "Gelo" virou "Gelo Eterno", com Constituição +2; Carne, Gelo Eterno, Pedra e Sucata não perdem deslocamento por armadura ou carga; Carne é imune a dano de trevas; a armadura acoplada não ocupa o limite de itens vestidos.
  - **Armas naturais:** Garras (coruja e gato), Mordida Poderosa, Cauda e Pés Rapinantes (Pteros) somam Força no dano; Armamento Kallyanach ganhou o teste de ataque.
  - **Automação:** voo e pairar, natação igual ao deslocamento, sopros, gritos e rugidos com CD e botões, opções ao usar para bônus que só valem em certos casos, e efeitos com "???" para as escolhas (perícia, atributo ou tipo de dano). "Resistência a corte" do Velocis virou "redução de corte".

- **Heróis de Arton, categoria Bases e domínios (23/12)**: décima segunda e última categoria da revisão PDF por PDF deste livro. Os 153 itens de herois-de-arton › Bases e › Domínios foram lidos contra as págs. 244 a 251 e 314 a 322:
  - **Cômodos (41) e mobílias (25)** eram do tipo “tesouro”, que a ficha de Base do sistema não aceita. Agora são dos tipos “cômodo” e “mobília” e podem ser arrastados para ela. Os cômodos perderam o “(cômodo)” do nome, porque o T20 Toolkit os reconhece pelo nome do livro.
  - **Bônus**: 30 cômodos, 16 mobílias e 5 tipos de base ganharam os efeitos do livro. Sem o T20 Toolkit, o botão “Adicionar Efeitos aos Residentes” da ficha de Base passa os bônus aos personagens. Com o Toolkit, não use esse botão, porque ele já soma os mesmos bônus.
  - **Construções (80)**: o texto agora traz o custo em LO e a perícia do teste; 33 ganharam os bônus do regente. Arena Arcana estava com o texto cortado, e Ordem de Cavalaria e Posto de Pedágio tinham sobras da página.
  - **Saiu**: “Raio Arcano (construção)”, que não existe no livro (era o pedaço que faltava em Arena Arcana).

- **Heróis de Arton, categoria Parceiros e montarias (23/12)**: décima primeira categoria da revisão PDF por PDF. Os 23 itens de herois-de-arton › Parceiros e › Montarias foram lidos contra as págs. 89, 238, 240 e 241 do livro:
  - **Mercenários** (16): o texto agora diz o preço por cena e o benefício do parceiro, em vez de só o tipo e o nível. Bônus em perícia, dano e custo de magia viraram opções na janela de rolagem; Alquimista de Batalha e Herbalista rolam pelo cartão; Batedor e Guarda-Costas têm botão com o bônus até o fim da cena; os três que são capangas rolam o dano de cada um.
  - **Capangas** (6): rolagem do dano de cada capanga no cartão, com opção para o dano do nível mestre.
  - **Javali Doherita**: opção de investida do nível mestre (+2d6 de dano e ignora 10 de RD).
  - **Texto das regras de montaria**: “treinado em avalgar” virou “treinado em Cavalgar” nas 45 montarias de ameacas-de-arton, deuses-de-arton, guia-de-npcs e herois-de-arton que tinham o erro.

- **Heróis de Arton, categoria Itens mágicos (23/12)**: décima categoria da revisão PDF por PDF. Os 202 itens de herois-de-arton › Itens Mágicos foram lidos contra as págs. 254 a 277 do livro:
  - **Preços e páginas**: Armadura do Dragão Ancião custa T$ 100.000 (estava 10.000) e Cálice das marés T$ 15.000; a página de sete acessórios foi corrigida para 268.
  - **Pastas**: Ocarina da melodia distante foi para Acessórios Específicos › Menores; Escudo da Natureza Viva (agora do tipo escudo) para Armaduras & Escudos Específicos › Escudos; Arco do crepúsculo, Espada do Guardião, Florete do Vendaval, Machado do abismo e Machado do vulcão para Armas Específicas › Marciais.
  - **Armas**: Adaga da bruma com ameaça 19 e alcance curto; Machado do vulcão com 1d12, duas mãos e 2 espaços; tipos de dano corrigidos. Nas armas com custo em PM, o custo era cobrado em todo ataque; agora só quando a opção do poder é marcada.
  - **Armaduras e escudos**: Escudo do Trovão somava +5 na Defesa que não existe no livro; Escudo do Grifo com RD 10 contra ataques à distância; Armadura das Sombras Profundas com redução de luz 10; Couraça do Guardião Celeste com +1 em Carisma e os bônus de protetora.
  - **Acessórios e esotéricos**: Bracelete do Coração Vivaz somava os +10 PV duas vezes; Coroa da Majestade Distorcida com +1 em Carisma; a CD de Cajado das Marés e Varinha Milenar não mudava, agora é uma opção ao lançar a magia; opções “já conhece a magia” com –1 PM.
  - **Encantos e maldições**: 76 encantos e 31 maldições com texto revisto e bônus, opções ao atacar ou lançar magia, testes e botões de condição. Os que têm botão no cartão vêm com quantidade 100, porque o sistema gasta 1 a cada uso (vale também para as melhorias Farpada, Fósforo e Incendiária). Carente (armadura) ganhou o texto completo.
  - **Novos**: maldição Pueril/Idosa, que estava misturada em Pró-Criatura, e a pasta Artefatos com os oito do livro: Armadura de Crânio Negro, Escudo Impérvio, Kailash, Lorde Enxame, Monóculo da Verdade, Slash Calliber, Vingança de Khinlanas e Wakizashi da Morte. As versões de dragao-brasil e guia-de-npcs têm regras diferentes e continuam nos packs delas.

- **Heróis de Arton, categoria Equipamentos (23/12)**: nona categoria da revisão PDF por PDF. Os 252 itens de herois-de-arton › Itens foram lidos contra as págs. 216 a 243 e 305 a 309 do livro:
  - **Armas**: crítico de Chakram (x3), Marrão, Espada Larga e Bastão Lúdico (x2); tipo de dano de Bastão Lúdico, Chakram, Martelo Leve, Montante Cinético e Serrilheira; Besta de Repetição com a regra do livro (10 virotes e saraivada, sem a penalidade de –2); Canhão Portátil com proficiência em armas de fogo e –2 no ataque; Adaga Oposta e Agulha de Ahlen não são de arremesso; Boleadeira é exótica (foi para a pasta Exóticas); alongada em Lança de Falange; chance de quebra em Lança de Justa; “discreta” virou “ocultável”.
  - **Armaduras e vestuário**: Armadura de Pedra foi para a pasta Pesadas e não soma mais a Destreza na Defesa (o deslocamento cai pela metade); Rondel dava –2 na penalidade de armadura em vez de –2 no ataque; Casaca de Apetrechos não dava os 4 espaços; Armação para Mochila somava 8 espaços com a mochila em vez de 6; RD e PV dos quatro escudos.
  - **Preços e espaços** que estavam errados ou vazios: Armação para Mochila, Violino Soprano, Camisolão, Varinha Armamentista, Manjar de Sombras, Ornamento, Mochila Discreta e os seis serviços.
  - **Comidas e bebidas**: em vários itens o bônus valia só por carregar; agora vem num botão no cartão, ao consumir. As dez bebidas alcoólicas ganharam o teste de Fortitude e os botões de embriagado e bebum.
  - **Automação**: opções e botões nos instrumentos musicais, esotéricos, catalisadores, aparatos, melhorias, serviços, venenos e preparados; bônus contra um tipo de arma (Brigantina, Colete Fora da Lei, Armadura de Justa) para ligar quando valer; oito bônus que não funcionavam ou não apareciam (Baralho Marcado, Jaqueta de Couro, Luva de Falcoaria, Monóculo, Roupão Elegante, Flauta Sar-Allan, Ornamento e Cristal Reflexivo).
  - **Novos**: Potencializador (melhoria) em Itens › Melhorias e Mercenário em Itens › Serviços.
  - **Saiu**: Anel eclesiástico, que não está neste livro e repetia o de deuses-de-arton › Itens › Vestuário, onde o nome foi corrigido de “Eclesiático” para “Eclesiástico”. “Análgésico” virou “Analgésico”.
- **Heróis de Arton, categoria Magias (23/12)**: oitava categoria da revisão PDF por PDF. As 22 magias de herois-de-arton › Magias foram lidas contra as págs. 252 a 255 do livro; todas mudaram pelo menos na página, que era 252 em todas:
  - **Correção**: Distração Fugaz é arcana, não universal (foi para a pasta Arcanas); Piscar ganhou a frase que faltava sobre criaturas etéreas e o aprimoramento de alcance agora aparece; Aura de Morte aumentava também a perda de vida de quem lança; dois aprimoramentos de Toque do Horizonte apareciam em qualquer ataque; o bônus de +2 de Descobrir Fraqueza valia só em resistência; o aprimoramento de área de Poção Explosiva não mudava o alvo; a penalidade de –15 de Discrição não funcionava; tirada a nota sobre o alcance de Discrição, que virou opção.
  - **Automação**: tipo de energia em Armadura Elemental; ignorar RD em Descobrir Fraqueza; dano por círculo em Poção Explosiva; fortificação, imunidade a sangramento e cura em Coração Imortal; voo em Viagem Onírica; perda de vida em Máquina de Combate; atordoado em Distração Fugaz; teste de Misticismo no cartão de Descobrir Fraqueza e Desfazer Engenhoca.
- **Heróis de Arton, categoria Poderes Gerais (23/12)**: sétima categoria da revisão PDF por PDF. Os 232 itens de herois-de-arton › Poderes Gerais foram lidos contra as págs. 78 a 95 e 309 do livro; 202 mudaram e 2 entraram:
  - **Novos**: Veneno Aprimorado (Medusa) e Vigilância Élfica (Naidora), pág. 91, que o livro traz e o pacote não tinha.
  - **Efeito errado**: o passo de dano de Arma Natural Aprimorada, Golpe no Joelho, Fúria Natural e Marrada Poderosa somava +1 em vez de subir o dado; Cascos Poderosos e Na Mosca não somavam o dado extra; Saúde Coletiva não somava os +2 por dado; Escudo Heroico tirava –1 em vez de –5 por ricochete; Grandão tirava –5 de Furtividade em vez de –2 e o bônus de manobra não aparecia no ataque; Bolsões Insanos dava 1 espaço a mais; Repulsivo usava os poderes de quem recebia o efeito; Citadino valia também para Adestramento; Especialização em Magia não mudava a CD; ataques de Asas de Aço, Gavinhas e Ataque com o Cabo não somavam Força.
  - **Ligados sempre, agora "ligar quando valer"**: Catafractário (3 níveis de montaria), Coragem Aguerrida, Parede de Escudos, Amo.
  - **Efeito que faltava**: bônus racial de Criança da Luz e das Trevas; imunidade em Valentia Nata, Devoção Iluminada, Dupla Prontidão e Simetria Radial; proficiência e dano por Sabedoria em Tradição de Ayrelynn; "Nada me afeta" em Meditação Autoafirmativa; Duro Como Aço, Herança Erudita, Falatório Criativo, Lógica Gnômica, Quatro Braços, Magia Ofídica, Magia Suspensa, Barreira Mística, Bote Coletivo, Conforto Familiar, Canto da Sereia, Programação de Combate, Golpe dos Titãs, Duas Cabeças, Dupla Inteligência, tamanho em Crescimento Feérico, voo de Asas Extraplanares.
  - **Custo, ação e testes**: custo em PM na opção do ataque ou da magia (Arremesso Devastador, Ataque em Arco, Contra-Ataque, Quadridestria, Dupla Conjuração, Esoterismo e outros); Arma Natural Hábil não gasta mais PM; CD e alcance em Fragrância de Rosas, Fúria Aterrorizante, Olhar Petrificante, Constrição Atroz e Secreção Cicatrizante; testes de perícia no cartão em Firula Inspiradora, Impostor, Pose Assustadora, Sedução Lasciva, Ventriloquismo e Encantar Itens.
  - **Texto e organização**: páginas certas (quase todos os poderes de raça diziam pág. 84); subtipos corrigidos ("Geupo", Soco Foguete sem raça, Vitalidade das Fadas do Duende como Dahllan); tirada a nota de ajuste à mão de Golpe dos Titãs; pasta "Gallok" agora é "Galokk".
- **Ficou de fora (de propósito)** em Poderes Gerais: escolhas livres (Alma Livre, Tradição Perdida), usos por dia, ações extras, parceiros, a RD extra de Encastelado por outros poderes e efeitos que dependem do mestre ou do grupo.
- **Heróis de Arton, categoria Distinções (23/12)**: sexta categoria da revisão PDF por PDF. Os 278 itens de distincoes › Heróis de Arton (36 distinções) foram lidos contra as págs. 104 a 213 do livro; 223 mudaram:
  - **Contagem de poderes da distinção**: faltava a etiqueta que faz os bônus "para cada outro poder da distinção" crescerem em Bruxo da Tormenta, Dracomante Real e Gigante Furioso (todos os poderes) e em Evasão do Caçador, Flecha Explosiva, Todos Por Um, Conhecimento Obscuro e Não Há Ninguém Aqui.
  - **Efeito errado**: Olhos de Chumbo ficava mais fraco com mais poderes; Rápido ou Morto somava demais na Iniciativa e de menos no deslocamento; Conjuração Furtiva dava –5 em resistência a quem usa (agora é botão para o alvo); Exterminar Presa curava PM em vez de dar PM temporários; Saúde Perfeita dava PM de menos e não dava imunidade a veneno; Preparação Corporal somava +4 em vez de +2; Terremoto da Fúria rolava 2d12 em vez de 1d12; Rocha Furiosa atacava com Luta em vez de Pontaria; Procedimento Inicial tinha fórmula inválida; Atrás das Linhas Inimigas não dava imunidade; Fúria dos Gigantes somava 0 na Força; Ás na Manga trocava o teste por um texto; Irmão Campestre tinha rolagens de coice.
  - **Bônus na CD que não funcionavam** (chave que o sistema ignora em personagens): Armamento Esotérico, Bateria Potente, Bombardeiro, Cabeça nas Nuvens, Componente Especial, Desejo de Servir, Esplendor Vitorioso Inigualável, Punho Arcano e Arsenal do Caçador.
  - **Ligados sempre, agora "ligar quando valer" ou opção ao usar**: Cabeça nas Nuvens, melhorias de ornitóptero, Desprezo Profano, RD de Rainha Amazona, Estilo de Combate Arcano (os dois estilos valiam juntos), Conjurador Encouraçado, Mestre Dracônico, Golpe Concentrado (valia para qualquer arma), Carne Monstruosa e Sal Azul (viraram rolagem).
  - **Efeito que faltava**: Equipamento Real, Amalkhan, Servo e Senhor, imunidade a medo de Destemor Inflamado, Tradição da Cura, Carisma em Nobreza de Retórica Impecável, Ferramenta de Morte, Trazemos a Luz, Lógica Alcoólica (6 botões), Introdução à Magia para aliados, RD de Dracomancia, redução de Afinidade Dracônica, RD ignorada de Flecha Fantasma, Magia Antiaberrante e Majestade Elemental, proficiências de Arsenal Arcano e Conjurador Encouraçado, vulnerabilidade a fogo de Barril de Óleo, voo de Asas e Caminhar do Dragão, escalada de Patas de Aranha.
  - **Custo, ação e testes**: armadilhas de armadilheiro com 3 PM e ação completa; CD, dano e área maiores como opção nelas; testes de perícia no cartão em Fujão, Mão Leve, Predador Alfa, Jogo Perigoso, Inocência Convicta, Cofres Fundos, Acompanhamento Médico, Biochoque e outros; dados de auxílio de Carteador; PV e PM temporários já multiplicados pelo número de poderes; CD em Constituição nos Bafos do Mestre Bêbado.
  - **Texto e organização**: links para magias, poderes e itens citados; páginas certas em Capitão do Conclave Pirata (135), Mago da Ordem do Vazio (177), Mosqueteiro (198), Senador (210), Vigarista (213) e outros; subtipo igual ao nome da distinção em todos (havia "Caveleiro Feérico", "Aeronauto Goblin", "Caçador de Cabeça"); Barril de Óleo ganhou as regras comuns de armadilha; tiradas as notas de "ajuste à mão" que não valem mais. Nenhuma pasta mudou de nome.
- **Ficou de fora (de propósito)** em Distinções: escolhas livres (magias, armas, técnicas, objetivos), parceiros e níveis de parceiro, limites de PM, usos por dia, ações extras e efeitos sobre veículos. O tamanho em Fúria dos Gigantes, o dado desarmado de Esplendor Vitorioso e os dados extras de Flecha da Morte e Alçar aos Céus são escolhidos pelo jogador nos botões.
- **Heróis de Arton, categoria Origens, Idade e Complicações (23/12)**: quinta categoria da revisão PDF por PDF. Os 113 itens de herois-de-arton › Origens Mundanas, Complicações e Regras Opcionais › Idade foram lidos contra as págs. 46 a 53 e 282 a 291 do livro; 92 mudaram e 1 saiu:
  - **Saiu**: a complicação Citadino, que repetia Criado na Cidade (o nome do livro). Ficou um item só, com o nome Criado na Cidade.
  - **Efeito que faltava**: –1 PV por nível em Combalido; –1 PM por nível em Marcado pelo Passado; condição fraco sempre ligada em Fracote e lento em Vagaroso; +2 de Servo (o efeito estava vazio).
  - **Efeito errado**: os 10 espaços de Totem Gigante não contavam (agora o limite de carga cai 10); Divindade Exigente rolava 1d4 em vez de 1d6; +2 na Defesa de Cocheiro e Ladrão de Túmulos estava sempre ligado (virou "ligar quando valer"); Freira somava +1 por dado em vez de +1 dado; o +2 de Pescador não entrava no ataque.
  - **Sempre ligados**: treinamento em Ofício (alquimista, armeiro, artesão, cozinheiro) nas origens que o concedem; +2 em perícias de Carcereiro; +2 em resistências de Mensageiro.
  - **Origens**: linha com os itens iniciais nas 30, com links; página certa em cada uma. Opções ao atacar de Carpinteiro de Guilda e Suporte de Tropas, botões para o aliado em Construtor e Suporte de Tropas, "ligar quando valer" em Coureiro e Espião (escolher a perícia no efeito), testes e rolagens em Catador da Catástrofe, Cirurgião-Barbeiro, Freira e Goradista.
  - **Complicações**: botões das condições que cada uma impõe (abalado, alquebrado, atordoado, confuso, desprevenido, fatigado, fraco, frustrado, pasmo, surpreendido); dados e testes com o resultado explicado; opção de custo 3 PM em Limitado a (Criatura); opções de Definhamento, Tosse e Turrão; tamanhos em Tamanho Menor; aviso nas 8 comportamentais (†); página certa em cada uma.
  - **Texto**: Precavido não dizia que só vale "a partir da segunda rodada"; Fracote não dizia que vale mesmo com imunidade; Caolho, Totem Gigante, Falastrão, Amaldiçoado, Covarde e Esbanjador tinham erros de escrita; Limitado a <Criatura> virou Limitado a (Criatura).
- **Ficou de fora (de propósito)** em Origens, Idade e Complicações: Ofícios que o sistema não tem na lista (barbeiro, coureiro, escriba, pedreiro, pescador, serviçal: criar na ficha), trocas de uma perícia por outra (Padeiro, Servo), recuperação pior no descanso, níveis extras das faixas etárias, atitude dos NPCs, proibições (armaduras, itens superiores, alimentação).
- **Heróis de Arton, categoria Poderes de Classe (23/12)**: quarta categoria da revisão PDF por PDF. Os 289 itens de herois-de-arton › Poderes de Classe foram lidos contra as págs. 54 a 77 do livro; 143 mudaram:
  - **Cobravam ou somavam errado**: Arremesso de Investida e Linhagem Distinta vinham marcados em toda rolagem; Transliteração Impossível cobrava 2 PM e Canalizar Concentrado 1 PM sem o livro pedir; Saraivada Alquímica e Golpe de Gênio não cobravam os 2 PM; Brado: Assombroso agora custa 1 PM por dado; Retribuição não cobra ao marcar o alvo.
  - **Efeito errado**: Discurso de Batalha dava PV em vez de PM; Esquiva Técnica somava em Reflexos; Chute Circular dobrava os dados; Forma Esquelética dava imunidade a trevas em vez de veneno; Mestre Envenenador não tinha o +5 na CD; Missa: Mente Abençoada e Paixão: Hospitalidade ficavam ligadas em quem usa, não nos aliados.
  - **Não apareciam**: Fulgor Ardente, Sucesso Atrai Sucesso, Insuflar Investida e Missa: Imposição da Vontade.
  - **CD, execução e alcance**: saiu a CD de Vontade que estava em 20 poderes de bardo sem o livro pedir; CD certa em Brado: Assombroso, Brado Sísmico, Presença de Muralha, Enganar os Olhos, Investida Rasteira, Cobrir de Pólvora, Estampido e Transformação Repugnante; ação corrigida em poderes de nobre, bardo, caçador e outros; alcance curto em 21 poderes.
  - **Sobem sozinhos**: dano de Acorde Místico (pelo círculo), Executor, Sacrifício, Transformação Repugnante e os poderes que usam o Ataque Furtivo (Ataque Furtivo Letal, Conhecimento Anatômico, Bombardeiro Furtivo, Cavaleiro Bandido). Os poderes que contam o nível da classe servem também para a classe variante; com as duas classes, o Ataque Furtivo, Executor e Recuperação Gutural usam o maior nível.
  - **Opções ao usar**: contagem de combinações do lutador, Fúria Elemental por tipo de dano, Ampliar Brado, Lobo do Mar, Representante Divino, Bênção de Batalha, Palavras Ressonantes e Acorde Poderoso; Mestre das Posturas e Sentença Dobrada só aparecem nos poderes certos.
  - **Botões no cartão do chat**: Espada Encantada, Apresentação Impactante, Especialista em Invocações, Xadrez de Batalha, Resiliência Marcial, Rilhar os Dentes, Sequência Defensiva, Gingado Elusivo, Bloqueio Divino, Ordens Agressivas, Ordens Encorajadoras, Presença de Muralha e Enganar os Olhos.
  - **Testes no cartão**: Guardião Celestial, Protocolo Impecável, Paixões, Celebridade, Ressoar, Sonata e Líder Impiedoso.
  - **Ligar quando valer**: Triunfo do Amor e Lâminas Guardiãs. **Links** para as magias e os poderes citados.
- **Conserto de Magificação (23/12)** (Magimarcialista, herois-de-arton): a fórmula do bônus tinha um "+" dentro de parênteses, que o sistema separa ao rolar o dano; reescrita com o mesmo resultado.
- **Ficou de fora (de propósito)** em Poderes de Classe: os cerca de 25 efeitos de Golpe Pessoal (Novos Efeitos), que encheriam a janela de todo ataque; Cura Acelerada; camuflagem; +50% de dano de Saraivada Alquímica; ações extras; limite de parceiros; escolhas de poder e magia. Forma Aberrante ainda precisa dos 2 poderes da Tormenta vazios na ficha.
- **Heróis de Arton, categoria Treinador (23/12)**: terceira categoria da revisão PDF por PDF. Os 66 itens de herois-de-arton › Classes › Treinador foram lidos contra as págs. 16 a 21 do livro; 35 mudaram e 1 saiu:
  - **Saiu**: Comandos Distantes da pasta Truques. O livro só tem o poder de treinador (pasta Poderes), que continua.
  - **Texto e nome**: Tipo: Morto-Vivo tinha o texto do Construto; Mascote: Ossinho virou Mascote: Ossinhos; Mascote explica as regras e tem links para os 8 mascotes; Melhor Amigo tem links para a ficha e os 5 tipos.
  - **Números**: Espírito com Carisma 1 (dava 2); Anatomia Humanoide dá mesmo a proficiência com armaduras leves; Domador Lendário rola todos os dados em d12 (rolava 1d12) e cobra +2 PM só ao usar; Domador Cativante soma o Carisma; Treinamento Marcial sobe com o patamar (+2 a +5); a metade do nível na Defesa do amigo é arredondada para baixo (Treinamento Defensivo completa o nível inteiro); Amigo Divino cobra 2 PM; Bicho Preguiça cobra 1 PM e rola o ataque e o dano da garra; Sopro mostra a CD de Carisma.
  - **Testes de Adestramento no cartão**: Domar Criatura, Comando Defensivo e Veterinário de Campo (este já como cura).
  - **Botões no cartão do chat** (selecione o melhor amigo e clique): Carisma do treinador em Direcionar, em Direcionamento Marcial (dano) e na Defesa (item Melhor Amigo); aumento de tamanho da Sincronia Perfeita; forma incorpórea e energias positiva e negativa do Espírito (os dois bônus vão para o treinador).
  - **Opções ao usar**: Comandos Distantes (alcance médio), Reanimação Sombria (+3 PM por patamar), tipo de dano do Sopro, dano maior das armas naturais em Amigão.
  - **Ligar quando valer**: escalada e natação de Deslocamento Especial, proficiências de Treinamento Marcial com Anatomia Humanoide, +2 em Atletismo de Veloz.
- **Ficou de fora (de propósito)** em Treinador: Cura Acelerada de Amigo Divino, PM gastos para controlar a criatura rendida (dependem do ND), divisão do dano de Amigo Protetor, melhor resultado de Proteção Fraterna, limite de parceiros, ações extras. O Sopro deve ficar na ficha do treinador, porque usa os PM e o Carisma dele.
- **Heróis de Arton, categoria Classes Variantes (23/12)**: segunda categoria da revisão PDF por PDF. Os 129 itens de herois-de-arton › Classes Variantes foram lidos contra as págs. 22 a 45 do livro; 70 mudaram e 4 entraram:
  - **Itens novos**: Façanha Atlética (Atleta; a opção estava perdida dentro de Poderio Muscular). Casca Grossa (Atleta), Esquiva Sagaz (Duelista) e Instinto Selvagem (Machado de Pedra): as versões do sistema contam o nível da classe básica e davam +0 para quem só tem a classe variante; estas contam o nível da variante.
  - **Efeitos trocados**: Necropotência repetia os bônus de Necrologia (dobrava Cura, Fortitude e CD); Escola de Duelo: Tiro tinha o dano da Escola Clássica (agora dá a proficiência com armas de fogo); Grunhidos tinha os efeitos da Fúria.
  - **Números**: Resiliência Primal para em RD 15 (dava 18 no 20º nível); Tanga de Peles soma a Constituição (e deixou de somar o nível de lutador); Vaso do Espírito cobra 1 PM; Ladainha de Combate e Tiro de Supressão valem também para dano corpo a corpo; Vingador Santificado usa o Carisma do santo, não o do aliado; Necrologia e Magificação sobem com o nível; Suborno e Ostentação só aparecem em Enfeitiçar.
  - **PM que faltavam**: o atributo passou a somar no total de PM em Abençoado (Santo), Caminho do Arcanista: Necromante, Magias (Usurpador) e Charme (Ventanista).
  - **Opções ao usar**: Bombardeio Eficiente, Pedra Filosofal, Arremesso Atlético, Poder Monetário, Vínculo com a Terra (–2 no sítio), Eixo de Pedras e O Grande Golpe (magia sem gastar PM), Sequência Especial (+1 PM, limite +2), Fúria Rústica, Arte Sublime, Crescendo Vitorioso, Animar Cadáver (veterano e mestre), Toque Gélido do Ritual do Lich, Ladainha de Combate (+2 PM), Vingador Santificado (dobra a Ladainha), Rajada de Flechas, Usurpar (–5 com símbolo sagrado) e Roubo Divino.
  - **Botões no cartão do chat**: cargas da Cadência Magimarcial (um marcador por carga), RD 10 de Dança Defensiva e Arte Sublime, PV temporários de Magnata, PM temporários de Necropotência e bônus de Mártir.
  - **Ligar quando valer**: terrenos do Sítio Sagrado e de Temperado pelo Clima, Lich, Visconde, Rei Mercenário, Imperador, Jovem Pajem, Valete, +2 na Defesa de Escudeiro Aprendiz e a perda de PM de Disfarce Elaborado.
  - **Sempre ligados**: escalada e natação de Mais Alto e Mais Rápido, item vestido a mais de Ostentação, perícias e proficiência do Vassalo (Escudeiro Aprendiz, Guarda do Castelo, Vigilante de Estradas).
  - **Execução, alcance e texto**: Evasão (Seteiro) e Tiro de Supressão deixaram de pedir ação de movimento; Ladainha, Pira Santa, Santo Curandeiro, Falar com Mortos e Provocação Ousada com a ação certa; Abençoado (Santo) não oferece mais o "paladino do bem", que o livro proíbe; custo e CD das emulsões em Fabricar Emulsão; links para os poderes e magias citados.
- **Conserto da categoria Raças (23/12)**: o desconto de PM de Instrumentista Mágico e das 3 Afinidades Elementais (herois-de-arton) tinha ficado invisível ao lançar a magia; voltou a aparecer, só nas magias certas.
- **Ficou de fora (de propósito)** em Classes Variantes: Cura Acelerada (o sistema não tem o campo), imunidade a acertos críticos, dado da Briga que sobe sozinho em Arremesso Atlético (editar no efeito), habilidades de arma da Técnica Revolucionária, PM por item mágico de Novo Rico, PV gastos pelo Necromante, "+2 se já for treinado" do Vassalo, escolhas de poder e magia, orçamento e domínios.
- **Heróis de Arton, categoria Raças (23/12)**: primeira categoria da revisão PDF por PDF. Os 46 itens de herois-de-arton › Raças foram lidos contra as págs. 8 a 15 do livro; os números do texto estavam certos. 20 itens mudaram:
  - **Correções**: Pernas Caprinas não usava Destreza em Atletismo; Florescer Feérico cobrava 1 PM a mais (agora 1 PM cura 2d8 e cada +1 PM cura mais 2d8); Instrumentista Mágico oferecia o desconto em qualquer magia (agora só em Amedrontar, Enfeitiçar, Hipnotismo e Sono); Marrada podia cobrar o mesmo PM duas vezes (saiu a opção ao atacar com outra arma, fica o custo do próprio poder, como em Chifres do sistema); o efeito de Duende Grande se chamava "Duende Pequeno"; Duende abre a janela para distribuir os atributos e ganhou Natureza e Tamanho no texto, com links também em Presente; Meio-Elfo tinha ponto dobrado.
  - **Força dos Titãs** (Galokk): a opção ao atacar funciona sem editar nada (o dado que rola o máximo rola de novo). O limite de dados extras igual à Força continua sendo conferido pelo jogador. Saiu a nota que mandava editar o efeito.
  - **Efeitos novos** (Duende): Voo (flutuar com deslocamento base +3m sempre ligado, botão Voar com base +6m), natação em Afinidade Elemental (Água), desconto de 1 PM nas magias das três Afinidades, botões das formas em Metamorfose Animal, CD por Carisma e botão Mil Verrugas em Maldição, 1d6 de dano por rodada e +1 de dano por dado ("ligar quando valer") em Aversão a Ferro, 1d6 do sino e botões Alquebrado e Esmorecido em Aversão a Sinos, botões Fatigado e Exausto em Tabu.
  - **Infância entre os Pequenos** (Galokk): janela para escolher a perícia quando o poder é arrastado para a ficha; quando vem junto com a raça, trocar o ??? do efeito pela perícia.
  - **Item novo**: Sonhos Malucos (Raças › Habilidades de Raça › Duende, pág. 9), com os dados da criação aleatória e o efeito de +2 PM.
- **Ficou de fora (de propósito)** em Raças: escolhas de criação (Ambição Herdada, Dons, Natureza Animal), Visão Mística permanente, camuflagem leve, terreno difícil, conjurar pelos presentes Enfeitiçar e Invisibilidade, ação extra de Velocidade do Pensamento, armas naturais de Metamorfose Animal.
- **Efeitos dos itens das fichas de Guerra Artoniana (21/12)**: 17 itens usados pelas 9 fichas do mundo `guerra-artoniana` ganharam automação ou correção:
  - **Samurai** (dragao-brasil, DB #199): Grito de Kiai virou opção ao atacar (2 PM: rola 2d20 e fica com o melhor, mais o dado de dano que multiplica no crítico), com uma opção por patamar (+1d4 até +1d12); Arma Reverberante idem (+1 PM, +1 dado, do 5º nível em diante); custo e execução saíram dos dois poderes para o PM não ser cobrado duas vezes. Olhar Assustador sobe com o nível de samurai (+1/+2/+3; antes era sempre +1). Iaijutsu ganhou a opção da 1ª rodada (+1 em ataque e dano por 10 pontos na Iniciativa, escolhida na quantidade).
  - **Duelista e Bucaneiro** (herois-de-arton): Truques de Capa passou a custar 2 PM em ação livre, com botão "Impulso" no cartão (+9m, +5 em Acrobacia e Atletismo por 1 rodada) e opções de +5 ao rolar Reflexos/Vontade (Distração Oportuna) e perícias de Carisma (Efeito Dramático). Cortejo de Espadas não funcionava (efeito sem transferir e sem cartão): virou "ligar quando valer".
  - **Frade e Sol** (deuses-de-arton): Resplendor Divino e Teologia Aplicada com execução livre; Medalhão Afiado ganhou a opção +1 na margem de ameaça ao atacar.
  - **Lutador/Ogro** (ameacas-de-arton): ...Maior a Porrada virou opção ao atacar (1 PM, +1d8); antes era uma rolagem solta no poder.
  - **Treinador e melhor amigo** (herois-de-arton): Direcionar com execução livre e rolagem do bônus (Carisma); Veterinário de Campo em ação completa; Asas dá voo 12m pairando (1 PM por rodada, ação livre, para voar); Veloz ganhou o +3m que faltava; Condicionamento Especial tinha a chave de atributo quebrada ("???"): virou For +2/Des +1 desligado, para trocar os atributos.
  - **Complicações** (herois-de-arton): Paladar Infantil (−2 em perícias de Carisma) e Apetitoso (−5 na Defesa contra animais e monstros) como "ligar quando valer".
- **Ficou de fora (de propósito)** nas fichas: escolhas de criação (Esperteza Vulpina, Aspirante a Herói, Ambição Herdada, Alma Livre, Caminho da Mão Armada, Arma Ancestral, Arma Espiritual), regras de fabricação (Copista, Psicografia, Memorizar Liturgia), rolar de novo (Equilíbrio Interior, Teologia Aplicada: o "rolar de novo" atrapalharia o 2d20 do Grito de Kiai), reações que dividem dano ou testes com o melhor amigo (Proteção Fraterna, Amigo Protetor, Comando Defensivo), ações extras (Arma Veloz, Vigilância Élfica) e o +5 no dano de Apetitoso.
- **Guerra Artoniana completo (21/12)**: o livro foi relido inteiro contra o módulo. 24 itens novos em jornadas-heroicas › Guerra Artoniana (págs. impressas):
  - **Parceiros** (7): Rainha-Imperatriz Shivara (148), Lady Ayleth (77), Kadeen (81), Capitão Nargom Mandíbula (95), Alyssa (112), Dondala (150) e Knox Quíron (189). Tinham ficado de fora junto com os parceiros genéricos ("conta como parceiro X"), mas têm benefício próprio. Efeitos desligados por padrão, um por benefício.
  - **Montarias** (4, pasta nova `Montarias`): Trebuchet (107, cavalo mestre que morre no lugar do dono), Grifo dos Montes Nublados e Serpe do Bosque dos Centauros (200), Gárgula do Templo Hippionte (201).
  - **Itens Mágicos** (7): Braço das Uivantes e Doutrinadora (119, as armas do Coronel Wortric), Braço Metálico (184, de Ivan Zogarov), Ódio, Violência e Muralha (206, os equipamentos de Rark) e Lâmina de Sangue (337). A Sinergia Braçal (184) ficou dentro dos dois braços, como efeito e texto.
  - **Artefatos** (2): Carthalkan, a Espada Cristalina (152; indestrutível, o que a versão do Guia de NPCs não diz) e Artefato de Cross (Guerra Artoniana) (138; desbalanceado, o que a versão do Guia de NPCs não diz).
  - **Itens** (4): Medalha do Torneio dos Lordes (92, `Itens › Vestuário`), Frango Assado Mágico (80) e Rubromel (173) (pasta nova `Itens › Alimentação`), Espada da Galáxia (311, pasta nova `Itens › Armas`).
  - Linhas "fora" novas em `docs/listas/jornadas-heroicas.csv`: parceiros genéricos, itens iguais aos de Ameaças e do Guia de NPCs (Regra 3), Sinergia Braçal e equipamento que só existe na ficha do NPC.
  - Os 3 PM de Shivara e os 5 PM da Serpe (mestre) são de usos opcionais: entraram nas exceções de `tools/regras.json`.
- **Versões Jogo do Ano de itens que o sistema já tinha (18/12)**: estes itens tinham ficado de fora por "já existem no sistema", mas o sistema Tormenta20 1.5.015 tem outra versão (mais antiga ou mais curta). Pela Regra 3 (pelo menos 1 diferença) e pela Regra 1 (Jogo do Ano primeiro), entraram:
  - Liberdade Irrestrita (deuses-de-arton › Deuses Menores › Poderes Concedidos, subtipo Gwendolynn, a Deusa da Liberdade; Deuses de Arton pág. 231, mesmo texto do Guia de NPCs JdA pág. 17). O sistema tem a versão do Guia de NPCs 1ª ed. (rola de novo contra medo, paralisia e petrificação, +1 cumulativo); a JdA dá +2 contra agarrar e efeitos mentais, de medo, de metamorfose e de movimento, com +2 cumulativo. Efeito "opção ao usar": +2 em ataque/manobra e testes, que pode aumentar a cada nova tentativa.
  - Veleiro (herois-de-arton › Itens › Veículos, Heróis pág. 243): tripulação, tamanho Colossal, natação 12m, 220 PV, RD 5 e carga. O do sistema só tem a frase do Livro Básico.
  - Besta de Carga (Parceiro) (jornadas-heroicas › Fim dos Tempos › Parceiros, Fim dos Tempos Arco 2 pág. 273): igual à de Ameaças, mais o aumento do nível de ruído do grupo e o preço de contratação no Labirinto Liberto. Mesmos 3 efeitos de carga.
  - Armadilhas kobold Fosso Profundo, Rede e Tronco de Árvore (so-aventuras › Armadilhas e Perigos › Armadilhas, Só Aventuras pág. 63), com "(kobold)" no nome: CDs, dano e ND diferentes das do Livro Básico e de Ameaças.
  - Só a redação muda (regra igual): Maça de Guerra e Cajado de Batalha (guia-de-npcs › Itens › Armas, Guia de NPCs JdA pág. 63 e 17) e Preparação de Batalha (guia-de-npcs › Magias › Universais, pasta nova, pág. 17). Números e rolagens copiados do sistema.
  - Continuam fora (mesma regra e mesmos números): Montaria: Trobo (Ameaças pág. 221), Hippion (Guerra Artoniana), Coração de Dragão (Ameaças pág. 67 = DB #200). Bomba de Fumaça do Guia de NPCs já está como a versão de Ameaças pág. 396.
- **Custos em PM (18/12)**: os poderes foram conferidos contra o texto dos livros (`_TEXTO_T20`). 40 poderes mudaram em `system.ativacao`:
  - **Custo que faltava** (o sistema não cobrava): Manifestação Divina (deuses-de-arton › Deuses Menores › Dádivas, 1 PM, movimento), Honraria: Biblioteca (jornadas-heroicas, 1 PM), Ataque com Escudo (dragao-brasil, DB #180, 1 PM), Rolar como uma Pedra (2 PM), Pique-Esconde (3 PM) e Voo Veloz (1 PM) (dragao-brasil › Raças › Hyrule (DB #190)).
  - **Custo errado**: Impostor (herois-de-arton, 3 → 2 PM, Heróis pág. 80), Duelista Lendário (2 → 1 PM), Rainha Euphana (Parceiro) (guia-de-npcs, 1 → 2 PM).
  - **Custo que não existe no livro** (o sistema cobrava PM à toa; passou a 0): Mestre do Disparo, Tiro de Abate, Bravura Indômita, Bombardeio Sequencial, Citadino Abastado, Padeiro e Rei Mercenário (herois-de-arton); os 6 capangas (herois-de-arton › Parceiros › Capangas); Besta de Carga, Cavalo de Carga e Hiena (ameacas-de-arton); Alikunhá (atlas-de-arton); Brucutu, Go Blinn, Mestre Luriel e Molosso Deheoni (guia-de-npcs).
  - **Execução** igual à do texto: Espírito Animal e Dança Marcial (movimento), Sermão da Égide, Mais Lá do que Aqui e Maldição (Duende) (padrão), Firula Inspiradora, Pose Assustadora e Sombra dos Ermos (movimento), Metamorfose Animal (completa), Surto Reptiliano (livre).
  - Poderes em que o PM do texto não é o custo do poder (Presença Divina, Autoridade Eclesiástica de Marah e de Oceano, Bênção de Megalokk, Domínio de Terreno) entraram nas exceções de `tools/regras.json`.
- **Efeitos**: 12 poderes e magias que aplicam condição ganharam o botão da condição no cartão do chat: Mari Labareda (Parceira) (fraco e lento), O Sol Que Nos Aquece (vulnerável), Mensagem de Paz (pasmo), Matar ou Morrer (desprevenido), Necrofogo (sangrando), Explosão Óssea (fraco), Truque da Mão Lesta (desprevenido), Desfazer Engenhoca (fraco e vulnerável), Açoite Flamejante (em chamas), Conjuração Magibélica e Conhecimento Obscuro (fatigado), Gênio da Lâmpada (inconsciente).
- **Itens repetidos (Regra 3)**: o módulo foi comparado com ele mesmo e com o sistema Tormenta20 1.5.015. Nenhum item ficou sem pelo menos 1 diferença (nome, raça/classe, número, efeito ou texto), então nada saiu. O `npm run check` passou a dar **erro** quando dois itens do módulo são iguais em tudo (nome, tipo, texto, campos e efeitos).
- **Ferramentas**: o aviso "Custo em PM sem execução" só aparece quando o campo nem existe (execução vazia é o padrão do próprio sistema para PM pago junto com outra ação, como "quando ataca, pode gastar 1 PM"). Aviso novo: "Custo em PM, mas o texto não fala em PM" (exceções em `regras.json › excecoes.custoSemTexto`: sacrários do Frade e poses do Herói Henshin, cujo custo vem da regra geral).
- **Ficou de fora (de propósito)**: botão de condição em poderes passivos, em condições que dependem de crítico, de morte do familiar ou de outra habilidade (Super Choque, Ossos de Adamante, Acorde Poderoso), e no "envolto em chamas" do poder Em Chamas (não é a condição em chamas).

## 2.2.0: Revisão limpa, 690 itens novos e organização das pastas

- **Organização das pastas (13/12)**: a mesma coisa fica na mesma pasta em todos os packs. Nenhum item mudou de id, de texto ou de pack; os links `@UUID` continuam valendo. Nenhum pack mudou de nome.
  - guia-de-npcs: `Itens › Artefatos` virou `Artefatos`; `Itens › Específicos › ...` virou `Itens Mágicos › ...`; `Itens › Comuns` virou `Itens › Armas`.
  - uma-visita-a-vectora: a pasta `Itens › Equipamentos e Itens Mágicos` foi separada pelo que o livro diz de cada item: 8 em `Itens › Alquímicos`, 9 em `Itens › Equipamento de Aventura`, Pijama Hynne em `Itens › Vestuário` e Figurino Teatral (acessório mágico menor) em `Itens Mágicos › Acessórios Específicos`. Com isso o T20 Toolkit deixa de mostrar os 18 mundanos como mágicos na Loja.
  - so-aventuras: `Armadilhas` virou `Armadilhas e Perigos › Armadilhas`.
  - jornadas-heroicas: os itens soltos em `<aventura> › Itens` ganharam subpastas (Alimentação, Alquímicos, Vestuário, Tesouros); saiu a pasta vazia `Guerra Artoniana › Montarias`.
  - herois-de-arton: `Itens › Mobílias de Base` virou `Bases › Mobílias`; os 14 pratos e bebidas da pág. 236 foram para `Itens › Alimentação › Comidas e Bebidas`; os 6 itens de montaria para `Itens › Animais › Equipamento de Montaria`; Ocultável e Surpreendente para `Itens › Melhorias`.
  - ameacas-de-arton: Soro Supremo foi para `Itens › Alquímicos › Preparados`.
  - bestiario-de-arton: `Itens Mágicos › Acessórios` virou `Acessórios Específicos`.
  - deuses-de-arton: a pasta `Extras` saiu (Espada-Calibre em `Itens › Armas › Exóticas`; Incentivador da Economia e Guardei para Você em `Deuses Menores › Poderes Concedidos`; Devoção Ampla em `Poderes Concedidos`). Autoridades Divinas, Fundamentalistas, Feiticeiro Abençoado e Paladino de Marah saíram de `Classes` para `Opções de Classe`; Frade continua em `Classes`.
  - atlas-de-arton: `Itens Regionais › Receitas` virou `Itens Regionais › Alimentação`, com Treckod.
  - dragao-brasil: organizado por tipo, como os livros (25 → 16 pastas no topo). Raças em `Raças › <matéria> (DB #)`; classes variantes juntas em `Classes Variantes`; origens em `Origens`; poderes em `Poderes de Classe`, `Poderes Gerais` e `Poderes Concedidos`; `Condições` e `Magias` sem o número no nome; equipamentos em `Itens`; `Itens Mágicos › Acessórios` virou `Acessórios Específicos`; Ubani e Halak-Tûr divididos por tipo; as duas pastas de pré-Jogo do Ano viraram `Pré-Jogo do Ano (DB #145–#182)`. `Divinas Organizações (DB #228)` continua junta.
  - Nomes: 26 parceiros do Bestiário e do Vectora passaram de "(parceiro)" para "(Parceiro)"; "Desprezar os Pequenos (marca)" passou a "(Marca)".
  - Ferramentas: `npm run estrutura` gera `docs/estrutura.md`, com o que o T20 Toolkit usa de pack e pasta (conferido no código do Toolkit 0.16.0-beta.2).

- **Revisão limpa, candidatos automáticos (13/12)**: os 440 candidatos da aba 2b foram conferidos um a um contra a fonte. Cerca de 180 já estavam no módulo (com sufixo como "(cômodo)", "(ativo)" ou "(encanto)"). A maior parte do resto era cena de aventura, regra, ficha de criatura ou cabeçalho de tabela. Entraram 194 itens novos:
  - jornadas-heroicas: 66 atividades em Valkaria e 10 atividades em Vectora (Fim dos Tempos › Atividades em Valkaria e Atividades em Vectora, com o preço em tibares), 14 honrarias de Candeh'ssa (A Libertação de Valkaria › Honrarias de Candeh'ssa), Caminho da Mão Vazia (Kasumi), Oficina de Escrita, Bênção de Megalokk (alterações monstruosas) e Barão Lothar (Guerra Artoniana), Penellope, Goro Okazaki, Artemis e Galix (Coração de Rubi › Parceiros), Vyrda, Paollus, Costas com Costas e Carregador (Fim dos Tempos › Parceiros).
  - deuses-de-arton: 20 versões de Autoridade Eclesiástica, uma por deus maior (Classes › Autoridades Divinas), e 36 opções Fundamentalista (21 sacerdotes, 6 druidas e 9 paladinos), cada uma com a regra geral da pág. 11 e os dogmas do seu deus (Classes › Fundamentalistas).
  - dragao-brasil: raças de Hyrule da DB #190 (Goron, Korok, Rito e Zora, com 15 habilidades de raça), os artefatos Master Sword e A Triforce (Artefatos › Hyrule (DB #190)), Peste Ônix (DB #171), Baralho Etéreo (DB #180) e Defensor Rochoso Desperto (Parceiro) (DB #229).
  - revista-tormenta20: os 5 cavaleiros cerúleos da Revista #07 (Sir Kanne, Dame Lírio, Sir Mármore, Sir Vornak e Dame Michiko) e Presa de Coral (Revista #18), em Parceiros.
  - uma-visita-a-vectora: Treinar Criatura, Tratamento Monstruoso, Guia Urbano e Noite de Wyrt (Itens › Serviços) e Mapa da Cidade (Vectora).
  - distincoes: Solidariedade Pirata (Capitão do Conclave Pirata).
  - O que não entrou tem linha "fora" com o motivo em `docs/listas`: material de Ordem Paranormal, 3D&T, Ghanor e Tormenta RPG; versões antigas já trocadas pelo Heróis de Arton (Desvantagens da DB #156, capangas da DB #170, Auspícios da Lua da DB #204, Assobiadora da DB #192); Besta de Carga do Labirinto, que já está em Ameaças. A Indumentária de cada sacerdote, druida e paladino ficou fora (só descreve roupas).

- **Revisão limpa (13/12)**: o módulo foi conferido de novo, sem as regras antigas, contra `_TEXTO_T20` (prioridade: Jogo do Ano, extra do Jogo do Ano, T20 original, extra do T20 original). Entra tudo que não é criatura e faz sentido como item.
  - **38 cópias exatas de itens do sistema saíram** (mesmo texto, mesmo tipo, sem efeito a mais): habilidades de classes variantes do Heróis de Arton (Alquimista, Duelista, Magimarcialista, Machado de Pedra, Ventanista, Ermitão, Necromante, Vassalo, Seteiro, Atleta, Santo), do Frade (deuses-de-arton) e da Miragem (DB #199), e habilidades de raça de Ameaças de Arton (Faro, Mordida, Chifres, Sangue Frio, Preço da Não Vida, Natureza Esquelética). As raças agora ligam direto ao item do compêndio do Tormenta20, e cada classe ganhou no fim do texto um parágrafo "Habilidades iguais às do sistema" com os links.
  - **Versões antigas e fontes**: saíram Arrefecido e Congelado (DB #151; fica a versão da DB #219), Galhada (Parceiro) (DB #178; fica Montaria: Galhada de Ameaças) e Montaria: Dai-kabuto de jornadas-heroicas (fica a de Ameaças). Coração de Dragão e Quitina Razza passaram a citar Ameaças de Arton; os 9 poderes de Deuses Caídos (DB #203) citam A Libertação de Valkaria ou Guerra Artoniana, de onde vem o texto.
  - **10 nomes corrigidos**: Poder do Vínculo, Mordida de Víbora, Ofício do Mosteiro, Estudante Diligente, Ossos Dracônicos (Devoto), Vinho Élfico, Afinidade Elemental (Vegetação), Sentidos Rapinantes, Presentes de Sszzaas e Atributos - Moreau Búfalo.
  - **Novos itens (cerca de 490)**:
    - herois-de-arton: 76 encantos (Itens Mágicos › Encantos) e 31 maldições de item (Itens Mágicos › Maldições), habilidades de arma Ocultável e Surpreendente, mercenários (Parceiros › Mercenários), 6 serviços, tipos de base e cômodos (Bases), construções de domínio (Domínios › Construções), Rajada de Flechas (Seteiro) e O Grande Golpe (Ventanista).
    - deuses-de-arton: Herança de Drashantyr (Suraggel), Mensagem de Paz (Paladino de Marah), 16 dádivas de deuses menores, Paladino Único e Devotos Fervorosos.
    - ameacas-de-arton: 19 armadilhas (12 do capítulo de perigos e 7 kobolds), 7 perigos, 7 fenômenos rubros, 5 maldições e 10 perigos complexos (Armadilhas e Perigos), 12 doenças (Doenças), Lancinante Revisado (encanto opcional) e Soro Supremo.
    - distincoes: Andarilho do Horizonte (Jornadas Heroicas).
    - jornadas-heroicas: ativos de negócio (Fim dos Tempos › Negócios › Ativos), Pássaro de Fogo, pratos e bebidas (Libertação, Fim dos Tempos), presentes de Gatal, O Tibar de Prata, Furoshiki, Lágrimas do Carrasco, Armadura do Cavaleiro Morto, Vassoura do Contra, Essência de Mana Especial, Seiva Rubra e Sementes Carmesim.
    - revista-tormenta20: 11 preparados do Empório Purpúrea (Encartes), Bolo de Linhaça, Licor de Lágrimas e Treckodimm.
    - so-aventuras: Bálsamo da Drogadora, Virote Envenenado e 4 armadilhas vivas (Armadilhas).
    - uma-visita-a-vectora: 17 serviços e ofertas do Mercado Voador (Itens › Serviços).
    - dragao-brasil: Mahoujutsu (Lutador), Mahoujutsu Rápido e Superior, Terceira Mão e suas 4 variantes (DB #190), Sangue Humano (DB #212), Churrasco, Feijoada, Hambúrguer de Deheon e Sushi (DB #145), Matador de Gigantes e Ataque com Escudo (DB #180), Magistral e Obra-prima (DB #168).
  - O que ficou de fora nesta revisão tem linha "fora" com o motivo em `docs/listas` (distinções de Ghanor da DB #223, versões em teste do Místico, talentos de Tormenta RPG/3D&T, melhorias e materiais que o sistema já tem etc.).

- **Revisão com a nova fonte de textos (12/12)**: o módulo foi conferido contra os textos de Tormenta20 (Jogo do Ano primeiro, depois o conteúdo extra do Jogo do Ano, depois o T20 original).
  - **Moreau (Herança do Urso e do Leão)** (ameacas-de-arton › Raças e Raças › Habilidades de Raça › Moreau): a mordida causa 1d8, não 1d6, como em Ameaças de Arton (pág. 305). Texto e rolagem das 2 Mordidas corrigidos.
  - **Deuses Caídos (DB #203)** (dragao-brasil › Deuses Caídos (DB #203)): Desprezar Cura, Aura Bélica e Legião Tapistana agora seguem a versão de A Libertação de Valkaria e Guerra Artoniana. Desprezar Cura dá +2 em ataque e dano com armas e RD 2 (+1 por patamar acima de iniciante), num efeito ligado; Aura Bélica usa +5 contra código de não violência e a ação hostil contra a pior atitude; o soldado da Legião Tapistana tem For 3.
  - **Novos: 4 poderes concedidos de Glórienn** (jornadas-heroicas › A Libertação de Valkaria › Poderes Concedidos): Arquearia de Outrora, Beleza Protetora (1 PM, reação), Esgrima do Povo Ancestral e Vingança Élfica (+1d6 de dano no cartão do chat ao atacar).
  - **Novas: 3 melhorias** (herois-de-arton › Itens › Melhorias, Heróis de Arton pág. 239): Fósforo e Incendiária (munições) e Guarda (armas corpo a corpo).
  - **Versões antigas trocadas pela de maior prioridade** (36 itens removidos; cada um tem linha "fora" em `docs/listas` dizendo qual versão usar):
    - distincoes › Dragão Brasil: as pastas Caçador de Dragões (versão DB #201), Cavaleiro do Corvo (versão DB #202) e Gigante Furioso (versão DB #181) saíram; use as distinções do Heróis de Arton. Lobo Lunar (versão antiga, DB #196) saiu; a própria DB trocou pelo Andarilho do Ocaso (DB #232).
    - dragao-brasil: Fósforo e Incendiária (melhorias de munição em teste da DB #192), Lançador Alquímico (DB #166), Martelo dos Trovões (DB #188), Capivara e Deinonico (parceiros da DB #178). Use as versões do Heróis de Arton, Coração de Rubi, Deuses de Arton e Ameaças de Arton (Montaria: Capivara e Montaria: Deinonico).
    - revista-tormenta20: Guarda (melhoria, Revista #11); use a do Heróis de Arton.
    - Quem tinha um desses itens numa ficha continua com a cópia na ficha; só o compêndio muda.

- **Deslocamento, penalidade de armadura e condições (avaliação dos casos em dúvida, 10/12)**:
  - **Deslocamento que não funcionava** (124 itens, 61 deles parceiros e montarias, como Montaria: Capivara, Montaria: Serpe de Fogo, Botas de Alward e Nuvem de Al-Gazara): os efeitos usavam a chave `system.attributes.movement.<tipo>` sem `.base` ou `.bonus`, que o sistema 1.5.015 não lê. Agora "deslocamento Xm" muda o `.base` (montarias continuam substituindo o seu deslocamento; voo, natação, escalada e escavar usam "melhorar") e "+Xm" vai para o `.bonus`. Sucata (Golem) passou a reduzir o deslocamento para 6m, como Carne, Ferro, Gelo e Pedra.
  - **Parceiros e montarias com deslocamento sempre ligado** (Abelha-Grifo, Alce, Chacal, Corcel das Trevas, Grifo Celestial, Hipogrifo de Nimb, Montaria: Gamo, Montaria: Pégaso e Montaria: Pégaso de Khalmyr): o efeito agora vem desligado; ligue quando estiver montado. O mesmo para "+3m de Voo por PM" de Alcançar os Céus.
  - **Parceiros sem efeito** (dragao-brasil: Capivara, Urso da Neve, Bullete, Deinonico, Galhada e os 8 Chocobos; deuses-de-arton: Pilly): ganharam um efeito por patamar para ligar (deslocamento, natação, voo, escalada ou escavar). Chocobo Prateado também tem +2/+5 na Defesa e nas resistências; Cristal de Invocação: Garuda tem +1/+2/+3 na Defesa.
  - **Penalidade de armadura**: o sistema transforma em negativo qualquer valor somado à penalidade de armadura, então um efeito nunca consegue reduzi-la. Armadura Especial (Marca) aumentava a penalidade em vez de reduzir; agora dá +1 em Acrobacia, Furtividade e Ladinagem num efeito para ligar se o traje tiver penalidade. Reconhecimento e Infiltração (as duas versões) desliga a penalidade de armadura nessas 3 perícias. Conforto do Aço ganhou o mesmo efeito, para ligar quando não estiver usando escudo com penalidade. Chassi Gracioso dá +2 nessas 3 perícias, o que anula o –2 do Chassi do sistema.
  - **Botões de condição** no cartão do chat: 15 magias (como Dardo Gélido, Flecha de Luz, Toque Álgido e Conjurar Mortos-Vivos) e 106 poderes com uso ativo que aplicam condição no alvo (como Maldição, Danificar as Asas, Golpe Terremoto, Guias Elementais e as Combinações); 17 itens que aplicam condição em quem usa (Poção do Guerreiro Sortudo, Algravia, Olhos do corvo, Asas do Texugo, os 3 Frutos do Diabo, A Joia da Alma etc.). Selecione o token (o do alvo ou o seu) e clique na condição. O botão não rola o teste de resistência.

- **Auditoria de efeitos (10/12)**: texto do item × efeitos e × comportamento padrão do sistema, em todos os packs. 113 itens corrigidos:
  - **Itens que aplicam condição no alvo** (47 itens): ganharam os botões de condição no cartão do chat, como as doenças. Ao usar o item, selecione o token do alvo e clique na condição. Venenos e preparados (Óleo de Besouro, Esporos de Cogumelo, Veneno Batráquio, Isca Putrefata, Veneno Ósseo, Bomba de Tinta, Estalinho Gury, Extrato de Gelo Eterno, Extrato de Oxxdon, Frasco abissal, Visco Persistente, Ácido concentrado, Essência de Medo, Maldição Física e Mental Engarrafadas), equipamentos (Espelho Refletor, Estrepes, Algibeira mordedora, Corda da resignação, Bastão da grande harmonia, Cálices Encantados de Mulk, Canhão de Plasma), armas e artefatos (Raio de Sol, Picareta de Marmaduk, Vingança Rubra, Martelo da terra, Arco das sombras, Arco do crepúsculo, Machado do abismo, Machado do vulcão, Besta Estelar, Coração de Rubi, as 3 Armaduras do Julgamento), as 6 Runas dos Nove Reinos com condição e 6 Cristais de Invocação (Alexander, Diabolos, Garuda, Ramuh, Shiva, Titan).
  - **Armaduras e escudos**: Escudo de Couro, Armadura de Ossos e Armadura de Quitina (ameacas-de-arton) tinham a penalidade de armadura positiva (virava bônus nas perícias); agora –1, –2 e –3, como na tabela do livro. As 3 Armaduras do Julgamento (deuses-de-arton) são armaduras completas e estavam como leves (somavam Destreza e não reduziam o deslocamento); agora são pesadas. Armadura de Pedra: a redução do deslocamento à metade usava uma chave que o sistema não lê; agora funciona. Penalidade de armadura com sinal trocado nos efeitos de Ferro (Golem), Colete à Prova de Balas, Armadura de Justa (agora –2) e Armadura Especial (Marca) (agora reduz a penalidade em 1). Golem de Ferro e de Bronze: o deslocamento não é mais reduzido por armadura pesada nem por carga.
  - **Bônus que faltavam ou estavam errados**: Armadura do Dragão Ancião (redução de eletricidade, fogo e frio 10), Forma Esquelética (perfuração no lugar de impacto), Vapor (Golem, imune a fogo), Quase Anão, Cativo das Fadas e Recruta da Fênix (+1 PV por nível), Insurgente Tapistano (+3 PV no 1º nível e +1 por nível), Pescador Parrudo (+3 PV), Trapaceiro Ahleniense (+2, não +1), Resiliência Primal (RD 3 no 5º nível, +3 a cada 3 níveis) e Jaqueta de Couro (+1, não +2).
  - **Habilidades de uso que ficavam sempre ligadas** (44 itens): o bônus de poderes e magias que só valem depois de gastar PM ou ação (ou que afetam o alvo, não você) era somado na ficha o tempo todo. Agora o efeito aparece no cartão do chat ao usar, como no sistema; os de "até o fim da cena" duram a cena. As 15 magias com efeito (Transformação em Dragão, Couraça de Allihanna, Escapatória de Hyninn, Futuro Melhor, Infortúnio de Sszzaas, Instante Estoico, Paixão de Marah, Perturbação Sombria, Poder de Kallyadranoch, Posse de Arsenal, Proteção de Tauron, Toque de Megalokk, Voz da Razão, Percepção Rubra, Piscar); poderes como Armadura de Ossos, Pilar de Heredrimm, Barreira de Coral, Cancioneiro da Esperança, Exaltar Honra, Guardei para Você, as Dádivas da Fé, Pernas Aprimoradas, Asas Dracônicas, Forma de Lobo e de Morcego, Apoteose do Terceiro, Predadora, Golpe Concentrado, Destemor Inflamado, Entortar Escamas, Auréola Celeste, Fúria Primitiva, Ladainha de Combate, Vingador Santificado, Coro Sibilante, Diligente, Celebridade Artoniana, Julgamento Divino: Desafio e Virtude Paladinesca: Paciência; a análise da Tapeçaria da Guerra, o Florete do Vendaval e o +4 extra das Braçadeiras da força do colosso (antes davam +8 de Força sempre). A Marca de Feromônio (Perfume Intoxicante) e Selvageria Marcial ficam desligadas até valerem.

- **Doenças aplicam condições** (livro-basico › Doenças, 8 doenças): antes não tinham efeito nenhum. Agora, ao usar a doença, o cartão no chat mostra um botão por condição (Doente e as de cada estágio, como Frustrado / Esmorecido / Confuso na Febre do Riso); selecione o token da vítima e clique na condição do dia. Varíola e Moléstia Demoníaca têm também o botão da perda permanente (–1 Carisma / –1 Constituição). A perda de PV da Maldição Pegajosa e da Moléstia Demoníaca continua no texto.
- **Armadura de Quitina** (ameacas-de-arton › Itens › Armaduras e Escudos › Pesadas) não reduz mais o deslocamento, como diz o livro: ganhou um efeito com a etiqueta de deslocamento `ignora-armadura` (vale só com a armadura vestida).
- **Notas da FAQ da DB** (Supremo Tribunal Regreiro, DB #184–#212): 43 itens ganharam, no fim da descrição, uma nota curta com a resposta oficial sobre eles. dragao-brasil: Arma Ancestral, Arma Ancestral Adicional, Wakizashi, Cortar Magia e a classe Samurai (devoções); Miragem (devoções), Arsenal do Deserto (também o de Halak-Tûr) e Tempestade de Areia; Pacto Elemental (Místico); Dobrador; Lâmina-Bruxa; Nuvem Tempestuosa, Geiser Cáustico, Velocidade do Relâmpago, Toque Álgido, as 4 Cargas Elementais e Confluência Elemental (Cargas). ameacas-de-arton: Garra Feroz, Veste de Teia de Aranha, Adestrar Montaria, Empunhadura Poderosa (bugbear), Asas Dracônicas (kallyanach), Plurivalente, Mashin, Centauro, Dardo Gélido e os Atributos do minauro e dos 12 moreaus.
- **Errata da Wakizashi** (Supremo Tribunal Regreiro, DB #202): a Wakizashi (dragao-brasil › Classes › Samurai (DB #199)) agora é arma leve, não de uma mão; a descrição ganhou uma nota da errata. As súmulas do STR das DB #178–#212 foram conferidas: as outras respostas são esclarecimentos de regra ou erratas de itens que não estão no módulo (Livro Básico, criaturas).
- **Conferência automática mais completa** (`npm run check`, regras em `tools/regras.json`): agora também acusa `_id` repetido entre packs, links `@UUID` quebrados para o sistema Tormenta20 1.5.015 (lista de ids em `tools/dados/tormenta20-1.5.015.json`, gerada por `npm run ids-sistema`) e pack ou pasta que o T20 Toolkit usa e sumiu. Avisos, sem falhar: nome repetido entre packs, fonte fora do padrão (página única ou faixa, como `pág. 27–28`), tipo fora da pasta certa, subtipo vazio em poder concedido e distinção, PM no texto com custo 0, custo sem execução, links velhos e imagem que não existe. O `_stats` e o `origin` dos efeitos não contam como link.
- **Fluxo por PR** descrito em `docs/fluxo.md`: o repositório é a única fonte do `src/packs`.
- **Listas-mestras por livro** (`docs/listas/<pack>.csv`, `npm run listas`): cada item do pack com tipo, pasta, fonte e id, mais o que falta, o que está para decidir e o que ficou de fora com o motivo (das revisões de 03/12 e das decisões de 04/12). O `npm run check` confere a lista contra o pack.
- **Modelos de item** (`templates/`, `npm run novo`): cria o item com id único no módulo, nome de arquivo certo, tipo, ícone e fonte; cria as pastas que faltam com `--criar-pastas`. O check também avisa descrição vazia.
- **Trava do CHANGELOG nos PRs** (`npm run changelog`): mudança em `src/packs` sem entrada no CHANGELOG, ou linha de versão já lançada que some, faz o PR falhar.
- **Itens que estavam "para decidir"** (revisão de 09/12; 25 itens novos e 1 pasta nova por pack):
  - **Dragão Brasil #151**: 10 condições do playtest, no formato das Condições (DB #219), na pasta nova Pré-Jogo do Ano (DB #145–#163) › Condições (DB #151): Amordaçado, Aquecido, Arrefecido (DB #151), Bêbado, Congelado (DB #151), Contundido, Desnorteado, Encharcado, Sonolento e Sufocado. Os 4 perigos da mesma matéria (Avalanche, Pântano Peçonhento, Passagem nas Geleiras, Zona de Mana Caótica) foram para Armadilhas (DB #151).
  - **Dragão Brasil #181**: Pacto Elemental (DB #181), o poder de destino com as opções dos aliados elementais (Bolha, Surfar, Planar, Tunelar etc.), em Pré-Jogo do Ano (DB #166–#182) › Gênios (DB #181). No pack `distincoes`, pasta nova Dragão Brasil › Gigante Furioso (versão DB #181), com 7 poderes: Arremesso de Rochas (DB #181), Fome de Carnificina, Fúria Colossal, Fúria Indomável, Golpe Terremoto, Ímpeto Colérico e Mobilidade Titânica.
  - **Dragão Brasil #188** (bestiário Final Fantasy): Fragmento de Bomba, Espinho de Cactuar e Tentáculo de Malboro (material especial), em Equipamentos (DB #183–#192) › Materiais, Melhorias e Modificações; Gigantuar (Parceiro), invocado, na pasta nova Parceiros › Bestiário Final Fantasy (DB #188).
  - **Livro Básico**: a linha "Itens" das origens agora liga para os itens do sistema (Símbolo sagrado, Joia falsificada, Item Admirador, montarias etc.); clique para abrir e arraste para a ficha. Traje de plebeu liga para Andrajos de Aldeão. Amnésico e Seguidor ficam sem link (o item é escolhido com o mestre).
  - **Correção**: Direcionar (Comandante, DB #222) tinha custo de 1 PM com execução "passiva"; agora a execução é "especial", e o sistema cobra o PM.
- **Custo em PM preenchido em 102 poderes** (auditoria de 09/12) que diziam "gaste N PM" no texto mas tinham custo 0: ameacas-de-arton (5), bestiario-de-arton (6), deuses-de-arton (3), distincoes (35), dragao-brasil (38), herois-de-arton (11), revista-tormenta20 (3), uma-visita-a-vectora (1). Agora o sistema cobra o PM quando o poder é usado. A execução foi preenchida quando o texto diz qual é (reação, ação livre, ação de movimento); nos outros ficou "passiva".
- **Conferência de PM** (`npm run check`): o aviso "PM no texto, custo 0" não aparece mais quando o PM já é cobrado por um efeito "ao usar" com custo (122 poderes, como Flechada de Impacto e Paradoxo da Extinção) nem para as 7 exceções aprovadas em `tools/regras.json` › `excecoes.pmTexto` (Poder Monetário, Vender Indulgências, Insanidade Controlada, Comunhão Suprema, Improvisação Arcana e Oficina Esotérica: o texto fala de PM, mas não é custo do poder).
- **Efeitos que não funcionavam** (auditoria de 09/12, 27 itens): efeitos passivos que usavam chaves que o sistema só lê na janela de uso (`ataque`, `dano`, `cd`, `ignoraRD`, `passos`) e por isso não faziam nada na ficha. Bônus fixos de ataque e dano agora usam `system.modificadores.ataque.geral` e `system.modificadores.dano.geral` (Escama da Honra (DB #201), Omelete de Basilisco e Mandrágora, Sensibilidade ao Sol (elfo-sombrio, DB #224), Centelha Solar, Tabitha, Senshi, Golfinho Prateado (Inia), Caçador de Imortais, Licantropo Verdadeiro (Lobo Lunar), Olhos de Chumbo); Ira Dracônica usa ataque corpo a corpo; Aquecimento soma Constituição no ataque corpo a corpo (ligar quando valer; antes somava no dano). Viraram opção ao usar: Martelo dos Trovões (DB #188), Martelo dos Relâmpagos e Ruína da Civilização (+1 dado de dano), Excalibur e Mata-Dragões (ignora RD), Felina, Marcille Donato e Arsenal do Caçador (+CD). Removidas mudanças vazias ou impossíveis: Herói da Realidade e Arsenal Arcano (dano sem valor), Torta de Maçã (o sistema não tem resistência a veneno; fica no texto), Sincronia Perfeita (tamanho do parceiro; fica no texto).
- **Tipo corrigido**: Trombeta do Cruzado (ferramenta), Botas Inquietas, Colar de Presas, Tomo da técnica definitiva, Óculos da revelação e Ocarina da melodia distante (acessório) estavam como armadura leve e ocupavam o espaço de armadura. Armação para Mochila somava carga com modo "substituir" e apagava outros bônus; agora soma.
- **Textos conferidos com os livros em PDF** (auditoria de 09/12: 10 livros, Jornadas Heroicas, Revista Tormenta20 e Dragão Brasil #145–#233): 7 correções, o resto das diferenças é resumo de propósito.
  - herois-de-arton: Divindade Exigente (Complicações › De Classe › Clérigo) rola 1d6, não 1d4; Coragem Líquida (› Bucaneiro) ganhou "mesmo se for imune a isso"; Desmontador (Itens › Armas › Marciais) pode ser usado para agarrar.
  - bestiario-de-arton: Megalon (Magias › Universais) ganhou o aprimoramento de +4 PM que faltava (duas categorias de tamanho e Força +6, requer 4º círculo).
  - livro-basico: Pônei (Itens › Animais) avisa que pôneis de guerra dispensam o teste de Cavalgar.
  - ameacas-de-arton: Dardo (Itens › Armas › Simples) tinha a descrição cortada; Zarabatana diz qual munição usa.

### Efeitos
- Deslocamento corrigido em 124 itens; 33 efeitos novos de parceiros (ligar quando montado); 158 botões de condição em 15 magias, 106 poderes e 17 itens; penalidade de armadura em 5 poderes (ver acima).
- Condições (DB #151): Aquecido, Arrefecido (DB #151) e Encharcado (resistência 5 e vulnerabilidade), Bêbado (deslocamento à metade, –2 em Defesa, ataque e Reflexos), Contundido (–2 em testes e perícias de Força ou de Destreza, um efeito para cada) e Desnorteado (–2 em perícias), todos para ligar quando valer.
- Gigante Furioso (DB #181): Fúria Colossal (+4 Força) e Fúria Indomável (+2 em resistências), para ligar durante a fúria; custo e execução preenchidos em Fúria Colossal, Arremesso de Rochas e Golpe Terremoto, com rolagem de 2d6 na rocha.
- Pacto Elemental (DB #181): evocar custa ação de movimento e 2 PM.
- Gigantuar (Parceiro): ação completa e 10 PM, com rolagem de 14d10 de perfuração e Reflexos CD 30.
- Perigo: Avalanche com rolagem de 5d6 e Reflexos CD 18.
- Custo em PM e execução em 102 poderes (ver acima); por exemplo Guias Elementais (ação de movimento e 2 PM), Liderar pelo Exemplo e É Proibido Morrer (reação e 2 PM), Salto Trovejante (ação livre e 1 PM).

### Ficou de fora (de propósito)
- Deslocamento "igual ao seu deslocamento" (Carta Clow: Alada, Andar no Ar, Andar pelas Paredes, Empuxo, Escavadeira, Urodelo): o sistema não aceita fórmula no valor do deslocamento; fica no texto.
- Botões de condição em poderes passivos, gatilhos ("se seu familiar morrer"), complicações, só em acerto crítico e melhorias de munição ou arma (a condição é da arma pronta): ficam no texto.
- Amordaçado, Congelado (DB #151), Sonolento e Sufocado: só texto (condições em alvos e regras que o Foundry não acompanha).
- Campeão das Guildas (#215) e os direcionamentos do Comandante (#222): já estavam no texto de Dádiva das Guildas e de Direcionar. Frutas-poção (#187): já existia como Fitopoção (fruta-poção).
- Delícias na Arca (#189): regras de 3DeT Victory, não de Tormenta20.
- Criaturas do bestiário Final Fantasy (#188): só os tesouros com regra e o parceiro entraram.
- Itens de origem do Livro Básico: já estão no sistema 1.5.015; nenhum item novo.

## 2.1.0: Livro Básico, livros, aventuras e Dragão Brasil

- **Fontes recriadas**: `src/packs` foi extraído dos packs da 2.0.0 (3.321 itens e 522 pastas, um JSON por documento, mesmos ids), com `package.json` e `tools/` (`backup`, `extract`, `build`, `check`, `compare`, `zip`). Extrair e compilar de novo gera packs idênticos; o conteúdo não mudou.
- **Novo compêndio Livro Básico** (`livro-basico`, primeiro da pasta Biblioteca de Arton): 71 itens do Tormenta20 Jogo do Ano que o sistema Tormenta20 1.5 não tem. Adaga da Tormenta (Itens Mágicos › Armas Específicas › Simples); A Espada-Deus, A Joia da Alma, O Baralho do Caos, O Olho de Sszzaas e Os Rubis da Virtude (Artefatos); cavalo de guerra, pônei e pônei de guerra (Itens › Animais); as 35 origens como item, com os benefícios ligados aos poderes do sistema (Origens); 8 doenças (Doenças); 16 armadilhas e 3 perigos complexos (Armadilhas e Perigos). Os itens do sistema com nome da 1ª impressão não foram renomeados nem duplicados.
- **Livros oficiais, itens que faltavam** (118 itens novos, revisão livros × módulo de 03/12):
  - **Heróis de Arton**: poder de nobre Palavras Ressonantes; complicações Criado na Cidade, Emotivo e Paladar Infantil (Complicações › Gerais); Montaria: Javali Doherita (pasta nova Montarias); capangas Bando Duyshidakk, Esqueletos Animados, Pelotão de Infantaria, Tripulação, Turba de Camponeses e Unidade de Arqueiros (pasta nova Parceiros › Capangas); melhorias Balístico, Brasonado, Deslumbrante, Farpada, Injetora, Pressurizada, Prudente e Usado (pasta nova Itens › Melhorias); Culinária Avançada: 20 ingredientes (Itens › Alimentação › Ingredientes) e 27 pratos especiais com receita e CD (Itens › Alimentação › Pratos Especiais); Idades Variadas: 9 traços de faixa etária (Regras Opcionais › Idade › Faixas Etárias) e 19 complicações de idade (Regras Opcionais › Idade › Complicações de Idade).
  - **Distinções (Heróis de Arton)**: Ferramenta de Morte, Postura de Combate: Tomada Furtiva e Trazemos a Luz (Cavaleiro do Corvo); Irmão Campestre (Ginete de Namalkah).
  - **Deuses de Arton**: melhorias Canônico, Conduíte, Devotado, Diligente e Inscrito (pasta nova Itens › Melhorias).
  - **Ameaças de Arton**: Hiena (Parceiro), Cavalo de Carga (Parceiro), Montaria: Gorlogg e Montaria: Gorlogg Alfa.
  - **Bestiário de Arton**: magias Megalon (Magias › Universais) e Conjurar Noggs (Magias › Arcanas), Larva de Abelha Guerreira (Itens › Animais) e Penas de Fênix (Itens Mágicos › Acessórios).
  - **Guia de NPCs**: Montaria: Hippion (pasta nova Montarias); Mestre Luriel, Rainha Euphana, Go Blinn, Molosso Deheoni, Brucutu e Falcão como parceiros (pasta nova Parceiros).
- **Nomes corrigidos pelo livro** (mesmo id; o nome do arquivo em `src/packs` continua o antigo): Bode Expiatório, Valentia Nata (pág. 91), Casaca de Apetrechos, Máscara de Soldador (pág. 233); Armas da Destruição, Curar o Espírito (pág. 44), Trilha Desimpedida, Perceber Farsas, Espalhar a Corrupção, Tapeçaria da Guerra, Cilício Vivo - Aharadak, Panfleto de Aforismos, Bênção dos Mares, Coragem de Sangue, Linhagem Abençoada Superior; Agarra-me Se Puderes, Arborícola e Abraço de Urso (os links nas raças Moreau também).
- **Itens das aventuras**: 48 itens que faltavam das aventuras (revisão de 03/12). **Jornadas Heroicas**: Coração de Rubi › Itens › Alquímicos (Antídoto Universal, Elixir da Vida, Pomada Protetora, Tônico Revigorante), Itens › Equipamento de Aventura (Lançador Alquímico), Artefatos (Coração de Rubi), Parceiros (K, Lonien, Masaru Yuudai, Reynard); Guerra Artoniana › Itens › Vestuário (Casaco de Capitão Pirata), Artefatos (Madeixa de Hippion, Zakharin, Tabula Militaris), Montarias (Dai-kabuto); A Libertação de Valkaria › Artefatos (Lágrima de Valkaria, O Desbravador); Fim dos Tempos › Itens › Materiais Especiais (Metal Arco-Íris), Parceiros (Batatino). **Revista Tormenta20**: Itens › Vestuário (Casaco Braseiro), Itens › Materiais Especiais (Vidro Selentino, Tixonessica, Aço Sillariano), Itens Mágicos › Acessórios Específicos (Cetro do Poder Usurpado, Coroa das Serpes), Itens Mágicos › Armas Específicas (Lança do Guerreiro Dragão), Artefatos (Pentalépide de Kryzzaorin, Hexalépide Draco-Real), Parceiros (Durgalinn, Dame Lia, Dennis Stramm, Kobold Corajoso, Mari Labareda, Mari Lanceira, Sir Daran Jamak, Nicanor, Orendir, Safira, Zaldrin Grymnix, Vitrúvio, Tannara, Koivus, Saragi) e Montarias (Serpe de Fogo). **Só Aventuras**: Itens › Alimentação (Fígado de Lagarto-Trovão), Parceiros (Lislah) e a pasta nova Torre dos Pesadelos (Artefatos: Tomo do Pesadelo; Parceiros: Judara), porque a Torre dos Pesadelos não tem pack próprio.
- **Navios de Guerra Artoniana** (pág. 135): Prosciutto Del Mare, Caronte e Navio Que Nós Compramos Barato, em Jornadas Heroicas › Guerra Artoniana › Itens › Veículos (tesouro com preço, no formato dos veículos do Heróis de Arton; o Navio Barato tem –2 em Pilotagem para ligar ao pilotar).
- **Itens da Dragão Brasil**: 386 itens novos no pack `dragao-brasil` (revisão DB #143–#233 + Almanaque do Dobrador, 04/12), em 76 pastas novas. Artefatos (O Arsenal #188, Os Perpétuos #183, Frutos do Diabo #194, Aqui Há Dragões #201, Cartas Clow #215 com as 21 cartas da #215, Felina #209); Itens Mágicos (Runas dos Nove Reinos #188, Cristais de Invocação #192, Acessórios); Raças (DB #186–#187: anão de Svartalfheim, elfos de Alfheim, jotunns, Qunari, Vanir) e Raças Variantes (DB #224: Elfo-sombrio, Teju); Origens (DB #186); Classes › Dobrador (Almanaque DB), com 27 habilidades e poderes, Bloqueio de Chi e Modelo Avatar; Classes Variantes (DB #231) › Miragem (Caçador); Condições (DB #219, 21 condições); Armadilhas e Perigos (perigos complexos da #194 e da #207); Itens (DB #187–#221: comidas da #199, Tesouros Curiosos #218, Arsenal do Predador #221); Poderes Gerais (DB #199), Poderes de Classe e Totem Espiritual: Dragão; Parceiros (Dragões de Westeros #207, chocobos #192, Dungeon Meshi #199, Cães das Colinas #229, parceiros das Breves Jornadas a partir da #183, entre outros). Conteúdo anterior ao Jogo do Ano: o das DB #145, #151 e #163 ficou na pasta nova **Pré-Jogo do Ano (DB #145–#163)** (Culinária #145, Anão Tolo #151, Armadilhas #151, Esotéricos #163); o das DB #168–#182 ficou dentro da pasta Pré-Jogo do Ano (DB #166–#182), uma subpasta por matéria: Berserk e Traumas (#168), Costumes (#173), Távola Redonda (#176, com Merlin), Elden Ring (#177), Investigação (#178, com o perigo Interrogar Suspeito), Montaria (#178, com as 5 montarias), Perigos Complexos (#169), Aliados (#179: Arauto e Sábio), Chefe de Fase (#179: Cavaleiro da Lua), Breves Jornadas (#178–#179), Legado do Ódio (#179) › Artefatos (Dente do Oceano), Gênios (#181, com Disparo Gélido) e Magia Elemental (#182, com as outras 10 magias).
- **Distinções em versão antiga**: no pack `distincoes`, pasta Dragão Brasil, ganharam pastas próprias Lobo Lunar (versão antiga, DB #196), Caçador de Dragões (versão DB #201) e Cavaleiro do Corvo (versão DB #202), com 22 poderes. Os nomes repetidos levam o sufixo da versão, como "(Lobo Lunar)", "(DB #201)" e "(DB #202)", para não confundir com as versões novas.
- **Sem itens repetidos entre packs**: saíram as cópias de Montaria: Corcel de Comando (Revista Tormenta20 #05), Stagh (Familiar) e Montaria: Hippion (Jornadas Heroicas), Gema de Força (DB #203) e Mestre Luriel (DB #209). Valem as versões do Ameaças de Arton (Corcel, Stagh, Gema) e do Guia de NPCs (Hippion, Mestre Luriel). Ficaram como versão antiga, com sufixo: Lançador Alquímico (DB #166) e Martelo dos Trovões (DB #188).
- **Correções**: Evasão Aprimorada (Ventanista) e Esquiva Sobrenatural não apontam mais para o compêndio de condições, que não existe no sistema 1.5; Magias (Magimarcialista) tem a fonte certa (Heróis de Arton, pág. 34); Bolsa de Ingredientes, Verdura Gysahl e Lançador Alquímico (DB #166) viraram ferramenta, e Santo Graal e Pelego do Descanso viraram acessório (antes tinham tipo vazio); os parceiros e a montaria do Guia de NPCs usam a fonte "Guia de NPCs (pág. N)", como o resto do pack.

### Efeitos
- Adaga da Tormenta: Formidável (+2 ataque e dano) e Tumular (+1d8 de trevas na rolagem; opção de +1d8 por 2 PM ao atacar).
- A Espada-Deus: Atroz, Pungente, Precisa, Ameaçadora e Magnífica como opções ao atacar (ligadas).
- A Joia da Alma (+3 Inteligência) e O Baralho do Caos (+10 Jogatina): para ligar quando valer.
- Os Rubis da Virtude: RD 2 e +1 em Fortitude, Reflexos e Vontade (passivo, por rubi).
- Livros (03/12): pratos especiais como opção ao usar (perícia, ataque, dano, dano de magia, –1 PM) ou PV/PM temporários; Javali do Bosque Enevoado, Salada de Salistick e Torta de Maçã para ligar quando valer.
- Livros (03/12): faixas etárias com os modificadores de atributo (Protegido dos Deuses, Ímpeto Juvenil, Ai Minhas Costas, O Inverno da Vida); complicações de idade com penalidade fixa (Abatido, Catarata, Dedos Trêmulos, Definhamento, "Devagar, Jovem!", Juntas Duras, Melancólico, "No Meu Tempo...", Rabugento) e Criado na Cidade (–5 Sobrevivência), sempre ligadas.
- Livros (03/12): parceiros e montarias com efeitos para ligar por nível (deslocamento, perícias, Defesa, carga) e dano extra como opção ao atacar; Tripulação (+1/+2/+5 Pilotagem); Tomada Furtiva (+2 ataque e dano à distância, para ligar); Irmão Campestre (+2/+4/+6 por 1/2/3 PM ao usar perícia); melhorias Pressurizada e Balístico (opção ao atacar), Conduíte, Diligente e Devotado (–1 PM), Canônico (+1 CD) e Inscrito (+1 resistência), para ligar.
- Aventuras: bônus fixos passivos nos itens vestidos (Casaco de Capitão Pirata, Madeixa de Hippion, Tabula Militaris, Casaco Braseiro com redução de frio 1, Defesa da Pentalépide e da Hexalépide); opções ao usar para CD de magia (Pentalépide, Hexalépide, Lança do Guerreiro Dragão), dano extra (Anticriatura, formas do Desbravador, Masaru, Mari Lanceira, Tannara) e redução de PM (Batatino, Koivus, Saragi, Dennis Stramm); Pomada Protetora dá RD 5 na cena ao usar; Elixir da Vida rola 4d6 de cura; Coração de Rubi, Zakharin e O Desbravador com melhorias e encantos embutidos; parceiros e montarias com efeitos para ligar quando o parceiro estiver com você.
- Dragão Brasil: 170 itens com efeitos. Bônus fixos passivos em raças, itens vestidos e acessórios; opções ao usar (dano extra, cura, RD, bônus em teste) em artefatos, runas, cristais de invocação e parceiros; parceiros com efeito ao atacar; esotéricos e catalisadores com efeito ao lançar magia; condições da #219 para ligar quando valer.

### Ficou de fora (de propósito)
- Livro Básico: opções de Forma Selvagem e animais do Totem Espiritual (o sistema já traz todas, com efeitos, nos poderes Forma Selvagem, Forma Selvagem Aprimorada/Superior e Totem Espiritual); doenças, armadilhas e perigos sem efeito (dependem de alvos e condições); preço da Adaga da Tormenta e dos artefatos (o livro não dá).
- `scripts/lib` e `scripts/historico` (os scripts Python das versões antigas não estavam na pasta do projeto).
- Livros (03/12), já existem no sistema Tormenta20 1.5.015 e não foram duplicados: Veleiro, Cajado de Batalha, Maça de Guerra, Preparação de Batalha, Liberdade Irrestrita, Montaria: Trobo e as melhorias Penetrante e Potencializador. Gorad Quente, Prato do Aventureiro e Sopa de Peixe estão no sistema (Livro Básico), mas entraram nos Pratos Especiais por trazerem a receita da Culinária Avançada.
- Livros (03/12), sem efeito: capangas (dano automático não passa pela ficha), Banquete dos Heróis (atributo à escolha), Prato do Aventureiro e Sopa de Peixe (recuperação), complicações que dependem de rolagens ou condições (Desatento, Gota, Memórias Tristes, Pulmão Ruim, Recurvado, Sono Ruim, Teimoso, Tosse, Turrão, Velha Ferida, Emotivo, Paladar Infantil), Ferramenta de Morte e Trazemos a Luz (valor depende do PM gasto ou do teste).
- Aventuras: Pulmão da Montanha (Coração de Rubi, sem regra própria); A Voz das Marés (nada faltando); parceiros que só "contam como parceiro X" sem benefício próprio (ex.: Klunc, Erneshia, Chèvre, Timm, Senhor Porrada; Ignis e Rexthor entraram pela DB #229); aba "Para decidir" da revisão, por decisão de 04/12: negócios, domínios e cômodos da Torre dos Libertadores (o T20 Toolkit já tem as ferramentas Negócios, Domínios e Bases, com efeitos), montarias de aluguel (só "contam como montaria veterana") e regras de campanha; parceiros das Breves Jornadas (entraram no pack Dragão Brasil). Ficaram só no texto: Coração da Tormenta da lança Coração de Rubi, resistência a dragões, efeitos que dependem de alvo (criaturas divinas, lefeu) e escolhas do jogador.
- Dragão Brasil: Guardiões Cinzentos (#187, sem regra de T20); Grama Carnívora (#207, só legenda de ilustração); as Cartas Clow da #216 (não estavam na revisão); defensor rochoso desperto (#229, é o guardião veterano genérico); opções da Bênção das Fadas (já estão no texto do item); condição Em Chamas (#219, o sistema já tem). Encantos de arma que dependem do alvo ficaram só no texto. Grupos "para decidir" fora dos quatro aprovados (organizações, reputação, cômodos etc.) não entraram.

## 2.0.0: nome próprio e estrutura de projeto

- **Nome novo**: o módulo passa a se chamar **Biblioteca de Arton**, com id `biblioteca-de-arton`, para se diferenciar do Suplementos de Arton original. A pasta de compêndios também se chama Biblioteca de Arton.
- **Mesmo conteúdo da 1.9.3-c31**, com os mesmos ids de item. Todos os links entre itens foram atualizados para o id novo.
- O pack do Guia de NPCs passou de `guia-de-npcs-and-dbs` para `guia-de-npcs`.
- **Estrutura de projeto**: fontes em `src/packs` (um JSON por documento), compilação com `npm run build`, scripts de manutenção em `scripts/lib`, histórico de scripts em `scripts/historico`, documentação em `docs/estrutura.md`, créditos em `CREDITOS.md`.
- **Para quem já usava**: ative Biblioteca de Arton e desative "Suplementos de Arton (Corrigido)". Itens já arrastados para fichas continuam funcionando; só o link "veio do compêndio" aponta para o módulo antigo.

## Histórico como Suplementos de Arton (Corrigido), id `suplementos-de-arton-corrigido`

Desde a 1.9.3-c2 o módulo tinha id próprio (`suplementos-de-arton-corrigido`); na c1 ainda era `suplementos-de-arton`.

### 1.9.3-c31: magias, armas e armaduras por tipo; DB sem repetir o oficial

- **Magias** separadas em Arcanas, Divinas e Universais em todas as pastas de magias (Heróis, Ameaças, Deuses e Magias da DB #219).
- **Armas** por proficiência (Simples, Marciais, Exóticas, de Fogo) também nas armas específicas mágicas do Heróis e da DB, nas armas litúrgicas do Deuses e nas armas da DB #183–#192 (a pasta "Armas Exóticas e de Pólvora" virou "Armas", porque tinha armas simples e marciais). A Boleadeira é arma simples e saiu de Exóticas.
- **Armaduras e escudos** em Leves, Pesadas e Escudos (itens comuns do Heróis e do Ameaças e armaduras específicas do Heróis).
- **Itens mágicos soltos** em Armas Específicas, Armaduras & Escudos Específicos e Acessórios Específicos (Ameaças e Guia de NPCs). Na Revista Tormenta20, Itens › Armas, Melhorias e Materiais Especiais.
- **Classes da DB**: a pasta "Classes (DB #199)" virou "Classes", com uma pasta por classe: Miragem (DB #199), Místico (DB #233, versão final) e Samurai (DB #199), cada uma com a classe e os poderes e habilidades.
- **Saiu da DB o que já é oficial**: os licantropos da DB #232 (o Bestiário de Arton traz a versão oficial), a Armadura do Devorador da DB #177 (está no Ameaças de Arton) e a magia Controlar Ar da DB #199 (o sistema já tem a versão da errata oficial). Links para esses itens apontam para a versão oficial.

### 1.9.3-c30: cada coisa no seu livro, categoria e tipo

Organização geral para facilitar buscas e o reconhecimento pelo t20-toolkits. Os itens movidos mantêm o mesmo id; só muda o pack (os links entre itens foram atualizados).

- **Um pack para cada livro**: o material que estava em Dragão Brasil › Livros de Aventura e Dragão Brasil › Revista Tormenta20 agora fica nos packs **Jornadas Heroicas** (pastas A Libertação de Valkaria, Coração de Rubi, Guerra Artoniana e Fim dos Tempos), **Uma Visita a Vectora**, **Só Aventuras** e **Revista Tormenta20**. O pack Dragão Brasil ficou só com material da revista Dragão Brasil.
- **Livro certo**: as 21 Heranças de Suraggel são do Deuses de Arton (p. 36–37) e foram do pack Heróis para Deuses › Raças › Habilidades de Raça › Variantes de Suraggel. 21 itens religiosos do Deuses (p. 48–52) diziam "Ameaças de Arton" na fonte. O chassi Dourado do golem estava repetido no Ameaças; fica só o Chassi Dourado do Deuses (com os atributos), em Deuses › Raças › Habilidades de Raça › Golem. A Ferramenta Agrícola aponta para o Atlas (p. 470). Nas distinções, o Cavaleiro da Redenção (versão Fim dos Tempos) foi para a pasta Jornadas Heroicas.
- **Tipos**: comidas e bebidas do Heróis, Sashimi de Kraken e Treckod passam a "Comida"; Peçonha Irritante, Fitilho Consagrado e Frasco de Luz passam a alquímico; Assombrado, Cria de Nimb, Maneta, Divindade Exigente e Falastrão passam a complicação (subtipo vazio ou o nome da classe, como as outras); os poderes do Dracomante Real passam a poder de distinção; Golpe Semântico e Andarilho Carregado passam a poder concedido; Exército de um Grupo Só a poder geral; o chassi Ferro a habilidade racial do golem; os Arreios Namalkahnianos deixam de ser armadura leve (acessório). "Molde Pré-Fabricado." perdeu o ponto no nome.
- **Pastas no mesmo padrão**: no Bestiário, as raças ficam em Raças e suas habilidades em Raças › Habilidades de Raça › <raça> (como no Heróis e no Ameaças); itens em Itens › Alimentação, Alquímicos e Materiais Especiais; o Amuleto de Neruíte em Itens Mágicos › Acessórios; Parceiros e Familiares em pastas separadas. Removidas pastas vazias (Dragão Brasil › Bestiário de Arton, Guia de NPCs › Concedidos).

### 1.9.3-c29: Bestiário de Arton em pack próprio

O Bestiário de Arton é livro oficial, então deixou de ficar dentro do pack Dragão Brasil e ganhou o pack **Bestiário de Arton** (pasta Suplementos de Arton). Os itens mantêm o mesmo id; só muda o pack.

- **Movido para o pack novo**: tudo o que entrou na c27 (raças Elfo-do-Gelo, Lâmia, Manotauro e Salamandra, parceiros, familiares, itens e materiais) e o Vampiro, que agora fica em Raças › Raça: Vampiro.
- **Vampiro na versão final do livro** (p. 162–163): textos de todas as bênçãos e fraquezas revisados pelo livro. Mudanças em relação à DB #220: Cura Acelerada passa a 10 PV por PM no 11º nível (não é mais escolhida duas vezes), Manto das Sombras exige 5º nível, Drenar Sangue não conta como se alimentar, Natureza Não Viva (alimenta-se só de sangue e prefere dormir de dia), Forma de Lobo e Forma de Morcego funcionam como a Forma Selvagem (o morcego fica com deslocamento 3m). A raça traz a lista de bênçãos e a Dieta de Sangue completa.
- **Lobisomem** (p. 109–111, Raças › Lobisomem (licantropia)): Licantropia, Aversão a Mitral, Empatia com Lobos, Maldição da Licantropia, Sentidos Aguçados, Transformação Incontrolável, Forma Híbrida (Lobisomem), Forma de Lobo (Lobisomem) e o poder de destino Controlar Licantropia.
- **Licantropos da DB #232** continuam no pack Dragão Brasil como regra geral para outros licantropos; os itens com o mesmo nome dos do livro ganharam "(DB #232)" no nome.

### Efeitos
- Sentidos Aguçados (faro e penumbra), Empatia com Lobos (+5 Adestramento, para ligar), Forma Híbrida (+2 Força, para ligar), Forma de Lobo (+2 Força, Médio, 15m, para ligar), Forma de Morcego (deslocamento 3m).

### 1.9.3-c28: lacunas dos livros oficiais

A partir desta versão os livros oficiais têm prioridade. Conferi Heróis, Deuses, Ameaças, Atlas, Bestiário, Guia de NPCs e Guia de Deuses Menores contra o módulo; o Guia de Deuses Menores e os parceiros do Ameaças já estavam completos. Entraram 55 itens novos e 3 foram atualizados:

- **Heróis de Arton** (pack Heróis › Itens): os 15 aparatos de engenhoca (p. 235–236, pasta Aparatos), os veículos Barcaça, Biga de Guerra, Dirigível Goblin e Jangada (p. 243, pasta Veículos) e as 25 mobílias de base (p. 250–251, pasta Mobílias de Base). O item "Tamborete Tapistana" tinha o texto da Trombeta Tapistana e foi renomeado.
- **Atlas de Arton**: origem Desertor da Supremacia (p. 473), o parceiro Alikunhá (p. 471, com link na origem Andarilho Ubaneri) e as receitas Macarrão de Caravana, Assado Deheoni e Buquê de Thantalla (p. 464, pasta Itens Regionais › Receitas).
- **Ameaças de Arton**: as Dádivas de Aharadak (p. 60–61, pasta Itens Mágicos › Dádivas de Aharadak): Armadura, Asas, Flagelo, Mente e Olhos do Devorador; e o novo tipo de parceiro Besta de Carga (p. 416). A Armadura do Devorador da DB #177 continua no pack Dragão Brasil com o nome "Armadura do Devorador (DB #177)".

### Efeitos
- Desertor da Supremacia: treinado em Guerra; +2 nos ataques para ligar quando estiver com espada bastarda e escudo pesado.
- Macarrão de Caravana: +2 em Fortitude ao consumir.
- Dádivas: –1 Carisma cada; Mente +1 Int e Sab; Olhos +5 Percepção e visão no escuro; Asas com voo para ligar (ajuste o valor ao seu deslocamento).
- Besta de Carga: +10, +15 ou +20 espaços de carga por patamar.

### Ficou de fora
Os encantos novos do Heróis (Crescente, Cronal, Manáfaga e outros), porque o sistema 1.5 ainda não tem encantos; os materiais especiais novos do Ameaças (Casco de Monstro, Couraça de Kaiju, Couro de Bulette, Cristal de Sol, Pena de Kraken) e a melhoria Multifuncional, que já vêm na ficha de item do sistema; serviços (banho quente, ópera, mercenários) e as regras de bases, cômodos, domínios e batalhas, que não são itens.

### 1.9.3-c27: Bestiário de Arton

Material de jogador do Bestiário de Arton (fichas de monstros ficam de fora, o módulo não tem atores). Entraram 52 itens novos e 2 foram atualizados, no pack Dragão Brasil › Bestiário de Arton (na c29 tudo foi para o pack próprio Bestiário de Arton):

- **Raças**: Elfo-do-Gelo (p. 61: Graça de Beluhga, Herança Gélida, Sentidos Glaciais), Lâmia (p. 101: Corpo Felino, Magia das Lâmias, Natureza Predadora, Toque Psíquico), Manotauro (p. 112: Cascos, Chifres, Corpulento, Medo de Altura) e Salamandra (p. 151: Calor Natural, Cauda, Cria das Chamas, Fraqueza Glacial), mais o poder Alma da Fornalha.
- **Vampiro**: nova bênção Predador Sorrateiro; Chamado das Trevas e a raça Vampiro (Dieta de Sangue) atualizados com o texto do livro (p. 162).
- **Parceiros**: Abelha-Grifo, Alce, os Aspectos de Azgher, Hyninn, Megalokk, Tenebra e Thwor, Canifado, Chacal, Corcel das Trevas, Coruja-Gigante, os engenhômatos (Aranha, Coruja, Cão e Urso Engenhoca), Golfinho, Grifilho, Grifo Celestial, Hipogrifo, Hipogrifo de Nimb, Lagarto-Elétrico e Texugo.
- **Familiares**: Vestígio da Encruzilhada, da Transformação e do Limiar (p. 167).
- **Itens e materiais**: Cera e Mel de Abelha-Grifo, Carapaça de Ankthyr, Veneno Ósseo, Língua Amaldiçoada (catalisador) e Amuleto de Neruíte.

### Efeitos
- Raças: atributos, deslocamento, tamanho Grande (Lâmia e Manotauro), sentidos, perícias e resistências (frio e fogo 10); Herança Gélida e Calor Natural com dano extra ao usar; Alma da Fornalha imunidade a fogo.
- Parceiros: um efeito por patamar (iniciante, veterano, mestre) para ligar; Aspecto de Thwor com +1d12 ao usar.
- Mel (+2 PM), Carapaça de Ankthyr (RD 1 ou 2), Língua Amaldiçoada (+2 CD), Amuleto de Neruíte (RD psíquico 20), Predador Sorrateiro (+5 Furtividade).

### Ficou de fora
Fichas de monstros e regras de chefe final, Aspecto de Sszzaas (sem texto de parceiro), Gládio e Machado de Lenha (já existiam) e os recursos que só servem como tesouro (glândulas, couros, ovos). Licantropos continua com a versão da DB #232.

### 1.9.3-c26: Jornadas Heroicas, Vectora e Só Aventuras

Revisão do resto da pasta Revistas: os livros de aventura da linha Jornadas Heroicas (A Libertação de Valkaria, Coração de Rubi, Guerra Artoniana, Fim dos Tempos Arcos 1 e 2), Uma Visita a Vectora e Só Aventuras, mais os Encartes e o FAQ. Entraram 71 itens novos e 8 foram atualizados:

- **Distinção Cavaleiro Libertador** (A Libertação de Valkaria, p. 186–187): marca Flâmula do Libertador (com a admissão) e os poderes Inspirar Bravura, Campeão da Deusa, Desafiar o Perigo, Habilidade de Herói e Por Valkaria!. Pack Distinções › Jornadas Heroicas › Cavaleiro Libertador.
- **Origem Criação dos Deuses e poder Escolhido dos Deuses** (p. 188–191): a origem (espírito, RD 5 de trevas ou luz, +1 PM se o deus for sorteado) e um item por divindade (Escolhido de Aharadak a Escolhido de Wynna, 23 deuses), além do poder geral. Pack Dragão Brasil › Livros de Aventura › A Libertação de Valkaria.
- **Cavaleiro da Redenção atualizado** para a versão final de Fim dos Tempos Arco 2 (p. 315–316): Presença Protetora vira a marca; Escudo Redentor, Conceder Segunda Chance, Palavras Redentoras (agora Escudo da Fé e Tranquilidade), Provocação Flamejante (+2d6 por PM) e Revoada da Fênix com o texto novo; a admissão foi reescrita. Compartilhar Defesa não existe na versão final e ficou marcado como opção da versão de teste.
- **Uma Visita a Vectora**: melhorias Bolsos Internos, Tarimbado, Reforjado, Bênção da Guerra e Eletrificada; Pijama Hynne, Figurino Teatral, as esculturas de Zentura, Armadilha Comum, Armadilha Rara, Peça Letal, Instante Engarrafado, Relógio da Memória, Espelho do Futuro, Bússola do Desejo, Orbe da Visão Remota, Areia de Halak-Tûr, Chave Dimensional, Reagente Instável, Essência de Medo e as maldições engarrafadas; os catalisadores Mapa Planar, Cabelo de Fada, Cinzas de Pergaminho Ancestral, Fragmento de Mana Condensada, Nuvem Engarrafada e Pó de Estrela Cadente; os parceiros Coruja Conselheira, Glop de Guarda e os mecanosservos ajudante e guardião.
- **Coração de Rubi**: Manopla dos Anões, Pingente da Sereia Adormecida, Cálices Encantados de Mulk, Manoplas do Mestre Moldador, Adaga do Último Suspiro e Espada da Tormenta.
- **Guerra Artoniana**: Arco Élfico (arma exótica), Manto do Viajante e Cabana do Mago. **Fim dos Tempos**: Capa de Couro de Dragão do Esgoto. **Só Aventuras**: Vitarium (pedra bruta e material para esotéricos).

### Efeitos
- Escolhidos: Arsenal/Keenn (–2 Diplomacia, +1 ataque; toggle para PV abaixo da metade), Marah, Ragnar, Sszzaas, Hyninn, Lin-Wu, Oceano (natação; ajuste o valor), Wynna (escolha o atributo somado aos PM), e opções ao usar em Tauron, Tenebra e Thwor.
- Criação dos Deuses: RD 5 trevas ligada, RD 5 luz e +1 PM para ligar se for o caso.
- Inspirar Bravura (+2 no dano, 2 PM), Desafiar o Perigo (ligar quando valer), Habilidade de Herói (ligue o atributo escolhido).
- Manopla dos Anões (+2 Força, 1 PM), Figurino Teatral (+5 no teste), Nuvem Engarrafada (voo 12m), Pó de Estrela Cadente e Mapa Planar (+2 CD), Bolsos Internos (+2 espaços), Bênção da Guerra (–2 Vontade), Manto do Viajante, Capa de Couro de Dragão do Esgoto, Vitarium, esculturas (PM), Glop de Guarda (RD) e Mecanosservo Guardião (Defesa).
- Custo e execução preenchidos nos poderes ativados.

### Ficou de fora de propósito
Já estavam no módulo ou em livro: Presa de Serpente e Éter Elemental (Ameaças de Arton), Pistola-Tambor e Kum’shrak (Guia de NPCs), Andarilho do Horizonte e Vigilante Mascarado (sistema). Também ficaram de fora os serviços das lojas de Vectora (hospedagem, rituais, treinos, tratamentos), o Mapa da Cidade (só vale em Vectora), a Poção Maluca, os navios de Guerra Artoniana, as regras de domínios e batalhas, as regras de campanha de Fim dos Tempos (Lei & Ordem, atividades, metal arco-íris, negócios), os artefatos de história (O Desbravador, Pulmão da Montanha), as fichas de NPCs e criaturas, os Encartes (material de mesa das aventuras) e o FAQ (erratas). Dobrador (adaptação de Avatar), Dado do Panteão e Receitas não são material de Tormenta20 para o módulo.

### 1.9.3-c25: Revista Tormenta20

Revisão das 29 edições da Revista Tormenta20 (campanhas Duelo de Dragões, #01–#20, e Fulgor dos Deuses, #21–#29). São aventuras; o material de jogo que não está em livro nem no módulo entrou assim (16 itens):

- **Raça Naidora (#06)**, os elfos-do-céu: Destreza +2, Carisma +1, Constituição –1; Alma das Nuvens, Asas Emplumadas e Sentidos Élficos (o do sistema). Pack Dragão Brasil › Revista Tormenta20 (#01–#29) › Raça: Naidora (#06).
- **Distinção Cavaleiro Cerúleo (#06)**: marca Voar é Viver (com a admissão) e os poderes Investida Cerúlea, Acrobacia Aérea, Criar o Firmamento, Proteger Sempre e Nuvem de Aço. Pack Distinções › Revista Tormenta20 › Cavaleiro Cerúleo.
- **Armas e equipamentos**: Espada Enigma (#06, arma híbrida exótica), Katar (#11), as melhorias Guarda e Tesoura (#11) e o material especial Quitina Razza (#19).
- **Poderes de combate**: Método Zaratt (#16) e Enigma da Espada (#18).

### Efeitos
- Asas Emplumadas: ligar ao voar (voo 12m, +2 na Defesa e em Reflexos; 1 PM por rodada).
- Investida Cerúlea: opção ao atacar, +1d8 no dano, 1 PM. Proteger Sempre: RD 5 e +2 nas resistências ao trocar de lugar, 2 PM. Acrobacia Aérea: ligar quando valer (ajuste o bônus pelos outros poderes).
- Custo e execução preenchidos em Voar é Viver, Nuvem de Aço, Método Zaratt e nos demais poderes ativados.

### Ficou de fora de propósito
Já estavam no módulo ou em livro: Coração de Dragão (#13, igual ao da DB #200), Arpão (#17), Pistola-Punhal (#09) e Bomba de Fumaça (#11), estes três do Ameaças de Arton. Também ficaram de fora as recompensas presas à história das aventuras (como as bênçãos da Flor-Luz, #24, e a alabarda Promessa de Cinzas, #22, que não tem ficha) e as fichas de NPCs e criaturas.

### 1.9.3-c24: Gênios como parceiros

Segunda parte do material pré-Jogo do Ano: a matéria "Sim, Amo!" da DB #181. Entraram 7 itens no pack Dragão Brasil, na pasta Pré-Jogo do Ano (DB #166–#182) › Gênios (DB #181):

- **Sim, Amo!** (poder de destino): vínculo com um gênio menor, com as regras de desejo (magias de até 2º círculo das escolas do gênio, teste da perícia associada contra CD 20 + custo em PM, +5 por desejo no mesmo dia).
- **Seis gênios parceiros**: Gizzehi (fogo, Atletismo), Yazzu (água, Iniciativa), Jairuan (ar, Intuição), Allaraz (luz, Nobreza), Kemooz (terra, Fortitude) e Dabbus (trevas, Intimidação), cada um com as escolas de domínio e a regra do desejo. Fazer um desejo está marcado como ação padrão.

Adaptação: na revista era um "aliado djinn"; aqui é um parceiro, sem patamares. A revista imprimiu as perícias e escolas fora de ordem na página; a correspondência foi conferida pelo texto de cada uma (o "allaraz" é citado pelo nome na de Nobreza).

### 1.9.3-c23: Material pré-Jogo do Ano

Material de Tormenta20 das DBs de antes da revisão Jogo do Ano (#166 a #182) que não saiu em livro. Entraram 44 itens no pack Dragão Brasil, na pasta nova **Pré-Jogo do Ano (DB #166–#182)**, já adaptados ("aliado" virou "parceiro", condições e nomes de habilidades da Jogo do Ano):

- **Golpe Sujo (DB #175)**: Atacar Ferimento, Atacar Inocentes, Cegar, Cortar a Fronte, Decapitar, Eviscerar, Fraturar, Sede de Sangue (Combate) e Explorar Temores (destino).
- **Ode às Armas (DB #180)**: Alcance Ampliado, Brecha na Guarda, Combatente Veterano, Contraguarda e Estocada Debilitante. Escolas de combate: Arquearia de Lariandhas, Centurião de Tauron, Quebra-Montanhas e Relâmpago de Aço. Mentores: Espírito Guia, origem Mestre Presente (Discípulo de um Campeão) e o parceiro Mentor.
- **Montaria (DB #178)**: Dividir Fardo.
- **Magia Elemental (DB #182)**: as quatro Cargas Elementais (Combustão de Mana, Corrosão Concentrada, Dínamo Mágico, Véu do Inverno) e Confluência Elemental (Cargas), a regra de cargas da revista.
- **Instrumentos e Poderes de Bardo (DB #179)**: Apresentação Avassaladora, Desarranjo, Harmonizar, as Performances (Allegro, Crescendo, Fortíssimo, Prestissimo, Virtuoso, Vivace) e os instrumentos de corda, percussão e sopro com as regras de materiais.
- **Arco da Fé (DB #177)**: Presa de Coral (Poder).
- **Itens e Receitas**: Armadura de Couro Selako e Armadura do Devorador (#177), O Escudo de Azgher (#182) e Cozinhar Receita Mágica (#166).

### Efeitos
- Opções ao atacar, com o custo em PM: Atacar Ferimento, Cegar, Eviscerar, Fraturar, Cortar a Fronte, Decapitar, Brecha na Guarda (+1d6), Estocada Debilitante.
- Passivos: Combatente Veterano (+1 na margem de ameaça), Arquearia de Lariandhas (ignora RD), Relâmpago de Aço, Quebra-Montanhas (+2d6/+4d6/+6d6 por patamar, ligue o que valer), Centurião de Tauron (−1 PM em Pancada Estonteante), Dividir Fardo (Força em dobro na carga), Armadura de Couro Selako.
- Cargas Elementais: opção ao lançar magia, uma por carga gasta.
- Custo e execução preenchidos nos poderes ativados (Performances em ação de movimento, Desarranjo e Harmonizar como reação).

### Ficou de fora de propósito
Poderes da mesma revista que Heróis de Arton reimprimiu ou revisou: Corte Lacerante, Ressoar, Arte Mágica, Acorde Poderoso (virou Acorde Místico), Esquiva Montada, Treinar Montaria, Montaria Aprimorada, Frio Penetrante e Matador de Gigantes, além dos que já estavam listados na proposta. Lista completa em `docs/proposta-pre-jogo-do-ano.md`.

### 1.9.3-c22: Poderes da Dragão Brasil que faltavam

Revisão de todas as DBs de #183 a #233 atrás de poderes que ficaram de fora. Entraram 52 itens no pack Dragão Brasil:

- **Despertar Ancestral (DB #201)**: as 42 opções do poder de samurai, na pasta Classes (DB #199) › Poderes de Classe (Samurai) › Despertar Ancestral (DB #201). Cada item traz o pré-requisito (melhoria ou encanto da arma ancestral) e a regra geral do Despertar Ancestral. Opções que a revista imprimiu com o título trocado de coluna (Essência Fluida/Prateada, Essência Gélida/Monstruosa, Fulgor Púrpura, Nada Além de Um Assassino, Paradoxo do Gume e Tiro Perfeito) foram conferidas pelo pré-requisito.
- **Arma Ancestral Adicional (DB #199)**: o único poder de samurai que faltava.
- **Deuses Caídos (DB #203)**: pasta nova com os 9 poderes concedidos do Panteão antigo: Aura Bélica, Sede de Batalha, Cura Desafiadora e Desprezar Cura (Keenn); Arma de Morte e Toque da Ruína (Ragnar); Legião Tapistana, Músculos Divinos e Proteger os Fracos (Tauron).

### Efeitos
- Opções ao atacar, com o custo em PM: Corte do Vácuo (dano de essência), Essência Invencível e Dança dos Elementos (+1 passo), Essência Rubi (ignora RD), Lâmina Sedenta (+5), Paradoxo Absoluto (+Sab ou +2×Sab no dano), Paradoxo do Gume (+Sab na margem), Fulgor Púrpura (+1d8 a +5d8), Arma de Morte (+2 de trevas, com contador), Voo da Andorinha, Instinto Destruidor e as demais opções de Despertar Ancestral como lembrete com custo.
- Ligar quando valer: Essência Lefeu, Essência Virente, Músculos Divinos (+2 For) e Desprezar Cura (ajuste o valor pelo círculo).
- Passivo: Essência Marinha (+Sab em Atletismo). Essência Gélida dá redução de frio até o fim da cena.
- Toque da Ruína rola 2d12 de trevas (Fortitude reduz à metade). Custo e execução preenchidos nos poderes ativados.

### Ficou de fora de propósito
Versões antigas que a própria revista substituiu (Lobo Lunar da #196, trocado pelo Andarilho do Ocaso da #232; playtest do elementalista das #191 e #199, trocado pelo Místico da #233). A lista completa está em `docs/revisao-poderes-db-c21.md`.

### 1.9.3-c21: Efeitos no material da Dragão Brasil

Passada poder por poder (e item por item) nas pastas das versões c18 a c20 do pack Dragão Brasil. 99 efeitos novos em 86 itens, e o custo em PM e a execução preenchidos em mais 33 poderes, para o sistema cobrar o PM ao usar.

### Como os efeitos funcionam
- **Passivos**: sempre ligados (ex.: Sempre Alerta soma Sabedoria na Iniciativa; Instinto Feral, Robusto e Sábio usam o mesmo bônus do Instinto Selvagem; Costas Largas II; Florete Floral; Glória de Mustaraf).
- **Ligar quando valer**: ficam desligados na ficha (ex.: Main Gauche, Bravata Heroica cumprida, Defesa Hostil, Sexto Sentido, Gladiomancia, Situação de Barril, Siroco Eterno, Vitória Líquida, Atigili defensivo).
- **Opções ao usar**: aparecem na janela de uso do ataque, perícia, magia ou poder certo, com o custo em PM quando houver. Ex.: Corte Arterial, Toque Cegante, Flechadas de Impacto, Golpe Aéreo, Herdeiro dos Gigantes, Orgulhoso Como um Dragão, Disfarce Perfeito, Faro de Caçador, Confluência Elemental (escolha do elemento), Palavras Rápidas, Brado Amplo, Encorajar Bravura, Competência Servil.
- **Redução de custo**: −1 PM na janela de uso do poder ou magia afetada (Desafio Divino em Duelo, Ataque com Escudo II, Guerreiro Santificado, Faro de Caçador em Marca da Presa; e as magias dos itens Coroa de Milghazan, Lâmina do Sono Eterno, Maça de Geltor, Medalhão dos Povos, Mapa de Alastar, Rapieira do Destino; Língua do Trovão em Ataque Extra; Equilíbrio em Golpe Divino).
- **Cura com rolagem**: Mente Sã em Corpo São (1d10 por PM) e Retomar Fôlego (1d8+1 por 2 PM), com o contador de PM na janela de uso.
- **Armas**: Lâmina de Espinhos já rola +5 de dano; Vingança Rubra (+2d6 por 1 PM), Revérbero Carmesim (+1d6 de luz por 1d6 PV), Equilíbrio (+5 com as duas mãos) e Alfange dos Milagres (5 PM) têm opção ao atacar.
- Ataque Furtivo Brutal (Capanga) funciona como o Ataque Furtivo do sistema, com d8 e contador para aumentar o dano.

### Sem efeito (fica no texto)
Poderes que dependem de situações que o Foundry não acompanha, como reações de aliados, condições em alvos, escolhas feitas na criação, terreno, "uma vez por aventura" ou regras de parceiros. A penalidade de −1 contra habilidades de dragões dos poderes dracônicos também ficou só no texto.

### 1.9.3-c20: Itens e magias da Dragão Brasil

Tudo no pack Dragão Brasil, em três pastas novas. Cada item foi conferido pelo nome com o sistema, Heróis de Arton e Ameaças de Arton antes de entrar.

### Itens Mágicos (pasta com o nome que o T20 Toolkit procura)
- Armas Específicas (Swordtember, #183 e #184): Valete de Nimb, Guarda Esquelética, Gwurthun, Pilar Primordial, Kiri, Espada da Herança Heroica, Pequena Cobra, Glória de Mustaraf, Florete Floral, Talho de Azgher, Yasidi.
- Itens Amaldiçoados (#196): Cetro da Permuta Funesta, Coroa de Milghazan, Lâmina do Sono Eterno, Maça de Geltor, Medalhão dos Povos, O Incrível Mapa de Alastar. Cada um traz a regra de itens amaldiçoados no fim do texto.
- Itens Dracônicos (#200): Escama Companheira, Vitória Líquida, Amuleto do Servo, Braceletes do Guerreiro Dragão, Colar do General Dragão.
- Arsenal da Alvorada (#221): Corrente Zarihr, Lâmina de Hallias, Revérbero Carmesim.
- Lâminas de Sir Duncan (#222): Gládio da Alvorada, Lâmina dos Ossos, Rapieira do Destino, Delírio Escarlate, Perdição das Brumas, Língua do Trovão, Vingança Rubra, Alfange dos Milagres, Equilíbrio, Brilhante Feérica (só as estatísticas de Tormenta20; artefatos).

### Equipamentos (DB #183–#192)
- Armas Exóticas e de Pólvora: At'mokhet, Atigili, MPP, Lâmina de Espinhos (#183, #184); Bazuca, Colete à Prova de Balas e Manopla Explosiva (#189, Caverna do Saber).
- Materiais, Melhorias e Modificações: Quelícera, Chifre de Monstro, Lanajuste, Lâmina Rúnica, Semente-Espada, Luminosa, Hajalbar, Lâmina-Bruxa, Gorádio, Estampada, Fio-de-Aço (#183, #184); Cano Duplo, Cartucho de Papel, Engraxado, Munição Expansiva, Tambor (#189); Agulha, Cauda-de-Andorinha, Crescente de Lena, Fósforo, Incendiária, Punhal, Rombuda (melhorias de munição, #192).

### Magias (DB #219, Caverna do Saber)
- Armadura Gélida, Aura Restauradora, Chuva, Necrofogo, Toque Congelante e Ventania Mística, com os aprimoramentos como efeitos (do jeito das magias do sistema) e a definição das condições novas que cada uma usa no fim da descrição.

### Ficaram de fora
- Bacamarte e Pistola-Punhal (#189): já estão em Ameaças de Arton.
- Flecha Assobiadora (#192): Heróis de Arton já tem Flechas Assobiadoras.
- Os aprimoramentos novos da #219 para magias do livro básico (Bênção, Purificação, Queda Suave, Suporte Ambiental, Velocidade e magias de evocação), porque mudariam itens do sistema.

### Efeitos
- Medalhão dos Povos: +2 em ataque e dano.
- Desligados, para ligar quando valer: Mapa de Alastar (bônus e maldição), Colete à Prova de Balas (penalidade de armadura).
- Ao usar: Manopla Explosiva (+2d6 no crítico desarmado).
- Magias: aprimoramentos de dano (Necrofogo, Toque Congelante), alcance e área, Defesa da Armadura Gélida.

### 1.9.3-c19: Poderes de classe e gerais da Dragão Brasil

Tudo no pack Dragão Brasil. Antes de entrar, cada poder foi conferido nome por nome e pelo texto com Heróis de Arton, o sistema e o próprio módulo. Os que já existem ou foram revisados em Heróis de Arton (às vezes com outro nome, como os Auspícios do druida de Tenebra ou Matador de Monstros) ficaram de fora, para não haver duas versões do mesmo poder.

### Poderes de classe (pasta "Poderes de Classe (DB #185–#212)", uma subpasta por classe)
- Ladino (#185, #189): Criatividade Técnica, Dança da Capa, Disfarce Perfeito, Esquema: Alvo Elusivo, Esquema: Finta Desconcertante, Travar Armadura, Truque Mágico Aprimorado, Truque Mágico Versátil, Veja Bem, Bomba Improvisada, Matar ou Morrer, Situação de Barril.
- Bucaneiro (#189, #195, #200): Ainda Tenho uma Bala, Pegou no Chapéu, Vou, Vejo e Disparo, Bravata Heroica, Caneca Cheia, Defesa Desconcertante, Main Gauche, Orgulhoso Como um Dragão.
- Lutador (#190): Dança de Batalha, Escudo de Punhos, Meditação de Ataque, Mente Sã em Corpo São, Onda de Choque, Passo Leve, Pontos de Pressão (Lutador), Segredo da Essência, Sexto Sentido (Lutador), Toque Cegante.
- Caçador (#192): Armadilha Oportunista, Carnificina, Corte Arterial, Defesa Hostil, Disparo Distrator, Disparo Retentor, Encurralar Presa, Explorador Marcial, Improvisar Munição, Olhar Vigilante, Predador Solidário, Sempre Alerta, Tiro em Linha.
- Nobre (#195): Antecipar Ataque, Aproveitar Brecha, Encorajar Bravura, Em Formação, Liderar o Ataque, Ordens Marciais, Palavras Rápidas.
- Bárbaro (#198): Brado Amplo, Fúria Rodopiante, Instinto Feral, Instinto Furioso, Instinto Indomável, Instinto Sábio, Instinto Robusto, Sem Piedade.
- Inventor (#198): Catalisador Composto, Catalisador Químico, Compartimento de Carga, Luthier, Saraivada, Traje de Batalha.
- Arcanista e Cavaleiro (#200): Gerador Elemental, Sopro Elemental, Estandarte do Dragão, Postura de Combate: Dragão Incansável.
- Druida (#204): Confluência Elemental, Ermos Rubros, Poder Tumular.
- Poderes raciais de classe (#212), que pedem uma raça como pré-requisito: Encanto Feérico, Familiar Elemental (Qareen), Fúria Primordial, Fúria Trog, Fascínio Rubro, Amigo do Passado, Salmoura, Emboscada Oportuna, Faro de Caçador, Cavaleiro de Mim Mesmo, Desafio Divino, Devoção Finntroll, Anatomia Natural, Coragem dos Pampas, Sangue Ofídico (Druida), Herdeiro dos Gigantes, Armadura de Suporte, Síntese Goblin, Furtividade Murídea, Táticas Hobgoblin, Pele Grudenta, Abundância dos Pequeninos, Inspirar Medo, Mestra dos Sussurros, Aura de Arrependimento, Devoção de Muitos, Protetor.

### Poderes dracônicos (pasta "Poderes Dracônicos (DB #200)")
- Coração de Dragão e os 12 poderes gerais que o pedem: Asas do Dragão, Competência Servil, Conhecimento Dracônico, Covil Portátil, Garras Dracônicas, Instinto Dracônico, Senhor dos Céus (Dracônico), Sentidos Dracônicos (Poder), Servo do Ocaso, Servo da Proteção, Servo dos Segredos, Vigor Dracônico.

### Escolas de combate (pasta "Escolas de Combate (DB #190)")
- 10 escolas, que contam como poderes de combate: Caminho Pacificador, Cheiro do Medo, Coração da Montanha, Escudo da Luz, Folha no Vento, Garra do Dragão, Gladiador Imperial, Lâmina da Lua, Siroco Eterno, Tigre Branco Devora o Céu.

### Efeitos
- Bônus fixos: Coração de Dragão, Conhecimento Dracônico, Servo da Proteção, Servo dos Segredos, Sentidos Dracônicos, Vigor Dracônico, Instinto Dracônico, Folha no Vento.
- Ao usar: Garras Dracônicas, Instinto Dracônico (garras), Dragão Incansável, Garra do Dragão, Lâmina da Lua, Coração da Montanha, Salmoura, Sem Piedade.
- Desligados, para ligar quando valer: Senhor dos Céus, Dança de Batalha.

### 1.9.3-c18: Material experimental da Caverna do Saber

Tudo no pack Dragão Brasil. A própria revista avisa que esse material está em teste e pode mudar se for publicado oficialmente.

### Classes variantes (pasta "Classes Variantes (DB #222–223)")
- Comandante (variante de nobre) e Sentinela (variante de arcanista), DB #222; Capanga (variante de ladino) e Cruzado (variante de clérigo), DB #223.
- Cada uma tem o item de classe (PV, PM, perícias, tabela de níveis e marcação "Variante", como as de Heróis de Arton) e a pasta "Habilidades de Classe" só com as habilidades novas. As que funcionam "como a classe básica" ficam indicadas na descrição.
- Sentinela: 4 PV e 5 PM por nível.

### Raças variantes (pasta "Raças Variantes (DB #224)")
- Anão da Superfície (Int +1 no lugar de Sab +1; Somente o Necessário no lugar de Conhecimento das Rochas).
- Feérico (humano com Bênção das Fadas no lugar de Versátil).
- Medusa Dracônica (Int +2, Car +1; Natureza Elemental e Olhar Místico no lugar de Natureza Venenosa e Olhar Atordoante).
- As raças concedem as habilidades certas ao entrar na ficha. Elfo-do-gelo, Elfo-sombrio e Teju ficaram de fora por serem "e se?" fora do cânone.

### Poderes de combate (pasta "Poderes de Combate (DB #227)")
- 38 poderes gerais de combate, como Esquiva II e III, Defesa Desarmada I a III, Flechada de Impacto, Golpe Aéreo, Torrente de Flechas e Retomar Fôlego.

### Efeitos
- Esquiva II (+3 Defesa e Reflexos), Presença de Liderança (+2 Intimidação), Flechada Precisa Distante I a III (margem de ameaça ao usar, com custo), Natureza Elemental (+1d12 ao usar), Rápido e Rasteiro (efeito desligado, para ligar na 1ª rodada).

### 1.9.3-c17: Distinções exclusivas da Dragão Brasil

### Distinções novas (pack Distinções, pasta Dragão Brasil)
Onze distinções que só existem na Dragão Brasil, 75 itens no total, cada uma em uma subpasta própria:
- Cavaleiro Silvestre (DB #186), Irmão Inseparável (#187), Mestre da Fúria Fria (#188) e Cavaleiro da Redenção (#194): publicadas na Caverna do Saber, antes do formato com marca. Cada uma tem um item "(Admissão)" com o texto de admissão e sete poderes.
- Xerife de Azgher (#205), Menestrel Maldito e Presa de Coral (#206), Furioso Cinzento (#208), Campeão das Guildas, Centurião e Explorador Destemido (#215): marca (com a admissão) e os poderes.
- Fonte de cada item com a página impressa da revista.
- Efeitos simples: Ataque Elegante, Lâmina da Geleira, Golpe Congelante, Fúria Fria, Destruir o Crime, Sangue do Dragão-Rei, Arsenal de Coral e Voo do Texugo (ao usar); Voo do Texugo (+3m de voo, fixo); Defesa Coordenada, Escudo em Formação e Maldição do Menestrel (efeitos desligados, para ligar quando a condição valer).

### Deixadas de fora
- Lobo Lunar (#196): substituída pelo Andarilho do Ocaso (#232, já na c16).
- Arqueiro Arcano (#202): substituída pelo Arqueiro de Lenórienn de Heróis de Arton, que já está no pack com os mesmos poderes.

### Observação
- Cavaleiro Silvestre é a versão de teste que deu origem ao Cavaleiro Feérico de Heróis de Arton, mas os poderes são diferentes, então ela entrou. "Arte Élfica" existe nas duas com regras diferentes.
- Escudo Redentor mantém o pré-requisito "Con 4" como impresso na DB #194.

### 1.9.3-c16: Conteúdo novo da Dragão Brasil

### Místico atualizado para a DB #233
- A classe e os poderes passam a seguir a versão final da DB #233 (os ids foram mantidos, então links e fichas continuam apontando para os mesmos itens).
- Renomeados: Afinidade → Afinidade Elemental, Ataque Elemental → Combate Elemental (+1d6 por PM e condição do elemento), Escavador → Escavadeira, Manifestações Elementais → Guias Elementais (com os tipos de parceiro e as ordens novas).
- Nova habilidade: Moldar Elemento. Novos poderes: Busca Mágica, Contramágica Poderosa, Elemento Indomável, Familiar Elemental, Frenesi Elemental, Pacto Hábil.
- Removidos (não existem mais na versão final): Golpe Ardente, Golpe Congelante, Golpe Cortante, Golpe Ofuscante, Golpe Pujante, Elementalismo Marcial, Pacto Mágico.
- Perícias de classe, tabela de níveis, tabela dos seis elementos e todos os textos revistos pela DB #233.
- Efeitos: Tradição Oral deixa de dar +2 em Misticismo (agora é rolar de novo por 1 PM); Elemento Poderoso vira +1 na CD por PM; Flagelo Elemental corrigido (mexia na margem em vez do multiplicador); Visão Noturna dá visão na penumbra; Contramágica Elemental perde o efeito quebrado (chave de Acrobacia); novos efeitos em Afinidade Elemental, Combate Elemental, Perícia Mística e Escudo Elemental.

### Itens novos (pack Dragão Brasil)
- Ubani (DB #233): Qareen Ubaneri e Linhagem Kipane; origens Ajudante Nato, Bori Enredado, Celebrante da Vida e Verdugo da Morte; zipana.
- Licantropos (DB #232): Licantropia, Aversão a Mitral, Empatia com [Feras], Maldição da Licantropia, Sentidos Aguçados, Transformação Incontrolável, Forma Híbrida, Forma de Fera e o poder de destino Controlar Licantropia.
- Halak-Tûr (DB #231): Canção da Pedra (concedido de Allihanna e Megalokk); poderes de caçador Arsenal do Deserto, Escaramuça Distante, Passo Duplo, Passos Precisos e Tesouros da Natureza; origens Criança do Crepúsculo, Nascido nas Estepes e Nômade Ferani; raça Sahiri (variante de dahllan) com Animar Rochas e Proteção da Terra.
- Divinas Organizações (DB #228): os 20 benefícios (itens mágicos, itens gerais, parceiros, poderes de destino, poder concedido de Hyninn e a magia Memorizar Conhecimento).

### Distinções novas (pack Distinções, pasta Dragão Brasil)
- Gêmeo do Trovão, Retalhador Panzajiri e Senhor das Chamas (DB #233) e Andarilho do Ocaso (DB #232), cada uma com a marca (e o texto de admissão) e os cinco poderes.

### Observação
- Itens que já estão em fichas guardam a cópia antiga. Arraste de novo os itens do Místico que você usa.

### 1.9.3-c15: Correções

Reorganização das pastas e compêndios. Nenhum item mudou de conteúdo.

- Novo compêndio **Dragão Brasil** com as classes da DB #199 (Miragem, Místico, Samurai) e o Vampiro da DB #220. O antigo "Guia de NPC's & DB's" agora se chama **Guia de NPCs** e só tem os itens do guia. Os links internos para os itens que mudaram foram reescritos.
- Pastas sem o prefixo do livro ("HdA -", "AdA -", "DdA-", "HdH -"...) e com a mesma estrutura nos livros: Classes, Poderes, Raças, Itens, Itens Mágicos, Magias. Os nomes "Itens Mágicos", "Artefatos" e "Itens Litúrgicos" continuam iguais.
- Pastas vazias removidas e subpastas soltas agrupadas.

Mudanças de pasta:

- herois-de-arton: HdA - Classes → Classes
- herois-de-arton: HdA - Classes Variantes → Classes Variantes
- herois-de-arton: HdA - Novos Poderes de Classe → Poderes de Classe
- herois-de-arton: HdA - Poderes Gerais → Poderes Gerais
- herois-de-arton: HdA - Raças (Itens) → Raças
- herois-de-arton: HdA - Raças (Poderes) → Raças/Habilidades de Raça
- herois-de-arton: HdA - Variantes de Suraggel → Raças/Variantes de Suraggel
- herois-de-arton: HdA - Origens Mundanas → Origens Mundanas
- herois-de-arton: HdH - Complicações (Geral) → Complicações/Gerais
- herois-de-arton: HdH - Complicações (Classe) → Complicações/De Classe
- herois-de-arton: HdA - Itens → Itens
- herois-de-arton: Itens/Ferramentas  Gerais → Itens/Ferramentas/Gerais
- herois-de-arton: Itens/Ferramentas — Instrumentos Musicais → Itens/Ferramentas/Instrumentos Musicais
- herois-de-arton: Itens/Alquímicos — Catalisadores → Itens/Alquímicos/Catalisadores
- herois-de-arton: Itens/Alquímicos — Preparados → Itens/Alquímicos/Preparados
- herois-de-arton: Itens/Alquímicos — Venenos → Itens/Alquímicos/Venenos
- herois-de-arton: HdA - Itens Mágicos → Itens Mágicos
- herois-de-arton: Itens Mágicos/Acessórios Específicos/Média → Itens Mágicos/Acessórios Específicos/Médios
- herois-de-arton: Itens Mágicos/Acessórios Específicos/Menor → Itens Mágicos/Acessórios Específicos/Menores
- herois-de-arton: Itens Mágicos/Acessórios Específicos/Maior → Itens Mágicos/Acessórios Específicos/Maiores
- herois-de-arton: HdA - Novas Magias Arcanas → Magias
- ameacas-de-arton: AdA - Raças (Itens) → Raças
- ameacas-de-arton: AdA - Raças (Poderes) → Raças/Habilidades de Raça
- ameacas-de-arton: AdA - Familiares → Familiares
- ameacas-de-arton: AdA - Montarias → Montarias
- ameacas-de-arton: Novos Poderes de Montaria → Montarias/Poderes de Montaria
- ameacas-de-arton: AdA - Parceiros → Parceiros
- ameacas-de-arton: Ameaças - Itens → Itens
- ameacas-de-arton: Itens/Alquímicos/Catalizadores → Itens/Alquímicos/Catalisadores
- ameacas-de-arton: Itens/Armas/Exótica → Itens/Armas/Exóticas
- ameacas-de-arton: Itens/Armas/Marcial → Itens/Armas/Marciais
- ameacas-de-arton: Ameaças - Itens Mágicos → Itens Mágicos
- ameacas-de-arton: Ameaças - Artefatos → Artefatos
- ameacas-de-arton: Ameaças - Novas Magias → Magias
- atlas-de-arton: AtdA - Itens Regionais → Itens Regionais
- atlas-de-arton: AtdA - Origens Regionais de Arton → Origens Regionais
- deuses-de-arton: DdA - Classes → Classes
- deuses-de-arton: DdA - Poderes Concedidos → Poderes Concedidos
- deuses-de-arton: DdA - Parceiros → Parceiros
- deuses-de-arton: DdA- Equipamentos Religiosos → Itens
- deuses-de-arton: Itens/Alquímicos/Catalizadores → Itens/Alquímicos/Catalisadores
- deuses-de-arton: DdA - Itens Litúrgicos → Itens Litúrgicos
- deuses-de-arton: DdA - Novas Magias Divinas → Magias
- deuses-de-arton: DdA - Extras → Extras
- distincoes: Distinções - DdA → Deuses de Arton
- distincoes: Distinções - HdA → Heróis de Arton
- distincoes: Heróis de Arton/Guerreiro Magico → Heróis de Arton/Guerreiro Mágico
- guia-de-deuses-menores: GdDM - Poderes Concedidos → Poderes Concedidos
- guia-de-npcs-and-dbs: GdNPCs - Equipamentos → Itens
- guia-de-npcs-and-dbs: Itens/Artefatos: → Itens/Artefatos
- guia-de-npcs-and-dbs: Itens/Comuns: → Itens/Comuns
- guia-de-npcs-and-dbs: Itens/Especificos: → Itens/Específicos
- guia-de-npcs-and-dbs: GdNPCs - Poderes → Poderes
- guia-de-npcs-and-dbs: Poderes/Classe:/Arcanista: → Poderes
- guia-de-npcs-and-dbs: Poderes/Combate: → Poderes
- dragao-brasil: Novas Classes (DB#199) → Classes (DB #199)
- dragao-brasil: Raças - Vampiro (DB#220) → Vampiro (DB #220)

### 1.9.3-c14: Correções

Opções de uso que apareciam como contador (podiam ser pagas várias vezes) mas pelo livro valem uma vez só. Agora são caixas de marcar:

- Tocado pela Dama Altiva: a opção vira caixa de marcar em vez de contador (o animal dá +2 fixo)
- Alma em Erupção: a opção vira caixa de marcar em vez de contador (perde 2 PV para +1d8 de fogo, uma vez por dano)
- Comandar Aprimorado: a opção vira caixa de marcar em vez de contador (gasta +2 PM uma vez para +1 no bônus)
- Dizimar Infiéis: a opção vira caixa de marcar em vez de contador (ataque contra todos no alcance, não tem o que repetir)
- Exército de um Grupo Só: a opção vira caixa de marcar em vez de contador (o bando dá +2 fixo)
- Linhagem Distinta: a opção vira caixa de marcar em vez de contador (Orgulho dobrado, uma vez por cena)

### 1.9.3-c13: Correções

Opções de uso que nunca apareciam na janela de uso. A janela só mostra uma opção quando o nome do poder ou da perícia usada está escrito exatamente igual no campo de itens do efeito (perícias pelo nome da ficha, como "Percepção") e quando o tipo certo está marcado (poder, perícia, magia, ataque).

### outros (3)
- Arsenal do Oceano → “Arsenal do Oceano”: lista separada por vírgula e em minúsculas; agora Arpão;Rede;Tridente
- Escapatória de Hyninn → “muda a execução para padrão e a duração para cena. Em vez do”: opção da própria magia filtrada por perícias, então nunca aparecia; filtro removido
- Dizimar Infiéis → “Dizimar Infiéis: acerta todas as criaturas em alcance curto.”: o custo de 2 PM estava no campo de nomes; agora é custo
### nomes (76)
- Gambá (Parceiro) → “Gambá Iniciante: +2 em Iniciativa e Percepção”: investigacao;percepcao → Investigação;Percepção
- Gambá (Parceiro) → “Gambá Mestre: +5 em Iniciativa e Percepção”: iniciativa;percepcao → Iniciativa;Percepção
- Montaria: Cavalo Esqueleto → “Cavalo Esqueleto Veterano: +2 em Intimidação.”: intimidacao → Intimidação
- Montaria: Dai-Kabuto → “Dai-Kabuto Iniciante: recebe +2 em testes de agarrar e derru”: luta → Luta
- Montaria: Deinonico → “Deinonico Veterano: você recebe +5 em testes de Atletismo pa”: atletismo → Atletismo
- Montaria: Dromedário → “Dromedário Veterano: você recebe +2 em Percepção e Sobrevivê”: percepcao;sobrevivencia → Percepção;Sobrevivência
- Montaria: Elefante → “Elefante Mestre: Você recebe +5 em testes de manobra para at”: luta → Luta
- Montaria: Galhada (Macho) → “Galhada (Macho) Iniciante: +2 em Sobrevivência”: sobrevivencia → Sobrevivência
- Montaria: Hippossauro → “Hippossauro Macho Iniciante: +2 em Diplomacia.”: diplomacia → Diplomacia
- Montaria: Hippossauro → “Hippossauro Fêmea Iniciante: +2 em Furtividade.”: furtividade → Furtividade
- Montaria: Sapo Atroz → “Sapo Atroz Iniciante: +5 em testes de Atletismo para saltar.”: atletismo → Atletismo
- Montaria: Sapo Atroz → “Sapo Atroz Veterano: você recebe +2 em testes para derrubar ”: luta → Luta
- Montaria: Sapo Atroz → “Sapo Atroz Mestre: muda o bônus de Atletismo para +10.”: atletismo → Atletismo
- Montaria: Tigre → “Tigre Iniciante: +5 em Iniciativa”: iniciativa → Iniciativa
- Montaria: Troll → “Troll Veterano: você recebe +2 em testes para agarrar e derr”: luta → Luta
- Montaria: Troll → “Troll Mestre: o bônus para agarrar e derrubar aumenta para +”: luta → Luta
- Montaria: Tuntram → “Tuntram Iniciante: você recebe +2 em testes de ataque para d”: luta → Luta
- Montaria: Urso Panda → “Urso Panda Iniciante: +2 em Diplomacia.”: diplomacia → Diplomacia
- Perdigueiro Troll (Parceiro) → “Perdigueiro Troll Iniciante: você recebe +2 em Percepção e S”: percepcao;sobrevivencia → Percepção;Sobrevivência
- Perdigueiro Troll (Parceiro) → “Perdigueiro Troll Veterano: você recebe +2 em testes para ag”: luta → Luta
- Perdigueiro Troll (Parceiro) → “Perdigueiro Troll Mestre: você recebe +5 em Percepção e Sobr”: percepcao;sobrevivencia → Percepção;Sobrevivência
- Saltador → “+10 em atletismo para saltar”: atletismo → Atletismo
- Tentacute (Parceiro) → “Tentacute Iniciante: você recebe +2 em Percepção.”: percepcao → Percepção
- Tentacute (Parceiro) → “Tentacute Mestre: você recebe +4 em Percepção.”: percepcao → Percepção
- Veste de Teia de Aranha → “Veste de Teia de Aranha: +5 na furtividade.”: furtividade → Furtividade
- Escudeiro Solitário → “Escudeiro Solitário: +10 em enganação”: Enganacao → Enganação
- Lupa (Assistente Forense) → “+1 em investigação.”: investigacao → Investigação
- Procurado: Vivo ou Morto → “Procurado: Vivo ou Morto (Intimidação)”: Intimidacao → Intimidação
- Títulos de terras expirados → “+2 em diplomacia.”: diplomacia → Diplomacia
- Tatuagem Mística → “Tatuagem Mística: Resistência a Magia +2”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Turista da Academia → “Resistência a Magia +2”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Luminar (Parceiro) → “Luminar (Veterano): pode gastar 2 PM para conceder um bônus ”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Miragem de Sombras → “Miragem de Sombras: suas ilusões emanam uma aura de 3m que c”: Criar Ilusões → Criar Ilusão
- Nunca Ceder → “Nunca Cede: +1 pra cada poder da Distinção”: Fortitude;Reflexos;Vontatade → Fortitude;Reflexos;Vontade
- Inimigo dos Deuses → “Inimigo dos Deuses: Resistência a Magia Divina +5”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Manha da Cidade → “Manha da Cidade: Quando está em uma comunidade, você soma su”: conhecimento;investigacao;ladinagem;nobreza → Conhecimento;Investigação;Ladinagem;Nobreza
- Amuleto da visão etérea → “Resistência a Ilusões +5”: vontade → Vontade
- Anel da proteção mental → “Anel da proteção mental: resistência a efeitos mentais +5”: vontade → Vontade
- Arco das sombras → “Sombrio”: furtividade → Furtividade
- Bolsões Insanos → “Bolsões Insanos: você recebe +5 em testes de Ladinagem para ”: ladinagem → Ladinagem
- Botas do andarilho das sombras → “+5 em testes de Furtividade realizados em ambientes urbanos ”: furtividade → Furtividade
- Camuflagem Mimética (Sereia/Tritão) → “Camuflagem Mimética: +10 em Furtividade se estiver sem armad”: furtividade → Furtividade
- Camuflagem Mimética (Sereia/Tritão) → “Camuflagem Mimética: +5 em Furtividade se estiver de armadur”: furtividade → Furtividade
- Camuflagem Mimética (Sereia/Tritão) → “Camuflagem Mimética: +2 em Furtividade se estiver de armadur”: furtividade → Furtividade
- Camuflagem Mimética (Trog) → “Camuflagem Mimética: +10 em Furtividade se estiver sem armad”: furtividade → Furtividade
- Camuflagem Mimética (Trog) → “Camuflagem Mimética: +5 em Furtividade se estiver de armadur”: furtividade → Furtividade
- Camuflagem Mimética (Trog) → “Camuflagem Mimética: +2 em Furtividade se estiver de armadur”: furtividade → Furtividade
- Canalizar Abençoado → “Canalizar Abençoado: as criaturas afetadas recebem 10 PV tem”: Canalizar Energia Positiva;Canalizar Energia Positiva/Negativa → Canalizar Energia Positiva/Negativa
- Canalizar Concentrado → “Canalizar Concentrado: afeta apenas uma criatura no alcance,”: Canalizar Energia Positiva/Negativa;Canalizar Energia Positiva;Canalizar Energia Negativa → Canalizar Energia Positiva/Negativa
- Canalizar Poderoso → “Canalizar Poderoso: muda os dados de dano para d10.”: Canalizar Energia Positiva/Negativa;Canalizar Energia Positiva;Canalizar Energia Negativa → Canalizar Energia Positiva/Negativa
- Canalizar Profanado → “Canalizar Profanado: criaturas que falhem na resistência não”: Canalizar Energia Positiva/Negativa;Canalizar Energia Negativa → Canalizar Energia Positiva/Negativa
- Cerveja Deheoni → “Cerveja Deheoni: Fornece +1 em testes de resistência”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Contrabandista → “Contrabandista: +5 em testes de Ladinagem para ocultar itens”: ladinagem → Ladinagem
- Couraça do Guardião Celeste → “Defensora: +2 em testes de resistência”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Covarde → “Covarde: Você sofre –5 em testes de resistência contra efeit”: vontade → Vontade
- Cozido de Pimenta → “Cozido de Pimenta: +1 em fortitude”: fortitude → Fortitude
- Dança Defensiva → “Dança Defensiva: você pode gastar 1 carga marcial para receb”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Elixir da eternidade → “Elixir da eternidade: resistencia a trevas +5”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Escapada Criativa (Goblin) → “Escapada Criativa: Quando faz um teste de resistência, você ”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Escapada Criativa (Meio-elfo) → “Escapada Criativa: Quando faz um teste de resistência, você ”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Escriba → “Escriba: Se tiver Lendas e Historias (poder de bardo), receb”: Conhecimento;Misticismo;Nobreza;Religiao → Conhecimento;Misticismo;Nobreza;Religião
- Exaltação do Rejeitado (Kaijin) → “Exaltação do Rejeitado: Quando lança uma magia divina, você ”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Exaltação do Rejeitado (Lefou) → “Exaltação do Rejeitado: Quando lança uma magia divina, você ”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Expurgo de Wynna → “Expurgo de Wynna: –5 em testes de resistência contra efeitos”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Faro Aprimorado (Minotauro) → “Faro Aprimorado: +5 em testes de Sobrevivência para rastrear”: sobrevivencia → Sobrevivência
- Faro Aprimorado (Moreau do Lobo) → “Faro Aprimorado: +5 em testes de Sobrevivência para rastrear”: sobrevivencia → Sobrevivência
- Gavinhas → “Gavinhas: +2 em testes para de desarmar e derrubar.”: luta → Luta
- Ginete de Javali → “Ginete de Javali: +2 em Adestramento e Cavalgar com o Javali”: adestramento;cavalgar → Adestramento;Cavalgar
- Herança de Kundali → “Herança de Kundali: +2 em testes de manobra”: luta → Luta
- Herança de Venomia → “Herança de Venomia: +2 em testes para evitar manobras de com”: luta → Luta
- Manipulação Esquelética → “Manipulação Esquelética: +5 em Furtividade (nessa forma você”: furtividade → Furtividade
- Precavido → “Precavido: -2 em testes de resistência.”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
- Servo → “Servo: recebe +2 em testes de Diplomacia e Enganação contra ”: Diplomacia;Enganacao → Diplomacia;Enganação
- Simetria Radial → “Simetria Radial: recebe um bônus de +5 para evitar ser agarr”: luta → Luta
- Suserano → “Suserano: ocê recebe +5 em testes de Diplomacia e Intimidaçã”: diplomacia;intimidacao → Diplomacia;Intimidação
- Ímpio → “Ímpio:  –5 em testes de resistência contra magias divinas.”: fortitude;reflexos;vontade → Fortitude;Reflexos;Vontade
### nome (1)
- Sacrário do Compartilhamneto → Sacrário do Compartilhamento (erro de digitação; as opções de Acelerar/Ampliar Sacrário procuram o nome certo)
### tipo (3)
- Armamento Trabalhado → “Armamento Trabalhado”: Conjurar Arma é poder, não magia; agora aparece ao usar Conjurar Arma
- Comandar Aprimorado → “Comandar Aprimorado”: estava marcado como opção de perícia; agora é opção do poder Comandar e soma +1 ao bônus que ele dá aos aliados
- Simetria Radial → “Simetria Radial: recebe um bônus de +5 para evitar ser agarr”: o bônus é num teste de Luta (perícia), mas estava marcado como opção de ataque com arma

### 1.9.3-c12: Correções

- **Kum’shrak** virou três itens, um por estágio do livro (Guia de NPCs, pág. 36): *Kum’shrak (Osso)* (–2 no ataque, 1d6 impacto, x2; mantém o id antigo), *Kum’shrak (Clava)* (1d6 impacto, x2) e *Kum’shrak (Machado de Batalha)* (1d8 corte, x3). O machado traz as três melhorias exclusivas: Eviscerador (sangrando no alvo), Necrótico (fraco no alvo) e Peçonhento (+1d6 perda de vida, opção na janela de ataque). O dano agora soma o atributo padrão, que antes faltava.
- Armas do módulo inteiro:
  - Arco das sombras (herois-de-arton): ataque de Luta → Pontaria (arma de disparo)
  - Arco do crepúsculo (herois-de-arton): ataque de Luta → Pontaria (arma de disparo)
  - Arpão (ameacas-de-arton): ataque de Luta → Pontaria (arma de arremesso)
  - Arpão (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Artefato de Cross (guia-de-npcs-and-dbs): ataque de Luta → Pontaria (arma de disparo)
  - Artefato de Cross: tirei a Força do dano (é arma de fogo)
  - Azagaia Fantasma (herois-de-arton): ataque de Luta → Pontaria (arma de arremesso)
  - Açoite Finntroll (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Besta Estelar (herois-de-arton): ataque de Luta → Pontaria (arma de disparo)
  - Boleadeira (herois-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Boleadeira: propósito corpo a corpo → arremesso (o livro diz arma de arremesso)
  - Chakram (herois-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Espada Vespa (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Espada-Calibre (Arma de Fogo) (deuses-de-arton): ataque de Luta → Pontaria (arma de disparo)
  - Gládio (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Kimbata (herois-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Lança de Fogo (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Machado de Lenha (guia-de-npcs-and-dbs): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Mordida do Diabo (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Neko-te (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Pistola-Punhal (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Pistola-Punhal: o dano 1d6 do item é o modo corpo a corpo, então o propósito virou corpo a corpo (o modo arma de fogo segue na descrição)
  - Porrete (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Presa de Serpente (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Shuriken (ameacas-de-arton): ataque de Luta → Pontaria (arma de arremesso)
  - Shuriken (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)
  - Tai-Tai (herois-de-arton): ataque de Luta → Pontaria (arma de disparo)
  - Tetsubo (ameacas-de-arton): dano agora soma o atributo padrão (Força, ou Destreza com acuidade)

### 1.9.3-c11: Correções

### Efeitos vazios
Dos 318 efeitos sem nenhuma mudança, 282 são **opções da janela de uso** (aprimoramentos de magia, "+1 PM para...", lembretes que vão para o chat). Elas funcionam assim mesmo: o próprio sistema tem 302 efeitos desse tipo. Outros 12 são condições (Enjoado, Lento etc.) que funcionam pelo ícone de status. Ficaram como estavam.
Sobraram 18 efeitos passivos e vazios. Os que ficavam no próprio personagem sem fazer nada foram corrigidos ou apagados:

**Viraram condição do sistema:**
- Bolor Hemorrágico: efeito vazio → condição Sangrando (aplicada no alvo)
- Fumaça Onírica: efeito vazio → condição Fascinado (aplicada no alvo)
- Gás Moroso: efeito vazio → condição Vulnerável (aplicada no alvo)

**Marcador para o alvo:**
- Seiva Necrótica: o efeito ficava no próprio personagem sem fazer nada. Agora é um marcador para pôr no alvo, com o lembrete da perda de vida.

**Viraram opção de uso:**
- Bênção Fortalecedora: agora aparece como opção quando você lança Bênção, com o lembrete dos PV temporários.
- Armadura do Julgamento: "Refletir Pecados" tinha custo de 2 PM mas não era efeito de uso, então nunca aparecia. Agora aparece, com o texto do efeito.

**Efeito que liga e desliga:**
- Raízes Curativas: efeito desligado com +1d4 em testes de resistência, para ligar quando comer o prato.

**Apagados:**
- Golpe do Predador ("Golpe do Predador"): as condições Sangrando d8/d10/d12 do mesmo poder já fazem o trabalho.
- Banquete de Canceronte ("Banquete de Canceronte"): cópia vazia do efeito de mesmo nome que funciona.
- Especiarias Picantes ("Especiarias Picantes"): era só o nome; o +1d4 vale para um teste à escolha entre quatro perícias, e fica manual.
- Ervas Aromáticas ("Ervas Aromáticas"): idem, um teste à escolha entre Misticismo, Ofício, Percepção ou Vontade.
- Pedagogia Mágica ("Pedagogia Mágica"): o poder age nos alunos, não no personagem; o efeito ficava desligado e sem nada.
- Asas Dracônicas ("Novo Efeito"): efeito sem nome ("Novo Efeito") esquecido ao lado do que dá o voo.

Os que sobraram (Canalizar Profanado, Proteção Fúngica, Marcar Inimigo, Força da Natureza, Terror dos Injustos) não vão para o dono do item. São marcadores para pôr no alvo e foram mantidos.

### Raças
- Vampiro: 5 habilidades concedidas apontavam para o mundo do autor; agora apontam para o módulo.
- Nagah (Macho): 4 habilidades concedidas apontavam para o mundo do autor; agora apontam para o módulo.
- Na prática, escolher essas raças não entregava nenhuma habilidade racial.

### 1.9.3-c10: Correções

Revisão do compêndio Guia de Deuses Menores contra o PDF do livro. Os 60 poderes concedidos do pack correspondem aos 60 deuses do livro (nenhum faltando, nenhum sobrando). O resumo está em `Guia_de_Deuses_Menores_Mecanicas.md`.

### Regras diferentes do livro
- Espadachim Divino: o bônus é no **multiplicador de crítico**, não na margem de ameaça (pág. 5).
- Arsenal do Oceano: faltava o +1 em testes de ataque com tridente (pág. 46).
- Chamado da Colmeia: o enxame é **Grande**, não Médio (pág. 8).
- Despertar do Gigante: a ativação é ação de **movimento**, não padrão (pág. 46).
- Revoada de Texugos: a ativação é ação de **movimento**, não padrão (pág. 48).
- Olhar Atordoante: quem já tem a habilidade passa a afetar **criaturas a sua escolha em alcance curto** (o pack dizia que o alcance aumentava um passo) (pág. 19).
- Pé na Estrada: faltava a imunidade a imóvel e lento (pág. 31).
- Canção dos Mares: quem já tem a habilidade também pode escolher **outras** magias da lista (pág. 9).
- Pureza Corporal: o poder **ensina** Purificação; o –1 PM é só para quem aprender de novo (pág. 13).
- Armas e Espólios: texto completado como no livro (pág. 18).
- Poder da Amizade: o livro chama de "amigo de fé", não "melhor amigo" (pág. 9).
- Toque Pestilento: erro de digitação.
- Fisgar Corações: erro de digitação.
- Sono Reparador: texto como no livro.

### Efeitos
- Espadachim Divino: o efeito reduzia a margem de ameaça (criticoM –1); agora soma +1 no multiplicador (criticoX +1).
- Arsenal do Oceano: efeito ganhou +1 no ataque, junto da margem de ameaça.
- Ginete Altivo: efeito se chamava "Ginete Ativo".
- Manha da Cidade: o bônus usava min(1, Sab), que nunca passava de +1. Agora é max(1, Sab), "Sabedoria, mínimo 1".

### Ativação e custo em PM (como o livro descreve)
- Despertar do Gigante: action/3 PM → move/3 PM
- Revoada de Texugos: action/3 PM → move/3 PM
- Conjurar Cristal: passive/3 PM → move/3 PM
- Bênção do Frio: action/None PM → passive/0 PM
- Bolha Hídrica: passive/2 PM → reaction/2 PM
- Casco de Tartaruga: passive/2 PM → reaction/2 PM
- Furacão de Lâminas: passive/2 PM → reaction/2 PM
- Ego: passive/0 PM → passive/1 PM
- Inspiração Concedida: passive/0 PM → passive/2 PM
- Investida Tempestade: passive/0 PM → passive/2 PM
- Jogada Decisiva: passive/None PM → passive/1 PM

### Deus do poder (subtipo)
- Revoada de Texugos tinha `system.pericias.perc.bonus` no lugar do deus; agora é Tukala, a Deusa dos Texugos Alados.
- Hippion e Inghlblhpholstgt ganharam o epíteto, como os outros deuses. Inghlblhpholstgt volta a ser escrito como no Guia de Deuses Menores (o Guia de NPCs escreve "Inghlblhpholtsgt"; a c9 tinha seguido o Guia de NPCs).
- Espaços duplos removidos em 10 subtipos.

### Páginas
- Dom de Armadilheiro: Guia de Deuses Menores (pág. 13) → pág. 14
- Fisgar Corações: Guia de Deuses Menores (pág. 28) → pág. 29
- Ginete Altivo: Guia de Deuses Menores (pág. 28) → pág. 25
- Na Ponta da Língua: Guia de Deuses Menores (pág. 28) → pág. 20
- Poder da Amizade: Guia de Deuses Menores (pág. 8) → pág. 9

### Texto
- 18 descrições do módulo inteiro terminavam com um "e" solto, que é o símbolo de fim de texto dos livros copiado do PDF. Removido.

### 1.9.3-c9: Correções

Revisão do compêndio Guia de NPC's & DB's (parte do Guia de NPCs) contra o PDF do livro. O resumo das mecânicas está em `Guia_de_NPCs_Mecanicas.md`.

### Itens removidos (já existiam em outro lugar)
- Investida da Tempestade: é o poder concedido de Benthos; já está em Guia de Deuses Menores como "Investida Tempestade" (subtipo Benthos). A cópia daqui tinha subtipo "Barba Branca", que não é um deus.
- Liberdade Irrestrita: o sistema Tormenta20 1.5.015 já traz este poder (poderes > concedido > Libertadora), com a mesma fonte.
- Cajado de Batalha: o sistema Tormenta20 1.5.015 já traz esta arma (equipamentos > armas marciais), com a mesma fonte.

### Itens do Guia de NPCs corrigidos
- Carthalkan: o nome no livro é "Carthalkan, a Lâmina Cristalina" e a fonte é o Guia de NPCs (pág. 45), não o Jogo do Ano (pág. 148), que não tem esse item.
- Serpentes Dracônicas: fonte preenchida (Guia de NPCs, pág. 25, Irmãs da Nova Escama). É um "Poder de Arcanista": o tipo passou de habilidade de classe para poder de classe, como os poderes de arcanista do sistema.
- Pistola-Tambor: preço T$ 250 → T$ 2.100 (pág. 19) e nome com hífen, como no livro.
- Machado de Lenha: preço T$ 0 → T$ 15 (pág. 69).
- Bordão da Fé → "Báculo da Fé", o nome usado no livro (pág. 69, ficha do alto sacerdote).
- Batina Consagrada: conta como manto eclesiástico **aprimorado**, então Religião +1 → +2. Novo efeito desligado "RD 5" para ligar quando quem veste é devoto do deus da batina.
- Armadura de Khalmyr: a penalidade –3 da ficha já conta o "sob medida" (completa –5, sob medida reduz 2). Os efeitos "Ajustada" (–1) e "Sob medida" (–2) somavam mais –3 de penalidade no personagem (–6 no total). Foram removidos.
- Avir: é um montante maciço, então o crítico passa de x2 para x3; proficiência exótica → marcial (montante é arma marcial; o livro não diz que Avir é exótica).
- Anel da Felicidade de Vallen: tinha um efeito vazio chamado "Anel Refletor", copiado de outro item. Removido. A cura acelerada 10 continua manual (o sistema não tem campo para ela).
- Coroa de Allihanna: o efeito dava For +3 e Con +3, mas faltava a redução de dano 20. Adicionada.
- Gemas Eternas: adicionado +1 PM por nível ao efeito (Car +2 e Defesa +5 já estavam). O +2 na CD de magias arcanas continua manual.
- Punhal Escarlate, Braceletes das Escamas e Face Dracônica: o quadro "As Obras das Irmãs" (pág. 26) diz que os poderes só funcionam com devotos de Kallyadranoch. A frase foi acrescentada à descrição.

### Achados no caminho
- Salto Anurídeo (Guia de Deuses Menores): o subtipo estava "Inghlblhpholstgt"; o nome do deus no Guia de NPCs é "Inghlblhpholtsgt".
- Penalidade de armadura: no sistema, um efeito que soma –1 em `defesa.pda` piora a penalidade (ela é negativa). Os efeitos "Ajustada"/"Sob medida" faziam o contrário do que deviam. Agora a melhoria entra direto na penalidade da ficha: Armadura das Sombras Profundas –2 → 0, Cota da Serpente Marinha –2 → –1. Grilhão de Descrença tinha penalidade **+5** (bônus) e a Reforçada somava +1; agora é –6 (completa –5, reforçada –1).
- Link quebrado (apontava para o mundo do autor) corrigido em Ábaco.
- Link quebrado (apontava para o mundo do autor) corrigido em Natureza Vegetal.
- Link quebrado (apontava para o mundo do autor) corrigido em Magias (Usurpador).
- Link quebrado (apontava para o mundo do autor) corrigido em Fisgar Corações.

### Conferidos e sem mudança
Armadura de Crânio Negro, Artefato de Cross, Caminho da Mão Vazia, Coroa Imperial, Kum'shrak, Presuntador, Punhal Escarlate (preço e dano), Braceletes das Escamas e Face Dracônica (preços).

### 1.9.3-c8: Correções

### Efeitos novos em itens que não tinham nenhum
Li os 102 itens cuja descrição dá um bônus e que não tinham efeito. Criei 27 efeitos em 24 itens, só onde o bônus é fixo ou fácil de ligar e desligar:
- **Sempre ligados:**
  - Visão no escuro e imunidades de Criatura Artificial, Híbrido Mecânico e Natureza Esquelética.
  - +2 em Ofício (armeiro) da Metalurgia Hobgoblin.
  - +20 PM do Fragmento de Filactério.
  - RD 5 dos Braceletes das Escamas e da Resiliência Sombria.
  - Percepção às cegas do Demônio de Areia: Serpente.
  - Honra Inabalável (soma Sabedoria nos PV e dá imunidade a medo).
  - Coração de Pedra (+1 PV por nível e imunidade a petrificação).
  - Espiritualista (+1 PM por nível ímpar).
  - Herança de Vitalia (+5 PV por patamar).
  - Ocarina (+2 em Atuação).
- **Com escolha:** Elemental, Aspecto de Kallyadranoch, Comunhão Suprema e Tabu usam `???` no lugar do tipo ou da perícia. Abra o efeito no personagem e troque o `???` pela escolha. Até isso ser feito, o sistema ignora o efeito.
- **Para ligar quando valer:**
  - Alabarda da Coragem e Varinha da Generosidade, para quem é devoto.
  - Ushultt, quando o aliado está perto.
  - Fofo (Iniciante, Veterano e Mestre).
  - Ocarina, no caso de bardo.
- **Efeito de uso:**
  - Revoada de Texugos dá +2 em dano corpo a corpo e na Defesa até o fim da cena.
  - Armas da Selvageria dá +2 de dano ao atacar.
- Os outros itens da lista ficaram sem efeito automático porque o bônus depende de situação, alvo, rolagem ou escolha que o sistema não acompanha. Por exemplo: Lógica Alcoólica, Júbilo na Dor, Escudo do Grifo contra ataques à distância e bônus que vão para aliados ou parceiros. Eles estão listados no arquivo de revisão.

### 1.9.3-c7: Correções

### Efeitos quebrados
Conferi as 2.459 mudanças de efeito contra os campos que o sistema Tormenta20 1.5.015 realmente lê.
- **21 chaves ou valores corrigidos:**
  - `defesa` → `system.attributes.defesa.bonus`: Escudo de Couro, Tatuagem Mística, Tornar-se Sombra, Conforto do Aço, Escudeiro Aprendiz e Meditação Autoafirmativa. Antes o bônus não entrava em lugar nenhum.
  - `passo` → `passos`: Machado Lamnoriano e Arremesso Violento.
  - `@pericia` → `roll`: Lupa, Bússola, Mapa e Mochila Discreta.
  - Expurgo Sagrado: chave `@Golpe Divino#dano` (faltava o @) e +1 dado no lugar de 1d20.
  - Vitalidade das Fadas (4 versões): `pv.total` não existe; agora é `pv.bonus.total`.
  - Acelerar Sacrário: muda a execução para movimento pelo campo que o sistema usa.
  - Patuá (RD 2) e Arsenal do Deserto (+2 de dano) estavam com o valor vazio.
  - Passo Vampírico: o deslocamento de escalada recebia um texto em vez de número. Agora é 9m + 3m, igual ao deslocamento.
- **41 efeitos de condição vazios viraram condições reais do sistema.** Exemplos: Cego e Surdo do Lutar Sujo, Paralisado do Golpe Paralisante e Abalado da Fúria Aterrorizante. Antes eram só um nome sem nenhuma penalidade. Agora trazem o ícone, as penalidades e os efeitos ligados da condição. Os que eram passados para o próprio dono do poder, como o Golpe Paralisante deixando o personagem "Paralisado", agora vão só para o alvo.
  - Sensibilidade a Luz e Sensibilidade ao Sol ficam no personagem, desligadas. É só ligar quando estiver exposto à luz.
- Sede Sanguinária tinha por engano um efeito copiado de Rigidez Selvagem, que foi removido.

### 1.9.3-c6: Correções

### Páginas da Dragão Brasil #199
- Os 128 itens de Miragem, Místico e Samurai (classes, poderes, Demônios da Areia, Manifestações Elementais, Controlar Ar e Wakizashi) agora trazem a página da revista, de 78 a 94, conferida no PDF.

### 1.9.3-c5: Correções

### Fontes (livro e página)
- **62 itens sem fonte** agora têm livro e página, conferidos nos PDFs: poderes das distinções Dançarina de Marah, Dracomante Real, Gigante Furioso e Poses de Combate; itens dos avatares de Deuses de Arton; escudos e esotéricos específicos de Heróis de Arton; habilidades do Minauro e do Finntroll; Montaria: Bulette; Chassi Dourado (Deuses de Arton, p. 279); entre outros.
- **22 fontes erradas ou incompletas corrigidas:**
  - Dente do Leviatã, Inoculadora e Exploradora apontavam para o Tormenta20 Jogo do Ano. São itens de avatar de Deuses de Arton (p. 199, 203 e 223).
  - 10 vestimentas religiosas estavam sem página (Deuses de Arton, p. 49 e 51).
  - 5 itens de origem do Atlas tinham o nome da origem no lugar da fonte, por exemplo "Barão Arruinado". Agora: Atlas de Arton, p. 471 e 472.
  - Treinamento Defensivo dizia Ameaças de Arton, mas é de Heróis de Arton, p. 21.
  - Florescer Feérico, Valentia Inata e Rocha Furiosa estavam com a página faltando ou mal escrita.
- **338 fontes padronizadas** no formato `T20 - <Livro> (pág. N)`, `Dragão Brasil #N (pág. N)`, `Guia de Deuses Menores (pág. N)` e `Guia de NPCs (pág. N)`. Antes havia mais de 20 grafias diferentes, como "Herois de Arton. Pg 21", "Heróis de Arton, pg. 21", "DB#220, Pag 74" e "Deusesde Arton".
- Ficou sem fonte só **Serpentes Dracônicas** (Guia de NPCs), porque o texto não aparece em nenhum dos PDFs disponíveis.
- Os 128 itens da Dragão Brasil #199 (Miragem, Místico e Samurai) seguem sem página.

### 1.9.3-c4: Correções

### Imagens do imgur agora vêm no módulo
- As 70 imagens que estavam hospedadas no imgur foram baixadas para `assets/imgur/` (mesmo nome de arquivo do imgur).
- As 559 referências (ícones de 463 itens e dos seus efeitos) agora apontam para `modules/suplementos-de-arton-corrigido/assets/imgur/...`. Nenhum link externo de imagem sobrou.
- Importante: a pasta do módulo dentro de `Data/modules` precisa se chamar exatamente `suplementos-de-arton-corrigido`, senão os ícones não carregam.
- Itens já importados para um mundo antes desta versão continuam com o link antigo do imgur; reimporte do compêndio para trocar.

### 1.9.3-c3: Correções

### Descrições vazias (69 itens)
- **46 raças** (Ameaças de Arton, Heróis de Arton e o Vampiro da DB #220): a descrição agora mostra os atributos e cada habilidade racial com o texto do próprio compêndio e link para o item.
- **21 classes** (Frade, Treinador, Melhor Amigo, as 14 variantes de Heróis, Miragem, Místico e Samurai): resumo com PV, PM, perícias, proficiências, progressão e habilidades de classe, tirado dos resumos de mecânicas dos livros. No fim de cada uma, um aviso de que o texto completo está no livro.
- **2 armas de distinção**: Garrafa da Felicidade (Mestre Bêbado) e Rocha Furiosa (Gigante Furioso).
- Essas 69 entradas também ganharam a fonte (livro e página quando deu para deduzir pelas habilidades).
- Observação: no Foundry v13, a ficha de raça e de classe não tem aba de descrição. O texto aparece ao expandir o item na ficha do personagem e no cartão do chat.

### 1.9.3-c2: Correções

### Id próprio
- O módulo agora é `suplementos-de-arton-corrigido` (título "Suplementos de Arton (Corrigido)"). Os links internos foram trocados para o novo id. A pasta dentro de `Data/modules` precisa ter exatamente esse nome.
- O module.json declara a flag `t20-toolkit.suplementos`, que o t20-toolkits lê para reconhecer este módulo (não é dependência).
- Pode ficar instalado junto com o original sem conflito, mas os itens vão aparecer em dobro se os dois estiverem ativos.

### Duplicatas removidas (22)
- Poderes concedidos que estavam copiados em mais de uma pasta de Deuses de Arton: Terror Profundo (3 cópias), Imolação Sagrada, Alimentar-se do Pavor, O Dobro ou Nada, Alma de Mudança, Companheiro Celeste, Jurista Divino, Magia Piedosa, O Sol que nos Aquece. Ficou a cópia mais completa (com o texto "[Magia]" correto em Imolação Sagrada e execução "passiva").
- Duque e Provocação Ousada estavam duas vezes em Heróis de Arton.
- Vestuário religioso (Carcaça, Garras e Penas do Predador Primal, Hábito Monástico, Hábito Sacerdotal, Manto de Alto Sacerdote, Piercing de Umbigo, Sandálias, Tonsura, Túnica do Virtuoso) estava em Deuses e em Heróis. Ficou só em Deuses de Arton, que é o livro de origem, com a fonte corrigida (antes dizia "Ameaças de Arton"). Carcaça e Penas ganharam o efeito da cópia de Heróis, desligado por padrão porque só vale em forma selvagem. Tonsura recebeu o preço T$ 3.
- Referências às cópias removidas foram redirecionadas para a cópia mantida.

### Renomeados (itens diferentes com o mesmo nome)
- Evasão / Evasão Aprimorada → "(Ventanista)", "(Seteiro)", "(Miragem)".
- Arma Natural Hábil (Minotauro) que estava na pasta Trog → Arma Natural Hábil (Trog).
- Lupa do Atlas → Lupa (Assistente Forense) (é diferente da Lupa de Heróis).
- Medo de Altura do Ceratops: subtipo corrigido de Centauro para Ceratops.

### Mantidos de propósito
- Habilidades raciais com o mesmo nome em várias raças (Faro, Mordida, Garras, Chifres, Sentidos Selvagens etc.): cada raça tem a sua versão.
- Itens com o mesmo nome mas regras diferentes: Boticário (origem × distinção), Presente dos Deuses e Punição Divina (clérigo × Sumo-Sacerdote), Magia Performática (arcanista × bardo), Asas, Veloz e Táticas de Matilha (truques do Melhor Amigo × raças/distinções), Natureza Vegetal, Inimigo dos Deuses, Senhor dos Céus, Arsenal do Oceano.

### 1.9.3-c1: Correções

### Efeitos
- Lança da Dominação: `Ataque`/`Dano` → `ataque`/`dano` (antes não aplicava).
- Espada Monástica: inscrituras formidável/magnífica com ataque e dano explícitos.
- Alfange Dourado: efeitos renomeados para T$ 10/100/500/1.000 (como no livro); ataque +2..+5 somando a anulação da penalidade de –2, dano +2..+5 (antes somava a anulação também no dano).
- Bola de Fogo Flamejante: "Sob o sol" agora soma no dano; descrição preenchida.
- Barragem de Golpes: só no dano (antes ia para ataque e dano). Exército de um Grupo Só: só no ataque.
- Freira: passa a treinar Cura.
- Elmo Leve/Elmo Pesado: `init` → `inic` (Iniciativa) e "–2" → "-2".
- Luva de Falcoaria: `system.pericia` → `system.pericias`.
- Esquiva Sagaz: Reflexos como perícia, não atributo.
- Pistola-Punhal / Lança de Fogo: `system.criticoM/X` → `criticoM/X`.
- Montaria: Bulette: chaves com espaço corrigidas (deslocamento e escavação).
- Mudanças vazias removidas (Bênção Fortalecedora, Uyzrrak Da'ukthra "Sagrado").

### Classes
- As 20 classes receberam o texto e o número de perícias (antes vazios / 2 fixo).
- Melhor Amigo: PM por nível 100 → 0 (o melhor amigo não tem PM próprio).

### Links
- Natureza Vegetal, Protocolo Impecável, Rajada Divina: links apontavam para itens do mundo do autor; agora apontam para o compêndio.
- Evasão, Conjurar Mortos-Vivos: links para condições inexistentes viraram texto.

### Limpeza
- `ownership` e `lastModifiedBy` com ids de usuários do autor removidos; `compendiumSource` apontando para mundos do autor zerado.

### Pendente
- Condicionamento Especial (`???`), Expurgo Sagrado (`Golpe Divino#dano`), descrições vazias de raças/classes, imagens no imgur, duplicatas, fontes faltando.
