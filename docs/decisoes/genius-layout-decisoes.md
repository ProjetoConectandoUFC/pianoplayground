# Genius do Piano: tela inicial nova (26/10/2026)

Decisões aplicadas no código (pianoplayground/src):

- Fundo: Noite #002036 (tema sóbrio do Design System). O índigo #20274f do mockup não existe no DS.
- Tokens do DS adicionados como --cn-* em src/shared/ui/ui.css. Só o Genius usa; Tipográfico e Gelatina seguem com os tokens antigos.
- Moldura (barra, gaveta, botão de config) com tema sóbrio quando data-ui-jogo="genius": superfície marinho, destaque amarelo #fde31f, linhas celeste #62bfff, foco amarelo.
- Marca Conectando: mesmo tamanho (46px) nos três modos; o tamanho maior do mockup foi descartado.
- Piano: moldura azul-escuro #035386, teclas brancas creme #fcfaf1, pretas título #001320; demonstração amarela #fde31f. Toque do jogador: ver "Modos de jogo e cor do jogador" abaixo (antes coral #e34a39).
- Slider "Inclinação do piano" (gaveta > Aparência): 0% a 100%, mapeado para 0° a 70°. Padrão 75% (52,5°), que reproduz o mockup. Salvo em localStorage "genius-inclinacao"; quem tinha o interruptor antigo desligado começa em 0%.
- Faixa das mãos do topo desligada (MOSTRAR_FAIXA = false). As mãos ficaram no rodapé: src/assets/moldura/maos-rodape.png (912 × 276, branco); rodapé retirado em 16/11/2026 (ver abaixo).
- Rodapé das mãos (28/10/2026): 20px de folga do pé da tela (--maos-respiro em .genius-maos, genius.css). O contêiner cresce os mesmos 20px, então o traço não chega mais perto do piano.
- Laços do fundo: laco-esquerda.png (branco 20%) usado duas vezes. Espelhado no canto superior direito, na altura da tela; e menor (40vh), girado -90°, no canto inferior esquerdo, com os cortes do arquivo fora da tela. laco-direita.png saiu porque o desenho é recortado nas quatro bordas e o corte aparecia. Os amarelos não são usados.
- Pílula do estágio aparece acima do título já na tela inicial; mensagem de pronto: "Ouça a melodia e repita no teclado."

# Genius: modos de jogo e cor do jogador (04/11/2026, após testes in loco)

- Dois modos, trocados na gaveta > Partida > "Modo de jogo" (segmentado Fácil | Desafio). Trocar de modo zera a partida.
- Fácil é o modo inicial; o modo não é salvo entre execuções (o app sempre abre no fácil).
- Fácil: estágios com 2, 4 e 6 notas, tiradas do começo da versão de nível 3 de cada música já cadastrada (NOTAS_MODO_FACIL e resolveMelody(m, nivel, modo) em melodies.js). A última nota do trecho dura pelo menos 1,5 tempo.
- Ritmo como requisito só no DESAFIO (Game.setRitmoObrigatorio(modo === 'desafio'), chamado antes de cada rodada). No fácil, acertar as notas basta: a nota de ritmo aparece no cartão, mas não reprova. No desafio, nota de ritmo abaixo de 40 reprova ("Ritmo inconsistente demais."), como antes.
- Entre estágios (fácil e desafio): cartão "Estágio N conquistado!" com o botão "Próximo estágio →". Um avanço automático sem cartão (só 0,7 s + contagem) foi testado no fácil em 04/11/2026 e REVERTIDO no mesmo dia: a equipe achou a passagem abrupta demais.
- Desafio: o funcionamento anterior (versões de cada nível, com os brindes).
- Fácil não tem brindes: a etiqueta do resultado diz "Modo fácil".
- Ao vencer o estágio 3 do fácil: "Modo fácil concluído!", confete, botão principal "Avançar para o modo desafio →" e secundário "Jogar o fácil de novo". O desafio começa no estágio 1 com a mesma música do fácil.
- Pílula mostra o modo: "Fácil · Estágio 1 de 3" / "Desafio · Estágio 1 de 3".
- Cor da resposta do jogador: padrão turquesa #24C0C0 (o ciano das cores padrão do Gelatina). Gaveta > Aparência > "Cor da resposta do jogador": 7 amostras (rosa, turquesa, céu, rosa antigo, laranja, azul médio, roxo), sem roda de cores. Salva em localStorage "genius-cor-jogador". Vai para --player (tecla, partículas) e --player-tinta (letra do teclado sobre a tecla: tinta nas claras, creme em azul médio e roxo). Borda da tecla = a cor 20% mais escura (color-mix).

## Banco de melodias

- 04/11/2026: "Tubarão" (id jaws) retirada a pedido da equipe. Restam 28 melodias em melodies.js.
- 02/12/2026, revisão de popularidade para o público do evento (brasileiro, todas as idades):
  - Retiradas a pedido da equipe: "Final Fantasy Victory" (ff-fanfare), "Wii Sports" (wii-sports) e "Harry Potter (Hedwig)" (harry-potter). Restam 25 melodias.
  - Reescritas para serem reconhecidas nas primeiras notas (as quatro estavam como "suspeitas" desde a auditoria de 19/08):
    - James Bond: o arpejo de Mi menor virou o riff da guitarra, Mi-Fá#-Fá#-Fá#-Fá#-Mi-Mi-Mi e a resposta Mi-Sol-Sol-Sol-Sol.
    - Ghostbusters: o riff de abertura, em Ré, Ré-Ré-Fá#-Ré-Mi-Dó-Ré, com a resposta Ré-Ré-Ré-Ré-Dó-Mi-Ré.
    - Pokémon, agora "Pokémon (abertura)": o começo da abertura do anime ("Eu quero ser o melhor, o melhor que já houve"), em Fá, Lá-Lá-Lá-Lá-Lá-Sol-Mi-Dó e Dó-Lá-Lá-Sol-Fá-Sol. Antes era um arpejo que não correspondia a nenhum trecho conhecido.
    - Indiana Jones: as três frases da Marcha dos Caçadores (em Dó, Mi-Fá-Sol-Dó, Ré-Mi-Fá, Sol-Lá-Si-Fá), transpostas para Sol maior para a terceira frase caber no teclado (nota mais aguda Dó5). Antes parava na primeira frase e repetia a subida.
  - Fonte das notas: páginas de partitura em letras do pianoletternotes.blogspot.com para James Bond, Ghostbusters e Pokémon. A página do Indiana Jones mostrava outro trecho, então a melodia principal da marcha foi escrita sem fonte confirmada; vale alguém da equipe tocar de ouvido.
  - Efeito no desafio: o estágio 3 dessas quatro ficou com 11 a 14 notas (as outras músicas vão até 10). As bolinhas de progresso cabem numa linha em 1280x720.
  - Conferido no navegador: Pokémon e Ghostbusters vencidos nos três estágios do desafio tocando as notas escritas. tsc e build sem erros. O som das novas transcrições não foi ouvido (teste sem som).
- 02/12/2026, pente-fino de reconhecimento e músicas atuais:
  - Incluída "APT. (ROSÉ e Bruno Mars)" (id apt): o refrão "apateu", Ré# e Dó alternados com o ritmo da música (3, 6 e 9 notas). Fonte: pianoletternotes.blogspot.com. São 26 melodias.
  - "Dai Dai" (Shakira e Burna Boy) NÃO entrou: não havia partitura gratuita com as notas legíveis (a da Super Simple Piano só carrega por script; as edições com a melodia são pagas). Para incluir, alguém da equipe precisa transcrever de ouvido ou comprar a partitura.
  - Revisadas contra as partituras em letras do pianoletternotes.blogspot.com:
    - Star Wars: o nível 3 vai até a segunda descida para o Dó agudo (antes parava no Ré).
    - Pantera Cor-de-Rosa: faltava o Fá# de "Ré#-Mi, Fá#-Sol"; o nível 3 termina na resposta Mi-Sol-Si-Lá#.
    - Stranger Things: o arpejo repete o Si do alto antes de descer.
    - Dancing Queen: o refrão "You can dance, you can jive" (Dó#-Si-Si-Si duas vezes e Dó#-Lá), uma oitava abaixo.
    - Golden: a versão antiga não batia com a música; agora é o trecho que se repete (Lá-Lá-Si-Si-Si-Lá-Sol-Lá).
    - POP/STARS: a terceira nota do refrão é Lá# (estava Lá).
    - PoPiPo: Dó-Dó-Dó-Ré-Sol-Ré duas vezes (antes alternava Dó e Sol).
    - In The End: o riff sobe da tônica para a quinta (Ré#-Lá#-Lá#-Fá#-Fá...); antes descia. Ficou no tom original.
  - Smoke on the Water: entrou a terceira frase do riff (Sol-Sib-Dó, Sol-Sib-Réb-Dó, Sol-Sib-Dó, Sib-Sol). Melodia conhecida, sem fonte nova.
  - Conferidas e mantidas: Mario, Tetris, Marcha Imperial, Piratas, Missão Impossível, Game of Thrones, Simpsons, Seven Nation Army, Smells Like Teen Spirit, e as quatro reescritas antes neste dia.
  - Sem confirmação, mantidas como estavam: Hakuna Matata, The Fate of Ophelia e Perry. As partituras achadas não deixavam ver qual linha era a melodia. Alguém da equipe precisa tocar de ouvido.
  - Conferido no navegador: APT. vencida nos três estágios do desafio (3, 6 e 9 bolinhas). Todas as notas dentro do teclado (Dó3 a Dó5). tsc e build sem erros. O som não foi ouvido.
- 07/12/2026, regra do trecho e gêneros novos:
  - (Substituída em 09/12/2026: agora vale refrão ou riff, o que for mais tocado. Ver "Revisão de reconhecimento".)
  - REGRA: o trecho de cada música é a melodia CANTADA do refrão (ou do verso que o público canta junto). Riff de instrumento, introdução de sanfona, sample de piano ou linha de baixo não valem, porque o público não reconhece. Refrão só falado, sem altura definida, tira a música da lista.
  - Motivo: o objetivo da semana é uma lista reconhecível e atual. A classificação por gênero mostrou que o banco não tinha nenhuma música brasileira, nenhum rap e nenhum forró (filme dominava, com 8 das 26).
  - Escolhidas pela equipe: rap (AmarElo, Gangsta's Paradise, Lose Yourself, Negro Drama, Still D.R.E.) e forró (Asa Branca, Tá Rocheda, Esperando na Janela).
  - Incluídas (28 melodias):
    - "Asa Branca (Luiz Gonzaga)" (id asa-branca): a voz de "Quando olhei a terra ardendo", em Dó (60 a 67), 5, 8 e 10 notas. Fonte: melodia em código Arduino (wokwi.com/projects/394015579440961537), conferida de memória. A introdução da sanfona é outro desenho e ficou de fora.
    - "Gangsta's Paradise (Coolio)" (id gangstas-paradise): o refrão cantado por L.V., em Dó menor (60 a 65), 5, 8 e 12 notas. Fonte: pianoletternotes.blogspot.com.
  - Cortadas pela regra (o refrão é falado e o que se reconhece é o instrumento): Lose Yourself, Negro Drama e Still D.R.E.
  - Pendentes, sem fonte aberta com as notas da voz (alguém da equipe precisa tirar de ouvido): AmarElo ("Ano passado eu morri, mas esse ano eu não morro") e Tá Rocheda (o refrão).
  - Esperando na Janela: as fontes (cifrasstudio.blogspot.com e gotabs.com) dão as notas sem ritmo e discordam numa nota. O refrão "Por isso eu vou na casa dela" abre com cinco Sol seguidos, então o modo fácil (2, 4 e 6 notas) não identifica a música. Ficou de fora até a equipe decidir o trecho e conferir de ouvido.
  - Conferido no navegador: as duas aparecem em "Escolher melodia" e a partida começa com Asa Branca. tsc e build sem erros. O som não foi ouvido.
- 07/12/2026, pop atual e rap (pedido da equipe). São 31 melodias:
  - "See You Again (Wiz Khalifa e Charlie Puth)" (id see-you-again): refrão "It's been a long day without you, my friend", em Sol, 5, 8 e 10 notas. Fonte: pianoletternotes.blogspot.com, conferida sílaba por nota.
  - "Girl Like Me (PinkPantheress)" (id girl-like-me): o gancho "let it all go" e o começo da linha seguinte, em Fá# menor, 4, 8 e 12 notas. Fonte: pianoletternotes.blogspot.com, tom no Hooktheory. A segunda frase vinha harmonizada e foi tirada a voz de cima; conferir de ouvido.
  - "Manchild (Sabrina Carpenter)" (id manchild): refrão "Manchild, why you always running from your feelings", em Sol, 5, 8 e 12 notas. Fonte: pianoletternotes.blogspot.com, tom no Hooktheory. Usa só Sol, Lá e Si, então o ritmo é o que identifica; o nível 1 ganhou a 5ª nota da frase porque 4 não bastavam.
  - Conferido no navegador: as cinco novas aparecem na lista e o nome mais longo cabe na tela. tsc e build sem erros. O som não foi ouvido.
- 07/12/2026, busca de músicas brasileiras com a voz em fonte aberta:
  - Nenhuma de 2020 a 2026 tem as notas abertas (Cifra Melódica pede login; as outras são pagas ou só imagem). Para as atuais (Leão, Nosso Quadro, Evidências, Coração Cachorro, Tubarões), a equipe precisa tirar de ouvido.
  - Incluídas as seis achadas com fonte, a pedido da equipe. São 37 melodias:
    - "Ai Se Eu Te Pego (Michel Teló)" (id ai-se-eu-te-pego): "Nossa, nossa / Assim você me mata", em Sol, 4, 8 e 11 notas. Três fontes iguais.
    - "Cai, Cai, Balão" (id cai-cai-balao): a quadra inteira, em Dó, 4, 8 e 14 notas (14 para a frase terminar em "mão").
    - "Anunciação (Alceu Valença)" (id anunciacao): "Na bruma leve das paixões que vêm de dentro", em Sol, 4, 8 e 13 notas.
    - "Garota de Ipanema (Tom Jobim)" (id garota-de-ipanema): "Olha que coisa mais linda", em Fá, 5, 8 e 12 notas. Ritmo sincopado simplificado.
    - "Fico Assim Sem Você (Claudinho & Buchecha)" (id fico-assim-sem-voce): "Avião sem asa / fogueira sem brasa", em Ré, 5, 6 e 12 notas.
    - "Como É Grande o Meu Amor por Você (Roberto Carlos)" (id como-e-grande): o verso do título, em Dó, 4, 8 e 11 notas. Confiança média; conferir de ouvido primeiro.
  - Fontes: pianoletternotes.blogspot.com (Ai Se Eu Te Pego e Garota de Ipanema), notasparaflautadoce.blogspot.com e partiturascarlyevandro.wordpress.com. Fora as do pianoletternotes, o ritmo é estimado pela letra.
  - Conferido no navegador: as seis aparecem na lista e o nome mais longo (Roberto Carlos) cabe numa linha. Todas as notas entre 48 e 72 e cada nível começa como o anterior. tsc e build sem erros. O som não foi ouvido.
- 07/12/2026, segunda leva brasileira (pedido da equipe). Chegou a 51 melodias; ficou em 44 depois da retirada das cantigas:
  - Música popular, fonte principal joanir.com (blog aberto com cada nota embaixo da sílaba, o que dá alinhamento confiável; não marca duração, então o ritmo é estimado):
    - "Evidências (Chitãozinho & Xororó)" (id evidencias): o verso "Quando eu digo que deixei de te amar", 5, 8 e 11 notas. O refrão "E nessa loucura" abre com quatro notas iguais e ficou de fora.
    - "Aquarela (Toquinho)" (id aquarela): "Numa folha qualquer / eu desenho um sol", 5, 6 e 12 notas. Duas fontes (joanir e notasparaflautadoce).
    - "Anna Júlia (Los Hermanos)" (id anna-julia): o refrão "Oh, Anna Júlia" duas vezes, 5, 7 e 10 notas, 5 semitons abaixo.
    - "Liga pra Mim (Calcinha Preta)" (id liga-pra-mim): "Liga pra mim / eu tenho tantas coisas", 4, 8 e 11 notas.
    - "O Xote das Meninas (Luiz Gonzaga)" (id xote-das-meninas): "Ela só quer, só pensa em namorar", 4, 8 e 14 notas.
    - "Cheia de Charme (Guilherme Arantes)" (id cheia-de-charme): o refrão, 5, 6 e 12 notas.
    - "Sua Boca Mente (Zé Felipe e Ana Castela)" (id sua-boca-mente): o refrão "Quem só me fez chorar? Tu", 5, 8 e 14 notas. Única sertaneja atual com fonte aberta; o ano (2025) não foi conferido.
  - Cantigas de roda: entraram e foram RETIRADAS no mesmo dia, a pedido da equipe (não combinam com a proposta da lista, que é ser atual). Eram Ciranda Cirandinha, Atirei o Pau no Gato, O Sapo Não Lava o Pé, Peixe Vivo, Escravos de Jó, Pirulito Que Bate Bate e Marcha Soldado. Fontes, caso voltem: musicasflautadoceantonio.blogspot.com e o guia de flauta doce do cifravisual.com.br. Fica registrado que até 16 bolinhas cabem numa linha em 1280x720 (testado com Peixe Vivo).
  - Com a retirada, o banco fica com 44 melodias.
  - Ficaram de fora:
    - Velha Infância: as duas fontes discordam no salto do começo (sétima ou quinta). Conferir de ouvido.
    - Hino Nacional (ritmo confirmado no pianoletternotes): ficou para a equipe decidir, porque no jogo ele levaria vaia e tomate na derrota.
    - Com fonte, mas com ressalva: Borbulhas de Amor (Fagner), Ainda Bem, Vamos Fugir, Jura, Será, O Cravo Brigou com a Rosa.
    - Descartadas por abrir com muitas notas iguais: Meu Abrigo, Trem-Bala, É Tarde Demais, Morena Tropicana, Eu Sei Que Vou Te Amar.
    - Sem fonte aberta: Trem das Onze, Mas Que Nada, País Tropical, Tempo Perdido, Ilariê, Tema da Vitória, Sítio do Picapau Amarelo, Lepo Lepo, Baile de Favela, entre outras.
  - Conferido no navegador: as 7 de música popular aparecem na lista. tsc e build sem erros (também depois da retirada). O som não foi ouvido.

- 07/12/2026, revisão pelo relatório de reconhecimento e semelhança (estimativa, sem teste com público). Pedido da equipe. São 36 melodias:
  - Retiradas: Cai, Cai, Balão, Anunciação, O Xote das Meninas, Cheia de Charme, Como É Grande o Meu Amor por Você, James Bond, Indiana Jones, Game of Thrones e Tetris. Game of Thrones também estava na lista de "confirmar notas"; valeu a retirada.
  - Trocada: "Perry, o Ornitorrinco" saiu e entrou "Phineas e Ferb (abertura)" (id phineas-e-ferb), a abertura cantada ("São três meses de férias passam depressa" na dublagem; "There's a hundred and four days of summer vacation" no original), 5, 8 e 13 notas. Fonte: pianoletternotes.blogspot.com. A dublagem mantém a melodia; o encaixe das sílabas em português não foi conferido de ouvido. As primeiras notas são repetidas, então quem identifica é o ritmo.
  - Incluída: "Canal Mii (Wii)" (id mii-channel), a música do Canal Mii, baixada 2 semitons para Dó, 5, 8 e 14 notas. Fonte: pianoletternotes.blogspot.com (versões hard e fácil batem).
  - Reescritas para o trecho que o público canta:
    - APT.: a abertura do refrão, "Don't you want me like I want you, baby / Don't you need me", 5, 8 e 14 notas. Fontes: pianonotes.in, pianoenthalpy.com e pianoletternotes (ritmo). O reconhecimento firma em "want you, baby", no nível 3; no modo fácil depende do ritmo. As fontes dão o "apateu" como Sib-Dó (estava Ré#-Dó).
    - Pokémon (abertura): o refrão "Pokémon! Temos que pegar! / Só eu e você", começando no grito "Po-ké-mon", 5, 8 e 14 notas. Fontes: noobnotes.net e pianoletternotes. As 5 notas de "só eu e você" têm uma fonte só e ritmo estimado.
    - Ghostbusters: o gancho cantado "Who you gonna call? Ghostbusters!" e "If there's something weird", 5, 8 e 13 notas, em Si. Fonte única: sheets-geek.com (partitura da melodia com letra).
    - Super Mario Bros.: a partitura do tema Overworld com o ritmo certo (antes as notas eram todas de 1 tempo) e, no nível 3, a frase seguinte (Dó Sol Mi / Lá Si Sib Lá), 5, 7 e 14 notas. Fonte: pianoletternotes, alturas conferidas no noobnotes.
  - Conferida: Os Simpsons estava errada a partir da 8ª nota (Lá, Fá# e Sol uma oitava acima, tudo em semínimas). Corrigida para Dó Mi Fá# Lá Sol, Mi Dó Lá, Fá# Fá# Fá# Sol com o ritmo pontuado, 5, 8 e 12 notas. Fonte: pianoletternotes (versão hard).
  - Conferido no navegador: nenhuma retirada aparece na lista; Phineas e Ferb e Canal Mii aparecem; estágio 1 do Canal Mii vencido. Todas as 36 com notas entre 48 e 72 e cada nível começando como o anterior. tsc e build sem erros. O som não foi ouvido.


- 09/12/2026, incluída "Saria's Song (Zelda: Ocarina of Time)" (id sarias-song), a pedido da equipe. São 37 melodias:
  - Tema instrumental (Lost Woods), melodia principal em Fá lídio, só teclas brancas, uma oitava abaixo do original (53 a 64). 3, 6 e 11 notas: o desenho Fá-Lá-Si, ele repetido e a frase até o Ré. Os três cortes caem em fim de frase; o nível 1 tem 3 notas porque a 4ª e a 5ª já começam a repetição.
  - Fonte: pianoletternotes.blogspot.com (notas e ritmo); notas conferidas no stlocarina.com.
  - Conferido no navegador: aparece em "Escolher melodia" e na conferência; estágio 1 vencido. tsc e build sem erros. O som não foi ouvido.


## Botões do resultado e rodízio (04/11/2026)

- "Tentar a mesma música" (ação 'repetir'): mesma música, mesmo modo, a partir do estágio 1.
- "Nova partida" no modo desafio (ação 'rodizio') sempre volta ao modo fácil com outra música sorteada (pickRandomMelody evita a última). Vale para o cartão de campeão, para a derrota com brinde e para a derrota sem brinde.
- Fácil, derrota: principal "Tentar a mesma música", secundário "Nova música" (fica no fácil, música nova).
- Desafio, derrota sem brinde: principal "Tentar a mesma música", secundário "Nova partida" (rodízio).
- Desafio, derrota com brinde: principal "Nova partida" (rodízio), secundário "Tentar a mesma música".

## Som das notas do jogador (04/11/2026)

- Cada tecla tocada na vez do jogador soa com o mesmo timbre da demonstração (playNote), duração igual à da nota na demonstração. A nota errada também soa (420ms).
- Interruptor "Som das notas do jogador" na gaveta > Partida, ligado por padrão (Game.setPlayerSound). Desligar quando um sintetizador externo (GarageBand) já dá o som do teclado MIDI, para não dobrar.

## Modo tomate (04/11/2026)

- Interruptor "Modo tomate" na gaveta > Partida. Começa desligado a cada execução (não é salvo).
- Dispara em QUALQUER derrota com o modo ligado: nota errada, tempo esgotado ou ritmo irregular (este só existe no desafio). Antes só disparava com nota errada, e quem perdia por tempo/ritmo ficava sem tomate (corrigido 04/11/2026). game.js manda kind 'nota' | 'tempo' | 'ritmo', mais pos e total, no LOSE.
- Quantidade: 8 tomates se o erro for na primeira nota, caindo em linha reta até 2 na última (tomatoCount em renderer.js; TOMATES_MAX/MIN). Tempo esgotado conta a nota que faltou; ritmo irregular (melodia inteira tocada) dá 2. Com mais de 4, a saraivada fica mais rápida (170ms entre tomates) e as manchas menores (230 a 360px; até 4, 300 a 440px).
- Tomates voam do fundo da cena girando e crescendo até "bater na cara", com splat (playSplat) e tranco na tela. As manchas se espalham (cada uma procura distância das outras) e evitam o miolo, onde fica o cartão.
- Vaia da plateia: gravação real enviada pela equipe, src/assets/genius/vaia-plateia.mp3 (3 primeiros segundos do áudio original de 30 s, fade de 0,4 s no fim). Toca pelo MESMO AudioContext das notas (Web Audio: decodeAudioData + BufferSource), com o arquivo embutido no código via import "?inline" (base64). Antes tocava por um <audio> separado, que a política de autoplay podia bloquear (jogo só por MIDI ou comandado pelo telão) e a vaia sumia em algumas partidas (corrigido 04/11/2026). preloadBoo() decodifica no início de cada rodada (primeAudio) e ao ligar o modo; stopBoo() corta quando a rodada recomeça. Substitui o jingle de derrota.
- O cartão aparece 650ms depois do último tomate, com o título "Tomatada!" quando não há brinde. A tela é lavada (fade) quando a próxima rodada começa, ao voltar à tela inicial ou ao desligar o modo.
- Código: src/genius/tomates.js, estilos no fim de genius.css.

## Projeção (telão) do Genius (04/11/2026)

- Gaveta > seção "Projeção": o mesmo botão dos pianos (BotaoProjecao), "Abrir projeção em outra janela" / "Focar a janela de projeção". Usa openProjectionWindow (src/shared/projectionWindow.ts), então valem o duplo clique / F11 para tela cheia.
- Como o Genius é montado direto no DOM (não em React), o telão é um ESPELHO ao vivo do .genius-root (src/genius/espelho.js): MutationObserver aplica só a diferença (atributos, textos, nós que entram e saem), para as animações da cópia não recomeçarem. Jogo, som e MIDI continuam só na janela principal.
- O telão mostra palco, piano, contagem, cartões, tomates e confete; esconde o botão de configurações (visibility hidden, mantém o layout), o console do observador e a lista de melodias (.genius-projecao em genius.css). Copia os atributos do <html> (tema/variáveis) e a cor de fundo do <body>.
- Teclas apertadas com o telão em foco são repassadas para a janela principal (notas no modo Teclado, A abre a gaveta, ESC). Cliques nos botões do telão (ex.: "Tentar a mesma música") acionam o botão original.
- O telão fecha sozinho quando o Genius sai de cena.
- As partículas do toque (piano.js) passaram a ser posicionadas em % da camada, para caírem no lugar certo em telas de tamanho diferente.
- Testado com a principal em 1440×900 e o telão em 1920×1080.

## Aviso de processo (04/11/2026)

- Ao reenviar um arquivo para a pasta do computador, a ferramenta chegou a gravar a versão anterior de game.js e audio.js, o que deu tela branca (renderer.js importava funções que não existiam). Desde então: reenviar com nome de cópia novo e conferir byte a byte o arquivo no computador depois de gravar.

# Piano Gelatina e Tipográfico

- Fundo do tema claro: creme #FCFAF1 do DS (antes #F2F6FB), nos dois pianos e em --ui-ground do tema claro.
- Gelatina, cores padrão das notas (Dó a Si) = Cores de identidade do DS, na ordem do PDF: rosa #FF6776, turquesa #24C0C0, céu #3BB8FF, rosa antigo #DD6A75, laranja #D86F33, azul médio #4074B2, roxo #A740B2. Aplicadas uma vez a quem já tinha preferências salvas (flag coresIdentidadeV2); depois o painel manda.
- Laços do fundo (28/10/2026): mesma composição do Genius nos dois pianos, também na janela de projeção. Componente src/shared/ui/LacosFundo.tsx, CSS .ui-lacos em ui.css. Arquivos com opacidade cheia em src/assets/lacos/: laco-branco.png (tema escuro) e laco-azul.png (celeste #62BFFF, tema claro; antes #1666B0). Slider "Opacidade dos laços" na gaveta > Aparência, 0% a 100%, padrão 10% nos dois temas (antes 20%); campo lacosOpacidade nas configurações. Gelatina salva no localStorage e, pela flag lacosV2, quem tinha o valor da primeira versão volta uma vez para 10%. Tipográfico não guarda configurações entre sessões (como antes).
- No Gelatina, os laços da janela principal ficam fora do .gelatina-root (plano acima da barra) para passar por baixo da marca e do status; o palco principal ficou transparente (o fundo do tema já está no <body>).
- Com 10% e o celeste, as notas inativas do Tipográfico continuam legíveis sobre o laço.

# Catálogo de elementos gráficos

- Documento com imagens de todos os assets (em uso e guardados), ícones e fontes: https://claude.ai/artifact/FLYKc4B9F9oS6DEgQ3oEg5 (28/10/2026).
- Em uso: marca-azul, marca-branca, laco-esquerda (Genius), laco-branco e laco-azul (pianos), vaia-plateia.mp3 (modo tomate), 5 ícones SVG no código. Guardados sem aparecer: maos-rodape (desde 16/11/2026), faixas das mãos (ainda importadas, desligadas), logo-conectando azul/creme, laços amarelos, laco-direita, SVGs dos laços, onda-rodape, ufc, fundacao-cetrede, instituto-ufc-virtual.

## Laço de baixo à esquerda grudado no canto (09/11/2026)

- O laço girado do canto de baixo à esquerda aparecia cortado no pé: descia 17% abaixo da tela para esconder um raspão do traço na borda de baixo do arquivo, e a volta do laço saía da tela. Além disso, a posição não considerava que o arquivo (737 × 714) não é quadrado e gira em torno do centro.
- Agora a caixa girada encosta exatamente na borda esquerda e no pé da tela (left -1,61% e bottom +1,61% da altura do laço, a compensação do giro). Os traços que o arquivo corta saem pelas bordas da tela, como peça de canto, e o raspão que sobra no lado direito é imperceptível (a borda continua arredondada).
- Mesmo ajuste no Genius (.genius-laco-esq em genius.css) e nos pianos Tipográfico e Gelatina (.ui-laco-esq em ui.css, que vale também para o telão).
- Só encostar no canto não bastou: o arquivo (e o SVG original) é um recorte, com traços cortados nas bordas, e pequeno (40vh) parecia um pedaço solto. Entre três alternativas mostradas à equipe (como estava, maior no mesmo canto, sem girar no canto de cima), a escolhida foi a maior no mesmo canto: altura min(70vh, 60vw). O limite de 60vw evita que, em tela em pé, ele tome a largura toda e encoste no laço da direita.
- Conferido no Gelatina: canto exato (0 px) em tela larga (1280x720, laço com 70vh) e em pé (600x900, laço com 60vw). O Genius usa os mesmos valores, mas não foi visto no navegador.
## Texto centralizado e sem rodapé (16/11/2026)

- Pedido da equipe: o texto da tela um pouco mais centralizado e o rodapé apagado.
- Rodapé das mãos (maos-rodape.png, .genius-maos) retirado do markup (GeniusView.tsx) e do CSS. O arquivo continua em src/assets/moldura, guardado sem uso (LEIA-ME.md).
- Texto (pílula, título, mensagem, nome da melodia e botão): centralizado na altura livre entre a barra do topo e o piano (justify-content: center em .stage). Antes começava fixo a 11,6% da altura, colado no alto.
- Piano: sem o rodapé, a folga de baixo passou de 2,6vh para 7vh, para ele não descer até o pé da tela.
- Conferido no navegador: 1488x927 (texto de 210 a 429 px, centro igual ao da faixa livre, 68 a 571; piano termina a 65 px do pé), 1280x720 e 1920x1080, com o piano inteiro na tela. tsc e build sem erros.
- Telão: é espelho do mesmo markup com o mesmo CSS, então muda junto; não foi aberto lado a lado.

## Tamanho do piano (16/11/2026)

- Pedido da equipe: um deslizante para aumentar o piano. O mínimo é o tamanho de sempre e o máximo é o piano encostando nas bordas da tela.
- Deslizante "Tamanho do piano" na gaveta > Aparência, de 0% a 100%, padrão 0% (o piano como era). Guardado em localStorage (`genius-tamanho-piano`).
- Vai para o .genius-root como `--piano-tamanho` (0 a 1). No CSS, a largura do .piano vai de min(1500px, 100vw - 32px) (antes, fixo) até 100vw, e a folga de 16px dos lados do .piano-wrap some junto. As teclas são posicionadas em %, então acompanham. Como o piano inclina para trás pela borda de baixo, é essa borda (a mais larga) que encosta nos lados.
- Telão: a variável fica no .genius-root, que o espelho copia; lá, 100vw é a largura da janela do telão. Não foi aberto lado a lado.
- Conferido no navegador: em 1920x1080, 0% = piano de 210 a 1710 px (igual a antes), 50% = 105 a 1815, 100% = 0 a 1920. Em 1280x720 com o piano chapado (inclinação 0%) e 100%, o piano (414 a 670 px) não alcança o botão (termina em 335) e não há rolagem lateral.

## Indicação de fase: memorizar ou tocar (23/11/2026)

- Motivo: nos testes com o público, a frase pequena abaixo do título ("Ouça e veja a melodia…" / "Sua vez! Toque a melodia.") não bastava. Faltava saber quando era hora de memorizar e quando era hora de reproduzir.
- Faixa de fase no lugar do título, no mesmo tamanho, enquanto a rodada acontece: "Memorize" (ícone de olho) em amarelo, a cor das teclas da demonstração; "Sua vez!" (ícone de teclado) na cor da resposta do jogador. A virada para "Sua vez!" entra com um pulo e depois "respira" devagar enquanto a vez é dele. O título "Genius do Piano" volta na tela inicial e nos cartões.
- Contorno chapado de 8px no piano, na cor da fase (amarelo ou cor do jogador). A sombra de baixo desceu de 12px para 20px nessas fases, para continuar aparecendo por fora do contorno.
- Bolinhas de progresso, uma por nota (no máximo 10 no banco atual): na demonstração acendem em amarelo conforme a melodia toca; na vez do jogador começam vazias e acendem na cor dele a cada acerto. Na derrota por nota errada ou tempo esgotado, a bolinha de onde a sequência parou fica coral.
- Sinal sonoro "sua vez": duas notas curtas e agudas subindo (seno, timbre dos ticks da contagem), no instante em que a entrada abre (playSuaVez em audio.js). Não atrasa a entrada.
- Tocar durante a demonstração: a nota continua ignorada, mas agora a faixa "Memorize" balança, avisando que ainda não é a vez (evento 'cedo' em game.js).
- Mensagens abaixo da faixa: "Observe as teclas amarelas e ouça. Espere para tocar." e "Toque as mesmas notas, na mesma ordem."
- Código: data-fase="memorizar" | "tocar" no #app (renderer.js, mostrarFase/esconderFase); eventos 'progresso' e 'cedo' em game.js; estilos em genius.css (.fase, .fase-nota, #app[data-fase] .piano). O balanço alterna duas animações iguais com nomes diferentes, para reiniciar também no telão, que recebe só a classe final de cada mudança.
- Telão: o atributo e a faixa estão dentro do .genius-root, que o espelho copia. Conferido com o espelho num documento separado (fase, texto e bolinhas chegam); a janela do telão não foi aberta lado a lado.
- Conferido no navegador em 1440x900 e 1280x720 (fácil e desafio): fases, bolinhas, coral no erro e balanço. tsc e build sem erros. O sinal sonoro não foi ouvido (teste sem som).

### Ajustes da equipe no mesmo dia (23/11/2026)

- Contorno do piano na cor da fase: RETIRADO a pedido da equipe. O piano fica como antes nas duas fases.
- A faixa não substitui mais o título: "Genius do Piano" continua na tela e a faixa aparece logo abaixo dele. Substituir o título foi rejeitado. A faixa ficou um pouco menor que o título (4,8vh, antes 6,5vh) para os dois caberem acima do piano; em 1280x720 o texto termina a 390 px e o piano começa a 501 px.
- Pontuação (0 a 100) e estrelas saíram dos cartões de vitória (entre estágios, fim do fácil e campeão), junto com os rótulos "Maestro!", "Brilhante!" etc. Motivo: acertar as notas já vale para passar, então a nota entre os estágios não fazia sentido para o público. Os elementos #overlay-score e #overlay-stars continuam no markup, sempre ocultos. Novo texto entre estágios: "Você acertou todas as notas. No próximo estágio, a melodia fica mais longa." Em seguida, a pedido da equipe, o ritmo deixou de reprovar também no desafio: nos dois modos, acertar as notas basta (ritmoObrigatorio fica desligado em game.js; o renderer.js não chama mais setRitmoObrigatorio). Com isso a derrota "Ritmo inconsistente demais." e os tomates por ritmo não acontecem mais; continuam a nota errada e o tempo esgotado. Isso substitui a regra "Ritmo como requisito só no DESAFIO" de 04/11/2026.
- Prazo explícito da falha por inércia: o jogo já encerrava a rodada com "Tempo esgotado" (9 s para a primeira nota; depois, 4 vezes o intervalo da melodia mais 1,5 s, no mínimo 2,5 s), mas não avisava. Agora, na vez do jogador, uma barra na cor dele esvazia até o fim do prazo e o texto mostra os segundos: "8 s para a primeira nota, ou a rodada acaba" / "5 s para a próxima nota, ou a rodada acaba". O prazo recomeça a cada acerto. Nos 3 últimos segundos, barra e texto ficam coral. Evento 'prazo' em game.js (armWatchdog/clearWatchdog), barra por animação CSS com duração em --prazo-ms (alternando corre-a/corre-b para reiniciar também no telão), texto atualizado a cada 200 ms.
- Conferido no navegador em 1440x900 e 1280x720: título e faixa juntos, cartão de estágio sem pontuação, prazo recomeçando após o acerto, coral nos 3 últimos segundos e derrota por tempo esgotado. tsc e build sem erros. O telão não foi aberto lado a lado.

## Poppins em todo o texto do Genius (02/12/2026)

- Pedido da equipe: todo texto que o jogador vê no Genius em Poppins, como já era o título, as mensagens e os botões.
- Usavam IBM Plex Mono (pela variável --ui-mono): a pílula do estágio, as letras do teclado sobre as teclas, a etiqueta do cartão ("Modo fácil", "Brinde Nível 1"...), o status da barra do topo e os títulos, valores e rótulos da gaveta.
- Como foi feito: em :root[data-ui-jogo="genius"] (src/shared/ui/ui.css), --ui-mono passa a valer --ui-font (Poppins). Uma linha troca tudo e vale também no telão, que copia os atributos do <html>. Tipográfico e Gelatina continuam com a Plex Mono.
- Exceção: o console do observador (.debug-panel) segue monoespaçado, com a fonte escrita direto no CSS, para alinhar as linhas do registro. Ele não aparece para o jogador.
- Conferido no navegador: com a gaveta aberta, os 72 elementos com texto visíveis no Genius (fora o console) estão em Poppins. tsc e build sem erros.

## Avanço automático e configurações sempre à mão (07/12/2026)

- Cartão "Estágio N conquistado!": passa sozinho para o próximo estágio em 3 s. O botão continua e adianta o avanço; o texto conta "Próximo estágio em 3 s →", "2 s", "1 s". O ESC ou trocar de jogo cancelam (o timer é limpo no hideOverlay). Os outros cartões (fim do fácil, campeão, derrota) seguem esperando o clique, porque pedem uma escolha.
  - Motivo: no estande a fila andava devagar quando ninguém clicava entre os estágios.
- Botão de configurações (engrenagem): disponível em todo momento, menos na vez do jogador. Antes ele ficava coberto pelo cartão de resultado (overlay em tela cheia, z 10). Agora o cabeçalho fica acima do cartão, do confete e dos tomates (z 13), e só a engrenagem recebe clique; o resto da faixa deixa o clique passar.
  - Na vez do jogador (estado INPUT) a engrenagem some sem mexer no layout (visibility), fica desativada, a tecla A não abre a gaveta e a gaveta, se estiver aberta, fecha. Motivo: a gaveta cobria o piano enquanto o prazo da próxima nota corria.
  - No telão a engrenagem já ficava oculta; o texto da contagem do botão chega pelo espelho (MutationObserver copia texto e classes).
- Conferido no navegador: estágio 1 vencido, o botão contou 3 e 2 s e o jogo passou sozinho para o estágio 2; a engrenagem sumiu só no INPUT e ficou clicável sobre o cartão. tsc e build sem erros. A janela do telão não abriu no navegador de teste (bloqueio de janela nova), então o telão não foi visto.

## Conferência das melodias, temporária (07/12/2026)

- Na gaveta, seção "Conferência das melodias (teste)": "Ouvir todas, fácil e desafio" toca, música por música, o último estágio das duas fases (o trecho de 6 notas do fácil e o nível 3 do desafio), com "N/36 · nome" e a fase na tela. "Começar por" escolhe de onde começar e "Ouvir só esta" toca uma. ESC, A ou o mesmo botão (vira "Parar a conferência") param; começar uma partida ou trocar de jogo também.
- Motivo: no período de testes a equipe precisa ouvir o banco inteiro rápido, sem jogar cada música. Usa as mesmas funções da demonstração (playNote e flash, 75% de nota e 25% de respiro), então soa igual ao jogo.
- É TEMPORÁRIA e foi feita para sair fácil: tudo está em src/genius/conferencia.js (a seção da gaveta é criada por ele, sem markup nem CSS próprios). Para retirar: apagar o arquivo e, em renderer.js, as linhas marcadas "CONFERÊNCIA" (o import no topo e a chamada montarConferencia, junto do setupDebugUi).
- Conferido no navegador: a seção aparece no fim da gaveta com as 36 músicas; "Ouvir só esta" no Mario fechou a gaveta, mostrou "1/36 · Super Mario Bros." nas duas fases (6 e 14 notas) e acendeu as teclas; "Ouvir todas" a partir da 35 mostrou o nome e o ESC parou e devolveu a tela inicial. tsc e build sem erros. O som não foi ouvido.

## Revisão de reconhecimento das melodias (09/12/2026)

- A equipe ouviu o banco e aprovou 17 músicas como reconhecíveis: Os Simpsons, Star Wars (pode mudar um pouco), Marcha Imperial, Piratas do Caribe (mais ou menos), Pantera Cor-de-Rosa, Missão Impossível, Smoke on the Water, Smells Like Teen Spirit, Phineas e Ferb, In the End, Asa Branca, Ai Se Eu Te Pego, Aquarela, Anna Júlia, Liga pra Mim, Canal Mii (Wii) e Saria's Song. Essas não mudam sem pedido.
- REGRA NOVA: o trecho é a parte mais tocada da música, seja o refrão cantado ou um riff marcante. Substitui a regra de 07/12 que proibia riff. Motivo: entre as aprovadas há vários riffs (Smoke on the Water, Teen Spirit, In the End, Missão Impossível), e nas reprovadas o refrão às vezes não identificava.
- As outras 20 foram pesquisadas de novo, com transcrições em nomes de notas (fonte anotada em cada entrada de melodies.js). 19 foram reescritas:
  - Trecho trocado: Pokémon (verso "Eu quero ser o melhor"), Ghostbusters (riff do baixo, Si Si Ré Ré# Fá# Lá Sol#), Dancing Queen ("Dancing queen, young and sweet, only seventeen"), Golden (refrão "We're goin' up, up, up" e "Gonna be golden"; o trecho antigo era o riff instrumental), APT. (o canto "a-pa-teu"), The Fate of Ophelia (verso "I heard you calling on the megaphone"), POP/STARS (refrão "So keep your eyes on me now"), Girl Like Me (linha cantada do refrão), Manchild e Evidências (refrão "E nessa loucura").
  - Mesmo trecho, notas ou ritmo corrigidos: Mario (só o andamento, de 78 para 100), Stranger Things (arpejo com o Dó agudo e a troca para Si), Seven Nation Army (ritmo pontuado), PoPiPo (Dó Sol Dó Sol Dó Ré Sol Ré), Hakuna Matata (frase inteira, em Dó), Gangsta's Paradise (Mib do começo e descida Si-Sol), See You Again (em Sib, com as notas longas), Garota de Ipanema (Sol repetido e síncopa) e Fico Assim Sem Você (refrão inteiro).
  - Sua Boca Mente ficou como estava: não há transcrição aberta confiável do refrão. A pesquisa indicou que a música é uma versão de "You're Still the One" (Shania Twain), o que não foi conferido. Fica para a equipe decidir se tira de ouvido ou retira.
- Andamento: alguns passaram da faixa 55-80 (Mario 100, Ghostbusters e Stranger Things 84) porque o ritmo corrido é o que identifica. A colcheia do Mario estava em 385 ms; o original tem 150 ms.
- Comprimento: alguns níveis 3 passaram de 14 notas (até 20, Garota de Ipanema), para a frase terminar no fim da palavra. As bolinhas quebram linha se precisarem (flex-wrap).
- Confiança baixa, conferir de ouvido primeiro: APT. (o "a-pa-teu" pode ser a segunda voz), Manchild (ligação nota-sílaba não confirmada), The Fate of Ophelia (a primeira nota pode ser da introdução) e Girl Like Me (fez pouco sucesso; pode seguir desconhecida). Golden, POP/STARS, PoPiPo e See You Again têm uma só fonte de notas.
- Conferido: todas as notas entre 48 e 72 e cada nível começa como o anterior (script). tsc e build. O som não foi ouvido.

## Ghostbusters volta ao riff de 02/12 (11/12/2026)

- Pedido da equipe nos ajustes finais. O canto "Who you gonna call?" (07/12, restaurado mais cedo no mesmo dia) e o riff do baixo (09/12) não passaram no teste de ouvido. Voltou a versão de 02/12, o riff de abertura em Ré: Ré-Ré-Fá#-Ré-Mi-Dó-Ré e a resposta Ré-Ré-Ré-Ré-Dó-Mi-Ré, 4, 7 e 14 notas, 64 bpm. Fonte: pianoletternotes.blogspot.com. Notas tiradas do commit a85a3bf.
- Fica como escolhida pela equipe: não mexer sem pedido.

## Retiradas Sua Boca Mente e Ai Se Eu Te Pego; lista de refino revista (11/12/2026)

- Retiradas a pedido da equipe: "Sua Boca Mente" (sem transcrição confiável do refrão) e "Ai Se Eu Te Pego" (estava entre as aprovadas, saiu mesmo assim). O banco fica com 35 melodias. Se voltarem, as notas estão no histórico do git (commit 11392b7).
- A lista antiga de "suspeitos" no meio de melodies.js falava de versões e músicas que já saíram (Perry, Bluey); foi trocada por um apontamento para esta seção.
- Lista revista das 18 que não estão aprovadas (estimativa, sem teste com público e sem ouvir o som):
  - Sugestão de retirada (pouco conhecidas do público do evento ou transcrição sem confiança, mesmo depois de duas tentativas): Girl Like Me, Manchild, POP/STARS, PoPiPo, The Fate of Ophelia.
  - Ouvir antes de decidir (transcrição duvidosa, mas música muito conhecida): APT. (o "a-pa-teu" pode ser a segunda voz) e Golden (fonte única de notas).
  - Refino só de ouvido, se algo soar estranho (fonte boa, risco baixo): Mario, Pokémon, Stranger Things, Seven Nation Army, Dancing Queen, Hakuna Matata, Gangsta's Paradise, See You Again, Garota de Ipanema, Fico Assim Sem Você, Evidências.
- Aprovadas, não mexer sem pedido: as 16 que sobraram da lista de 09/12 e o Ghostbusters.

## Resposta do jogador durante a última nota da demonstração (11/12/2026)

- Problema: a vez do jogador só abria depois que a última nota da demonstração terminava de soar (até 2 tempos, quase 2 s a 64 bpm). Quem começava a responder assim que ouvia essa nota perdia a primeira nota da resposta (era descartada), e a segunda passava a ser conferida contra a primeira da melodia: "nota errada" com a resposta certa.
- Correção (game.js): a partir do momento em que a última nota da demonstração aparece, as notas do jogador soam e ficam guardadas; quando a vez abre, são conferidas na ordem, como se tivessem sido tocadas ali. Notas tocadas antes da última nota continuam ignoradas, com a faixa "Memorize" balançando.
- Um editor de melodias por nome de nota foi feito e retirado no mesmo dia, a pedido da equipe (a entrada de notas dele não ficou boa). Ajustes de melodia voltam a ser feitos direto no melodies.js.

## Retiradas seis músicas e a conferência das melodias (11/12/2026)

- Retiradas a pedido da equipe: Liga pra Mim, Fico Assim Sem Você, Girl Like Me, APT., Garota de Ipanema e Aquarela. Liga pra Mim e Aquarela estavam entre as aprovadas e saíram mesmo assim. O banco fica com 29 melodias. As notas continuam no histórico do git, caso alguma volte.
- A "Conferência das melodias" da gaveta (conferencia.js, temporária desde 07/12) saiu, também a pedido da equipe.
- A relação de notas de cada música, dividida em fácil, média e difícil, está em genius-dificuldade-por-notas.md.

## GTA San Andreas incluída como teste (11/12/2026)

- Pedido da equipe, para teste: o tema de GTA San Andreas (Michael Hunter), a melodia que entra depois da introdução. A equipe indicou o trecho a partir de 0:45 do vídeo de referência; como não há como ouvir o vídeo, a correspondência com esse minuto não foi conferida.
- Fonte única: tablatura de ukulele em ukulele-tabs.com (Kaminari, 2022). Não havia transcrição melhor em fonte aberta: as tablaturas de guitarra do Ultimate Guitar saíram do ar, a do Acousterr só abre num player e os MIDIs do MIDI Show pedem login. A equipe escolheu tentar a tablatura mesmo assim.
- Frase 1: Ré Ré Ré-Mib-Ré-Dó Ré; frase 2: Sib Dó-Sib Dó Ré Sol Dó Sib Sol. Uma oitava abaixo da tablatura (55 a 63). 7, 12 e 16 notas, 90 bpm (a tablatura marca 98; baixado porque a frase tem semicolcheias). Ritmo estimado pelo espaçamento das colunas da tablatura.
- Confiança baixa: ouvir antes de deixar no evento. Entra como difícil na tabela de dificuldade (16 notas).

## Dificuldade na tela inicial; modo fácil passa a se chamar Tutorial (11/12/2026)

- Pedido da equipe: a divisão por dificuldade (genius-dificuldade-por-notas.md) vira escolha de quem joga, na tela inicial. O "modo fácil" passa a se chamar Tutorial; a mudança é só de nome. As fases continuam duas, Tutorial e Desafio, e o tutorial continua obrigatório antes do desafio.
- Uma primeira versão no mesmo dia pôs Tutorial, Fácil, Médio e Difícil como quatro modos separados, o que deixava pular o tutorial. Foi corrigida a pedido da equipe.
- Tela inicial: três botões acima do Iniciar partida, Fácil (até 10 notas no estágio 3), Médio (11 a 14) e Difícil (15 ou mais). A opção marcada fica em creme; o amarelo continua só no Iniciar partida. Os botões somem durante a partida. A gaveta tem a mesma escolha, em sincronia, ao lado de Tutorial/Desafio.
- A dificuldade vale para o tutorial e para o desafio que vem em seguida: o sorteio só pega músicas do grupo, e o desafio continua com a mesma música vencida no tutorial (Avançar para o desafio).
- O grupo de cada música é calculado pela quantidade de notas do estágio 3 (dificuldadeDe, em melodies.js), não escrito à mão: música nova ou reescrita cai sozinha no grupo certo. Hoje: 7 fáceis, 14 médias e 9 difíceis.
- A pílula do topo mostra fase e dificuldade: "Tutorial médio · Estágio 1 de 3", "Desafio médio · Estágio 2 de 3".
- Tutorial obrigatório: o Iniciar partida da tela inicial começa sempre pelo tutorial, mesmo depois de uma partida de desafio interrompida (ESC). Trocar a dificuldade também volta ao tutorial. A exceção é a equipe marcar Desafio na gaveta: o próximo Iniciar partida começa direto no desafio, uma vez.
- "Nova partida" no fim do desafio (rodízio do estande) volta à tela inicial no tutorial, em vez de já começar uma partida: a próxima pessoa escolhe a dificuldade antes.
- Os brindes não mudaram: valem igual nas três dificuldades, pelo estágio alcançado no desafio.
