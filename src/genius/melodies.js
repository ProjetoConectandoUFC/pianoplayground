// Banco de melodias icônicas (games, filmes, séries, rock, pop, rap e música
// brasileira: forró, sertanejo, MPB, bossa nova, funk).
// 04/11/2026: "Tubarão" (jaws) retirada a pedido da equipe.
// Cada música tem 3 versões — uma por nível de dificuldade — com a mesma
// linha melódica em comprimentos crescentes.
//
// Sem número no título de propósito: a contagem desatualizava a cada
// inclusão (chegou a dizer "20" com 22 melodias no array).
//
// BPMs propositadamente lentos (55-80) para que a memorização visual e
// auditiva caiba no tempo de atenção de um visitante de feira sem
// formação musical.
// C4 = MIDI 60. Todas as notas dentro de C3-C5 (48-72), o range visível.
//
// =====================================================================
// REVISÃO MUSICAL — 19/08/2026
// Auditoria das 22 melodias contra transcrições externas. Detalhes e
// fontes em AUDITORIA-musical.md.
//
// CORRIGIDO (com fonte confirmada, marcado inline em cada entrada):
//   star-wars ......... F#4 -> F4 na descida (tritono contra a tônica)
//   mission-impossible  riff estava G-G-G-Bb-F; correto é G-G-Bb-C-G-G-F-F#
//   simpsons .......... final do nível 3 estava C-E-G; correto é C-A-F#-G
//   smoke-on-the-water  nível 3 terminava em Bb; o riff fecha em Bb-G
//
// As suspeitas registradas aqui em 19/08 foram resolvidas em 02/12/2026:
//   ff-fanfare ........ retirada (pouco conhecida no Brasil)
//   james-bond, ghostbusters, pokemon, indiana-jones ... reescritas (ver o
//                       comentário de cada entrada)
// =====================================================================
//
// 07/12/2026: "Asa Branca", "Gangsta's Paradise", "See You Again", "Girl Like Me"
// e "Manchild" incluídas (forró, rap e pop atual). Depois, seis brasileiras
// (Ai Se Eu Te Pego, Cai Cai Balão, Anunciação, Garota de Ipanema, Fico
// Assim Sem Você, Como É Grande o Meu Amor por Você). São 37.
// Segunda leva brasileira: 7 de música popular (Evidências, Aquarela, Anna
// Júlia, Liga pra Mim, O Xote das Meninas, Cheia de Charme, Sua Boca Mente). São 44.
// Depois do relatório de reconhecimento, retiradas a pedido da equipe: Cai
// Cai Balão, Anunciação, O Xote das Meninas, Cheia de Charme, Como É Grande
// o Meu Amor por Você, James Bond, Indiana Jones, Game of Thrones e Tetris.
// (Comentários antigos de outras entradas ainda citam tetris e
// indiana-jones como comparação.)
// Na mesma revisão: Perry trocada por Phineas e Ferb (abertura), Canal Mii
// incluída, APT., Pokémon, Ghostbusters e Mario reescritas para o trecho que
// o público canta, e Simpsons corrigida. São 36.
// 09/12/2026: "Saria's Song" (Zelda: Ocarina of Time) incluída. São 37.
// As 7 cantigas de roda da mesma leva foram retiradas a pedido da equipe.
// 02/12/2026: "Final Fantasy Victory", "Wii Sports" e "Harry Potter
// (Hedwig)" retiradas a pedido da equipe. "APT." incluída. São 26 melodias.
//
// PENTE-FINO — 02/12/2026 (detalhes em docs/decisoes/genius-layout-decisoes.md)
// Revisadas contra pianoletternotes.blogspot.com: star-wars, pink-panther,
// stranger-things, dancing-queen, golden, pop-stars, popipo, in-the-end.
// smoke-on-the-water ganhou a terceira frase do riff (sem fonte nova).
// SEM CONFIRMAÇÃO (a partitura achada não deixava ver a melodia; não
// alteradas — alguém da equipe precisa tocar de ouvido):
//   hakuna-matata, fate-of-ophelia, perry-ornitorrinco.
//
// REVISÃO DE RECONHECIMENTO — 09/12/2026 (detalhes nas decisões do Genius)
// A equipe aprovou 17 músicas como reconhecíveis e pediu ajuste nas outras.
// Aprovadas, NÃO MEXER sem pedido: simpsons, star-wars (pode mudar um pouco),
// imperial-march, pirates (mais ou menos), pink-panther, mission-impossible,
// smoke-on-the-water, teen-spirit, phineas-e-ferb, in-the-end, asa-branca,
// ai-se-eu-te-pego, aquarela, anna-julia, liga-pra-mim, mii-channel,
// sarias-song. Regra nova: vale o trecho mais tocado, refrão OU riff marcante.
// Reescritas com transcrição nova (fonte em cada entrada): as outras 19.
// sua-boca-mente ficou como estava: sem transcrição aberta confiável.
// Andamentos de 72 a 100: alguns passam da faixa 55-80 porque o ritmo
// corrido é o que identifica (Mario, Ghostbusters, Stranger Things).

export const MELODIES = [
  {
    // Reescrita em 07/12/2026 a pedido da equipe: a partitura do tema mais
    // conhecido (Overworld, Koji Kondo), com o ritmo certo. Antes as notas
    // estavam certas mas todas com 1 tempo; o original é Mi Mi (pausa) Mi
    // (pausa) Dó Mi (pausa) Sol, Sol grave. As pausas somam à nota anterior.
    // O nível 3 segue para a frase que todo mundo cantarola logo depois
    // (Dó Sol Mi / Lá Si Sib Lá), porque a introdução sozinha tem só 7 notas.
    // Uma oitava abaixo do original (52 a 67).
    // Fonte: pianoletternotes.blogspot.com (Super Mario Bros Overworld Theme),
    // alturas conferidas no noobnotes.net.
    // 09/12/2026: a equipe achou pouco reconhecível. As notas conferem (nova
    // pesquisa: flutetunes.com e mariowiki.com, Dó maior, mínima = 100, ou
    // seja, semínima = 200); o que tirava a cara da música era a lentidão, com
    // a colcheia a 385 ms (o original tem 150 ms). Andamento sobe de 78 para
    // 100, acima da faixa 55-80 de propósito: o tema depende do ritmo saltado.
    id: 'mario-bros',
    name: 'Super Mario Bros.',
    bpm: 100,
    versions: {
      1: [
        { midi: 64, beats: 0.5 },
        { midi: 64, beats: 1 },
        { midi: 64, beats: 1 },
        { midi: 60, beats: 0.5 },
        { midi: 64, beats: 1.5 },
      ],
      2: [
        { midi: 64, beats: 0.5 },
        { midi: 64, beats: 1 },
        { midi: 64, beats: 1 },
        { midi: 60, beats: 0.5 },
        { midi: 64, beats: 1 },
        { midi: 67, beats: 2 },
        { midi: 55, beats: 2 },
      ],
      3: [
        { midi: 64, beats: 0.5 },
        { midi: 64, beats: 1 },
        { midi: 64, beats: 1 },
        { midi: 60, beats: 0.5 },
        { midi: 64, beats: 1 },
        { midi: 67, beats: 2 },
        { midi: 55, beats: 2 },
        { midi: 60, beats: 1.5 },
        { midi: 55, beats: 1.5 },
        { midi: 52, beats: 1.5 },
        { midi: 57, beats: 1 },
        { midi: 59, beats: 1 },
        { midi: 58, beats: 0.5 },
        { midi: 57, beats: 2 },
      ],
    },
  },
  {
    // Reescrita em 09/12/2026: o refrão "Pokémon! Temos que pegar" não foi
    // reconhecido. Agora é o verso de abertura, "Eu quero ser o melhor, o melhor
    // que já houve" ("I wanna be the very best, like no one ever was"): o Ré
    // repetido caindo para Fá é inconfundível. Sol menor, tom do original (53 a 65).
    // Fontes: noobnotes.net (em Ré menor, transposta) e pianoletternotes
    // (versões hard e fácil, mesmo desenho). Ritmo estimado pela letra.
    id: 'pokemon',
    name: 'Pokémon (abertura)',
    bpm: 84,
    versions: {
      1: [
        { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 62, beats: 1 }, { midi: 60, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 53, beats: 2 },
      ],
      2: [
        { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 62, beats: 1 }, { midi: 60, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 53, beats: 2 },
        { midi: 65, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 62, beats: 2 },
      ],
      3: [
        { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 62, beats: 1 }, { midi: 60, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 53, beats: 2 },
        { midi: 65, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 60, beats: 0.5 },
        { midi: 58, beats: 0.5 }, { midi: 60, beats: 2 },
      ],
    },
  },
  {
    // Revisada em 02/12/2026: o nível 3 parava no Ré antes do Dó agudo; agora
    // segue a fanfarra até a segunda descida (G G G C G, F E D C5, G F E D
    // C5), conferida em pianoletternotes.blogspot.com.
    id: 'star-wars',
    name: 'Star Wars',
    bpm: 72,
    versions: {
      1: [
        { midi: 55, beats: 0.5 }, { midi: 55, beats: 0.5 }, { midi: 55, beats: 0.5 },
        { midi: 60, beats: 2 }, { midi: 67, beats: 2 },
      ],
      2: [
        { midi: 55, beats: 0.5 }, { midi: 55, beats: 0.5 }, { midi: 55, beats: 0.5 },
        { midi: 60, beats: 2 }, { midi: 67, beats: 2 }, { midi: 65, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 72, beats: 2 },
      ],
      3: [
        { midi: 55, beats: 0.5 }, { midi: 55, beats: 0.5 }, { midi: 55, beats: 0.5 },
        { midi: 60, beats: 2 }, { midi: 67, beats: 2 }, { midi: 65, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 72, beats: 2 },
        { midi: 67, beats: 1.5 }, { midi: 65, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 62, beats: 0.5 }, { midi: 72, beats: 2 },
      ],
    },
  },
  {
    id: 'imperial-march',
    name: 'Imperial March (Darth Vader)',
    bpm: 68,
    versions: {
      1: [
        { midi: 67, beats: 1 }, { midi: 67, beats: 1 }, { midi: 67, beats: 1 },
      ],
      2: [
        { midi: 67, beats: 1 }, { midi: 67, beats: 1 }, { midi: 67, beats: 1 },
        { midi: 63, beats: 0.75 }, { midi: 70, beats: 0.25 }, { midi: 67, beats: 1 },
      ],
      3: [
        { midi: 67, beats: 1 }, { midi: 67, beats: 1 }, { midi: 67, beats: 1 },
        { midi: 63, beats: 0.75 }, { midi: 70, beats: 0.25 },
        { midi: 67, beats: 1 }, { midi: 63, beats: 0.75 },
        { midi: 70, beats: 0.25 }, { midi: 67, beats: 2 },
      ],
    },
  },
  {
    id: 'pirates',
    name: 'Piratas do Caribe',
    bpm: 62,
    versions: {
      1: [
        { midi: 62, beats: 0.5 }, { midi: 65, beats: 0.5 },
        { midi: 67, beats: 1 }, { midi: 67, beats: 1 },
      ],
      2: [
        { midi: 62, beats: 0.5 }, { midi: 65, beats: 0.5 },
        { midi: 67, beats: 1 }, { midi: 67, beats: 1 },
        { midi: 67, beats: 0.5 }, { midi: 69, beats: 0.5 },
        { midi: 70, beats: 2 },
      ],
      3: [
        { midi: 62, beats: 0.5 }, { midi: 65, beats: 0.5 },
        { midi: 67, beats: 1 }, { midi: 67, beats: 1 },
        { midi: 67, beats: 0.5 }, { midi: 69, beats: 0.5 },
        { midi: 70, beats: 1 }, { midi: 70, beats: 1 },
        { midi: 70, beats: 0.5 }, { midi: 72, beats: 0.5 },
      ],
    },
  },
  {
    // Revisada em 02/12/2026: faltava o Fá# do "Ré#-Mi, Fá#-Sol". Agora D#-E,
    // F#-G, D#-E-F#-G-C-B e a resposta E-G-B-A#, conferida em
    // pianoletternotes.blogspot.com.
    id: 'pink-panther',
    name: 'Pantera Cor-de-Rosa',
    bpm: 62,
    versions: {
      1: [
        { midi: 63, beats: 0.5 }, { midi: 64, beats: 1.5 }, { midi: 66, beats: 0.5 },
        { midi: 67, beats: 1.5 },
      ],
      2: [
        { midi: 63, beats: 0.5 }, { midi: 64, beats: 1.5 }, { midi: 66, beats: 0.5 },
        { midi: 67, beats: 1.5 }, { midi: 63, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 66, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 72, beats: 0.5 },
        { midi: 71, beats: 2 },
      ],
      3: [
        { midi: 63, beats: 0.5 }, { midi: 64, beats: 1.5 }, { midi: 66, beats: 0.5 },
        { midi: 67, beats: 1.5 }, { midi: 63, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 66, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 72, beats: 0.5 },
        { midi: 71, beats: 1.5 }, { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 },
        { midi: 71, beats: 0.5 }, { midi: 70, beats: 2 },
      ],
    },
  },
  {
    id: 'mission-impossible',
    name: 'Missão Impossível',
    bpm: 64,
    // CORRIGIDO 19/08/2026: as três versões tinham três G4 repetidos na
    // abertura (padrão de Star Wars / Marcha Imperial, provável
    // copiar-e-colar) e um F4 no lugar do C5. O ostinato do Lalo Schifrin,
    // em Sol menor, é G-G-Bb-C | G-G-F-F# — só duas notas repetidas, e a
    // célula sobe até o C. Fonte: transcrição em nomes de notas
    // (notationsworld) + tonalidade confirmada no Hooktheory.
    // Em MIDI: G4=67, Bb4=70, C5=72, F4=65, F#4=66 — tudo dentro de 48-72.
    versions: {
      // Nível 1: a primeira célula completa, G-G-Bb-C.
      1: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 },
        { midi: 70, beats: 1 }, { midi: 72, beats: 2 },
      ],
      // Nível 2: + o início da resposta (G-G-F).
      2: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 },
        { midi: 70, beats: 1 }, { midi: 72, beats: 1 },
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 },
        { midi: 65, beats: 2 },
      ],
      // Nível 3: o riff inteiro, fechando no F# que reconduz ao G.
      3: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 },
        { midi: 70, beats: 1 }, { midi: 72, beats: 1 },
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 },
        { midi: 65, beats: 1 }, { midi: 66, beats: 2 },
      ],
    },
  },
  {
    // Reescrita em 09/12/2026: o gancho cantado não foi reconhecido (o
    // "Ghostbusters!" é gritado, sem altura). Agora é o riff do baixo e do
    // sintetizador que toca a música inteira: Si Si Ré Ré# Fá# Lá Sol#, duas
    // vezes. Si, tom original, duas oitavas acima do baixo (59 a 69).
    // Fontes: pianoletternotes.blogspot.com (Ghostbusters theme, hard, em Ré:
    // d d f F# a c b) e bigbasstabs.com (tablatura do baixo em Si).
    id: 'ghostbusters',
    name: 'Ghostbusters',
    bpm: 84,
    versions: {
      1: [
        { midi: 59, beats: 0.5 }, { midi: 59, beats: 0.5 }, { midi: 62, beats: 0.25 }, { midi: 63, beats: 0.25 },
        { midi: 66, beats: 0.5 }, { midi: 69, beats: 1 }, { midi: 68, beats: 2 },
      ],
      2: [
        { midi: 59, beats: 0.5 }, { midi: 59, beats: 0.5 }, { midi: 62, beats: 0.25 }, { midi: 63, beats: 0.25 },
        { midi: 66, beats: 0.5 }, { midi: 69, beats: 1 }, { midi: 68, beats: 1 }, { midi: 59, beats: 0.5 },
        { midi: 59, beats: 0.5 }, { midi: 62, beats: 0.25 }, { midi: 63, beats: 0.25 }, { midi: 66, beats: 2 },
      ],
      3: [
        { midi: 59, beats: 0.5 }, { midi: 59, beats: 0.5 }, { midi: 62, beats: 0.25 }, { midi: 63, beats: 0.25 },
        { midi: 66, beats: 0.5 }, { midi: 69, beats: 1 }, { midi: 68, beats: 1 }, { midi: 59, beats: 0.5 },
        { midi: 59, beats: 0.5 }, { midi: 62, beats: 0.25 }, { midi: 63, beats: 0.25 }, { midi: 66, beats: 0.5 },
        { midi: 69, beats: 1 }, { midi: 68, beats: 2 },
      ],
    },
  },
  {
    // Reescrita em 09/12/2026: o arpejo voltava sem passar pelo Dó agudo e em
    // semínimas. O tema é Dó Mi Sol Si Dó Si Sol Mi em notas iguais e corridas;
    // na troca de acorde o Dó grave vira Si (Si Mi Sol Si Dó Si Sol Mi). Não há
    // melodia por cima: o arpejo é a melodia. Mi menor (59 a 72).
    // Fontes: pianote.com (troca do baixo) e splice.com (Mi menor, 84 BPM).
    id: 'stranger-things',
    name: 'Stranger Things',
    bpm: 84,
    versions: {
      1: [
        { midi: 60, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 71, beats: 0.5 },
        { midi: 72, beats: 0.5 }, { midi: 71, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 2 },
      ],
      2: [
        { midi: 60, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 71, beats: 0.5 },
        { midi: 72, beats: 0.5 }, { midi: 71, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 59, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 71, beats: 2 },
      ],
      3: [
        { midi: 60, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 71, beats: 0.5 },
        { midi: 72, beats: 0.5 }, { midi: 71, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 59, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 71, beats: 0.5 },
        { midi: 72, beats: 0.5 }, { midi: 71, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 2 },
      ],
    },
  },
  {
    // Conferida em 07/12/2026: a versão antiga errava a partir da 8ª nota
    // (Lá, Fá# e Sol uma oitava acima, e tudo em semínimas). O correto, em
    // Dó lídio: Dó Mi Fá# Lá Sol, Mi Dó Lá, Fá# Fá# Fá# Sol, com o ritmo
    // pontuado da abertura (54 a 69).
    // Fonte: pianoletternotes.blogspot.com (The Simpsons Theme, hard version).
    id: 'simpsons',
    name: 'Os Simpsons',
    bpm: 72,
    versions: {
      1: [
        { midi: 60, beats: 1.5 },
        { midi: 64, beats: 1 },
        { midi: 66, beats: 1 },
        { midi: 69, beats: 0.5 },
        { midi: 67, beats: 1.5 },
      ],
      2: [
        { midi: 60, beats: 1.5 },
        { midi: 64, beats: 1 },
        { midi: 66, beats: 1 },
        { midi: 69, beats: 0.5 },
        { midi: 67, beats: 1.5 },
        { midi: 64, beats: 1 },
        { midi: 60, beats: 1 },
        { midi: 57, beats: 2 },
      ],
      3: [
        { midi: 60, beats: 1.5 },
        { midi: 64, beats: 1 },
        { midi: 66, beats: 1 },
        { midi: 69, beats: 0.5 },
        { midi: 67, beats: 1.5 },
        { midi: 64, beats: 1 },
        { midi: 60, beats: 1 },
        { midi: 57, beats: 0.5 },
        { midi: 54, beats: 0.5 },
        { midi: 54, beats: 0.5 },
        { midi: 54, beats: 0.5 },
        { midi: 55, beats: 3 },
      ],
    },
  },
  {
    // Revisada em 02/12/2026: faltava a terceira frase do riff. Agora as
    // três: G-Bb-C, G-Bb-C#-C, G-Bb-C e o fecho Bb-G.
    id: 'smoke-on-the-water',
    name: 'Smoke on the Water',
    bpm: 68,
    versions: {
      1: [
        { midi: 55, beats: 1 }, { midi: 58, beats: 1 }, { midi: 60, beats: 2 },
      ],
      2: [
        { midi: 55, beats: 1 }, { midi: 58, beats: 1 }, { midi: 60, beats: 1.5 },
        { midi: 55, beats: 1 }, { midi: 58, beats: 1 }, { midi: 61, beats: 0.5 },
        { midi: 60, beats: 2 },
      ],
      3: [
        { midi: 55, beats: 1 }, { midi: 58, beats: 1 }, { midi: 60, beats: 1.5 },
        { midi: 55, beats: 1 }, { midi: 58, beats: 1 }, { midi: 61, beats: 0.5 },
        { midi: 60, beats: 1.5 }, { midi: 55, beats: 1 }, { midi: 58, beats: 1 },
        { midi: 60, beats: 1.5 }, { midi: 58, beats: 1 }, { midi: 55, beats: 2 },
      ],
    },
  },
  {
    // Revisada em 09/12/2026: as notas estavam certas, o ritmo não. O riff é
    // Mi (longo) Mi Sol Mi Ré Dó Si, com o Mi do começo pontuado e o Sol e o Mi
    // seguintes também; o nível 3 traz a segunda metade (Ré Dó Si no fim).
    // Mi menor, uma oitava acima da escrita (59 a 67) para caber no teclado.
    // Fontes: pianoletternotes.blogspot.com (em Sol, durações 6-2-3-3-2-8-8
    // semicolcheias) e musicnotes.com (Mi menor, 122 BPM).
    id: 'seven-nation-army',
    name: 'Seven Nation Army',
    bpm: 80,
    versions: {
      1: [
        { midi: 64, beats: 1.5 }, { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.75 }, { midi: 64, beats: 0.75 },
        { midi: 62, beats: 0.5 }, { midi: 60, beats: 2 }, { midi: 59, beats: 2 },
      ],
      2: [
        { midi: 64, beats: 1.5 }, { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.75 }, { midi: 64, beats: 0.75 },
        { midi: 62, beats: 0.5 }, { midi: 60, beats: 2 }, { midi: 59, beats: 2 }, { midi: 64, beats: 1.5 },
        { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.75 }, { midi: 64, beats: 0.75 }, { midi: 62, beats: 2 },
      ],
      3: [
        { midi: 64, beats: 1.5 }, { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.75 }, { midi: 64, beats: 0.75 },
        { midi: 62, beats: 0.5 }, { midi: 60, beats: 2 }, { midi: 59, beats: 2 }, { midi: 64, beats: 1.5 },
        { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.75 }, { midi: 64, beats: 0.75 }, { midi: 62, beats: 0.5 },
        { midi: 60, beats: 0.75 }, { midi: 62, beats: 0.75 }, { midi: 60, beats: 0.5 }, { midi: 59, beats: 2 },
      ],
    },
  },
  // ---------------------------------------------------------------------
  // NOVA ENTRADA — adicionada em 19/08/2026
  //
  // Registro das decisões tomadas (para quem revisar depois):
  //
  // 1. POSIÇÃO NO ARRAY: entrou no fim, logo após 'smoke-on-the-water' e
  //    'seven-nation-army', porque o arquivo já termina com o bloco de rock.
  //    Anexar no fim também é a alteração menos invasiva possível: nenhuma
  //    linha preexistente foi tocada.
  //
  // 2. CABEÇALHO NÃO ALTERADO: o comentário do topo continua dizendo
  //    "Banco de 20 melodias", embora o array agora tenha 21 itens. Foi uma
  //    decisão deliberada de não mexer em nada do código original. Fica
  //    aqui o apontamento para atualização futura, se for desejado.
  //
  // 3. ESCOLHA DA MÚSICA: o banco tinha só duas faixas de rock; o riff do
  //    Nirvana reforça essa vertente e é dos mais reconhecíveis já nos
  //    primeiros compassos — requisito importante para o público de feira.
  //
  // 4. TRANSCRIÇÃO: o riff é uma sequência de power chords F–Bb–Ab–Db.
  //    Como o banco é monofônico, usei apenas as fundamentais:
  //      F3  = 53 | Bb3 = 58 | Ab3 = 56 | Db4 = 61
  //    Todas dentro de C3-C5 (48-72), no mesmo registro grave usado por
  //    'smoke-on-the-water' (55/58/60) — coerente com riffs de guitarra.
  //
  // 5. BPM 66: o original roda a ~117 BPM, inviável para memorização.
  //    66 fica dentro da faixa 55-80 do projeto e mantém o balanço
  //    característico do riff sem virar marcha.
  //
  // 6. DURAÇÕES: só valores já usados no arquivo (0.5, 1 e 2 beats),
  //    para não introduzir nenhuma subdivisão nova no motor de áudio.
  // ---------------------------------------------------------------------
  {
    id: 'teen-spirit',
    name: 'Smells Like Teen Spirit',
    bpm: 66,
    versions: {
      // Nível 1: a célula de 4 fundamentais, 1 beat cada (4 beats no total).
      // É o mínimo que já soa como o riff.
      1: [
        { midi: 53, beats: 1 }, { midi: 58, beats: 1 },
        { midi: 56, beats: 1 }, { midi: 61, beats: 1 },
      ],
      // Nível 2: mesma célula + início da repetição, fechando em nota longa
      // (6 notas / 7 beats) — na média dos níveis 2 já existentes no banco.
      2: [
        { midi: 53, beats: 1 }, { midi: 58, beats: 1 },
        { midi: 56, beats: 1 }, { midi: 61, beats: 1 },
        { midi: 53, beats: 1 }, { midi: 58, beats: 2 },
      ],
      // Nível 3: as duas frases completas. As colcheias (0.5) em Ab-Db
      // imitam a aceleração do riff antes de voltar ao F, que encerra
      // em 2 beats dando a sensação de ciclo fechado.
      3: [
        { midi: 53, beats: 1 }, { midi: 58, beats: 1 },
        { midi: 56, beats: 1 }, { midi: 61, beats: 1 },
        { midi: 53, beats: 1 }, { midi: 58, beats: 1 },
        { midi: 56, beats: 0.5 }, { midi: 61, beats: 0.5 },
        { midi: 53, beats: 2 },
      ],
    },
  },
  {
    // Reescrita em 09/12/2026: "You can dance, you can jive" não foi reconhecido.
    // Agora é o refrão com o título, "Dancing queen, young and sweet, only
    // seventeen", com a síncopa original (3+3+2 semicolcheias). Lá maior, tom
    // original (64 a 71). Fontes: noobnotes.net e pianoletternotes, nota por nota
    // iguais; oitava pela extensão do refrão no Hooktheory.
    id: 'dancing-queen',
    name: 'Dancing Queen',
    bpm: 76,
    versions: {
      1: [
        { midi: 64, beats: 0.75 }, { midi: 66, beats: 0.75 }, { midi: 68, beats: 0.5 }, { midi: 68, beats: 0.75 },
        { midi: 69, beats: 0.75 }, { midi: 69, beats: 2 },
      ],
      2: [
        { midi: 64, beats: 0.75 }, { midi: 66, beats: 0.75 }, { midi: 68, beats: 0.5 }, { midi: 68, beats: 0.75 },
        { midi: 69, beats: 0.75 }, { midi: 69, beats: 2.5 }, { midi: 68, beats: 0.75 }, { midi: 69, beats: 0.75 },
        { midi: 69, beats: 2 },
      ],
      3: [
        { midi: 64, beats: 0.75 }, { midi: 66, beats: 0.75 }, { midi: 68, beats: 0.5 }, { midi: 68, beats: 0.75 },
        { midi: 69, beats: 0.75 }, { midi: 69, beats: 2.5 }, { midi: 68, beats: 0.75 }, { midi: 69, beats: 0.75 },
        { midi: 69, beats: 1 }, { midi: 71, beats: 1 }, { midi: 69, beats: 0.5 }, { midi: 68, beats: 0.75 },
        { midi: 69, beats: 0.75 }, { midi: 69, beats: 2 },
      ],
    },
  },
  // =====================================================================
  // LOTE 27/08/2026 — 8 novas músicas (pedido da produção)
  //
  // Processo: pesquisa de transcrições externas ANTES de escrever cada
  // entrada (letter notes com oitava quando havia, tonalidade e BPM do
  // original conferidos no Hooktheory quando a música existia lá).
  // Fontes e decisões anotadas inline, entrada por entrada.
  //
  // Como nos lotes anteriores: nenhuma linha preexistente foi tocada;
  // só append no fim do array. Regras seguidas: range C3-C5 (48-72),
  // BPM 55-80, nível N é prefixo do nível N+1 (só a duração da nota de
  // fronteira muda), durações já usadas no arquivo (0.5 / 1 / 2).
  //
  // REVISADO NO MESMO DIA (27/08): a produção apontou que a 1ª versão
  // do lote estourava o comprimento padrão do banco. Medido nas 22
  // entradas anteriores, o padrão é: nível 1 com 3-4 notas, nível 2
  // com 4-7, nível 3 com 7-10. Sete foram comprimidas para dentro
  // dessas faixas ('in-the-end' já nasceu no padrão) — o que exigiu
  // cortar letra/células em várias (corte documentado entrada a
  // entrada, com os MIDIs do material removido anotados para o caso de
  // o padrão mudar um dia). Nenhuma música precisou ser removida.
  //
  // (09/12/2026: golden, fate-of-ophelia, pop-stars e popipo foram reescritas
  // pela revisão de reconhecimento; os suspeitos abaixo são das versões antigas.)
  // SUSPEITOS DESTE LOTE (mesma lógica da revisão de 19/08 — dúvida
  // registrada é melhor que palpite silencioso):
  //   golden ......... as OITAVAS da 2ª célula ("now I'm shinin'") são
  //                    leitura minha; as fontes dão as letras sem oitava.
  //   fate-of-ophelia  o fecho "li-a" (F-E) veio de fonte única.
  //   popipo ......... fonte única; o padrão bate sílaba a sílaba com o
  //                    "po pi po", mas ninguém conferiu de ouvido.
  //   perry .......... registro baixo/metais comprimido de propósito e
  //                    resposta dos metais simplificada; ver nota.
  //   bluey .......... nível 3 termina na 5ª (B) porque o tema é um loop
  //                    sem nota de repouso no trecho; truncamento
  //                    consciente, como em 'indiana-jones'.
  // =====================================================================
  {
    // Reescrita em 09/12/2026: o trecho anterior (Lá Lá Si Si Si) era o riff
    // instrumental, não o refrão. Agora é o refrão: "We're goin' up, up, up, it's
    // our moment" e "Gonna be, gonna be golden", com as tercinas do "gonna be".
    // Sol maior no original; baixada 5 semitons para Ré, para o Mi agudo caber
    // (66 a 71). Fonte: pianoletternotes.blogspot.com (Golden, 2025), tom e
    // andamento no Hooktheory. Fonte única de notas; sílabas pela contagem.
    id: 'golden',
    name: 'Golden (HUNTR/X)',
    bpm: 76,
    versions: {
      1: [
        { midi: 66, beats: 2 / 3 }, { midi: 66, beats: 2 / 3 }, { midi: 71, beats: 2 / 3 }, { midi: 71, beats: 1 },
        { midi: 71, beats: 1 }, { midi: 71, beats: 2 },
      ],
      2: [
        { midi: 66, beats: 2 / 3 }, { midi: 66, beats: 2 / 3 }, { midi: 71, beats: 2 / 3 }, { midi: 71, beats: 1 },
        { midi: 71, beats: 1 }, { midi: 71, beats: 2 / 3 }, { midi: 66, beats: 1 / 3 }, { midi: 66, beats: 2 / 3 },
        { midi: 69, beats: 1 / 3 }, { midi: 69, beats: 2 },
      ],
      3: [
        { midi: 66, beats: 2 / 3 }, { midi: 66, beats: 2 / 3 }, { midi: 71, beats: 2 / 3 }, { midi: 71, beats: 1 },
        { midi: 71, beats: 1 }, { midi: 71, beats: 2 / 3 }, { midi: 66, beats: 1 / 3 }, { midi: 66, beats: 2 / 3 },
        { midi: 69, beats: 1 / 3 }, { midi: 69, beats: 1.5 }, { midi: 69, beats: 1 / 3 }, { midi: 69, beats: 1 / 3 },
        { midi: 69, beats: 1 / 3 }, { midi: 69, beats: 1 / 3 }, { midi: 67, beats: 1 / 3 }, { midi: 67, beats: 1 / 3 },
        { midi: 67, beats: 2 / 3 }, { midi: 66, beats: 2 },
      ],
    },
  },
  {
    // Reescrita em 09/12/2026: "Don't you want me" não foi reconhecido. Agora é o
    // canto "a-pa-teu, a-pa-teu", que o público conhece: Mib Mib Dó, quatro vezes.
    // Dó menor, tom original (60 a 63). CONFIANÇA BAIXA: no pianoletternotes este
    // desenho pode ser a segunda voz; o Hooktheory dá o refrão quase todo em Dó,
    // que no piano viraria uma nota só. Conferir de ouvido.
    id: 'apt',
    name: 'APT. (ROSÉ e Bruno Mars)',
    bpm: 80,
    versions: {
      1: [
        { midi: 63, beats: 0.5 }, { midi: 63, beats: 0.5 }, { midi: 60, beats: 1 }, { midi: 63, beats: 0.5 },
        { midi: 63, beats: 0.5 }, { midi: 60, beats: 2 },
      ],
      2: [
        { midi: 63, beats: 0.5 }, { midi: 63, beats: 0.5 }, { midi: 60, beats: 1 }, { midi: 63, beats: 0.5 },
        { midi: 63, beats: 0.5 }, { midi: 60, beats: 1 }, { midi: 63, beats: 0.5 }, { midi: 63, beats: 0.5 },
        { midi: 60, beats: 2 },
      ],
      3: [
        { midi: 63, beats: 0.5 }, { midi: 63, beats: 0.5 }, { midi: 60, beats: 1 }, { midi: 63, beats: 0.5 },
        { midi: 63, beats: 0.5 }, { midi: 60, beats: 1 }, { midi: 63, beats: 0.5 }, { midi: 63, beats: 0.5 },
        { midi: 60, beats: 1 }, { midi: 63, beats: 0.5 }, { midi: 63, beats: 0.5 }, { midi: 60, beats: 2 },
      ],
    },
  },
  {
    // Reescrita em 09/12/2026: o refrão fica quase todo numa nota só (Sib e Lá
    // repetidos) e não foi reconhecido. Agora é o gancho do verso de abertura, "I
    // heard you calling on the megaphone / You wanna see me all alone", 10 e 8
    // notas para 10 e 8 sílabas. Sol dórico no original, baixada 2 semitons (65
    // a 72). Fonte: pianoletternotes.blogspot.com (2025), modo e andamento no
    // Hooktheory. Ressalva: o primeiro Dó pode ser o fim da introdução, não o "I".
    id: 'fate-of-ophelia',
    name: 'The Fate of Ophelia',
    bpm: 76,
    versions: {
      1: [
        { midi: 72, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 70, beats: 1 },
        { midi: 68, beats: 2 },
      ],
      2: [
        { midi: 72, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 70, beats: 1 },
        { midi: 68, beats: 2 }, { midi: 65, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 68, beats: 0.5 },
        { midi: 70, beats: 0.5 }, { midi: 68, beats: 2 },
      ],
      3: [
        { midi: 72, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 70, beats: 1 },
        { midi: 68, beats: 2 }, { midi: 65, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 68, beats: 0.5 },
        { midi: 70, beats: 0.5 }, { midi: 68, beats: 1.5 }, { midi: 65, beats: 0.5 }, { midi: 65, beats: 0.5 },
        { midi: 65, beats: 0.5 }, { midi: 70, beats: 1 }, { midi: 68, beats: 1 }, { midi: 67, beats: 1.5 },
        { midi: 65, beats: 0.5 }, { midi: 68, beats: 2 },
      ],
    },
  },
  {
    // Reescrita em 09/12/2026: o riff de sintetizador (Sol, Fá#, Lá# repetidos)
    // não foi reconhecido. Agora é o refrão cantado, "So keep your eyes on me
    // now" (7 notas, 7 sílabas) e a linha em coreano que vem depois. Ré menor,
    // uma oitava abaixo da fonte (60 a 69). Fontes: duas transcrições do
    // pianoletternotes (2018 e 2022), iguais; tom e andamento no Hooktheory.
    id: 'pop-stars',
    name: 'POP/STARS (K/DA)',
    bpm: 80,
    versions: {
      1: [
        { midi: 66, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 69, beats: 2 },
      ],
      2: [
        { midi: 66, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 69, beats: 1 },
        { midi: 67, beats: 1 }, { midi: 66, beats: 1 }, { midi: 62, beats: 2 },
      ],
      3: [
        { midi: 66, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 69, beats: 1 },
        { midi: 67, beats: 1 }, { midi: 66, beats: 1 }, { midi: 62, beats: 2 }, { midi: 60, beats: 0.5 },
        { midi: 60, beats: 0.5 }, { midi: 60, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 64, beats: 2 },
      ],
    },
  },
  // ---------------------------------------------------------------------
  // Tema do Perry, o Ornitorrinco — Phineas e Ferb (Danny Jacob)
  //
  // 1. TONALIDADE: Sol menor (a versão piano do Sheet Music Boss está em
  //    Sol menor; a partitura fácil da Musicnotes em Ré menor é arranjo
  //    transposto — usei Sol menor, que também casa com o registro de
  //    'smoke-on-the-water').
  //
  // 2. FONTE: letter notes (pianoletternotes): baixo G-G-A-G-Bb | C-G na
  //    oitava 2 + resposta dos metais d-f-g-f-d na oitava 5.
  //
  // 3. REGISTRO COMPRIMIDO — DECISÃO CONSCIENTE: o baixo subiu +12
  //    (G3=55, A3=57, Bb3=58, C4=60) e a resposta dos metais desceu -12
  //    (D4=62, F4=65, G4=67) para os DOIS caberem nas 2 oitavas do
  //    teclado. O intervalo real entre baixo e metais foi encolhido; o
  //    contorno DENTRO de cada célula está preservado. O jogo é
  //    monofônico, então emendar baixo + resposta em sequência (nível 3)
  //    é liberdade de arranjo, registrada aqui.
  //
  // 4. SUSPEITO: a resposta "d-f-g-f-d" veio de fonte única e foi
  //    simplificada (o lick original tem mais notas de passagem).
  //
  // 5. CORTES (revisão 27/08): o nível 1 para no 4º "dun" (o Bb, a
  //    nota que colore o riff, entra no nível 2 — mesmo espírito de
  //    'star-wars', cujo nível 1 são só os três G). E a resposta dos
  //    metais perdeu a volta F-D: fica D-F-G, fechando sustentado no
  //    G4, a tônica uma oitava acima do baixo. MIDIs da volta cortada:
  //    65 62 (0.5 / 2).
  //
  // 6. BPM 72: o "dun dun dun" grave precisa de algum balanço para ser
  //    reconhecido; 72 é o teto confortável da faixa do projeto.
  // ---------------------------------------------------------------------
  {
    // Entrou em 07/12/2026 no lugar de "Perry, o Ornitorrinco", a pedido da
    // equipe: a abertura cantada, que o público lembra. Na dublagem, "São
    // três meses de férias passam depressa"; no original, "There's a hundred
    // and four days of summer vacation" (13 notas para 13 sílabas). A dublagem
    // mantém a base, então a melodia é a mesma; o encaixe das sílabas em
    // português não foi conferido de ouvido. As primeiras notas são repetidas
    // (Ré Ré Si Si Si Si): quem identifica é o ritmo corrido da frase.
    // Sol maior, meio tom abaixo do original (62 a 71).
    // Fonte: pianoletternotes.blogspot.com (Phineas and Ferb Theme Song).
    id: 'phineas-e-ferb',
    name: 'Phineas e Ferb (abertura)',
    bpm: 78,
    versions: {
      1: [
        { midi: 62, beats: 0.5 },
        { midi: 62, beats: 0.5 },
        { midi: 71, beats: 0.5 },
        { midi: 71, beats: 0.5 },
        { midi: 71, beats: 1.5 },
      ],
      2: [
        { midi: 62, beats: 0.5 },
        { midi: 62, beats: 0.5 },
        { midi: 71, beats: 0.5 },
        { midi: 71, beats: 0.5 },
        { midi: 71, beats: 0.5 },
        { midi: 71, beats: 1 },
        { midi: 69, beats: 1 },
        { midi: 67, beats: 2 },
      ],
      3: [
        { midi: 62, beats: 0.5 },
        { midi: 62, beats: 0.5 },
        { midi: 71, beats: 0.5 },
        { midi: 71, beats: 0.5 },
        { midi: 71, beats: 0.5 },
        { midi: 71, beats: 1 },
        { midi: 69, beats: 1 },
        { midi: 67, beats: 0.5 },
        { midi: 69, beats: 0.5 },
        { midi: 69, beats: 0.5 },
        { midi: 69, beats: 0.5 },
        { midi: 69, beats: 1 },
        { midi: 67, beats: 2 },
      ],
    },
  },
  {
    // Reescrita em 09/12/2026: "po-pi-po-pi-po po-pi-po" é Dó Sol Dó Sol Dó Ré
    // Sol Ré, com o "pi" curto, e volta em todo refrão (mais de 15 vezes na
    // transcrição). A versão de 02/12 (Dó Dó Dó Ré Sol Ré) não foi reconhecida.
    // Dó maior, uma oitava abaixo da fonte (55 a 67).
    // Fonte: pianoletternotes.blogspot.com (PoPiPo, 2023).
    id: 'popipo',
    name: 'PoPiPo (Hatsune Miku)',
    bpm: 76,
    versions: {
      1: [
        { midi: 60, beats: 0.5 }, { midi: 55, beats: 0.25 }, { midi: 60, beats: 0.5 }, { midi: 55, beats: 0.25 },
        { midi: 60, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 62, beats: 2 },
      ],
      2: [
        { midi: 60, beats: 0.5 }, { midi: 55, beats: 0.25 }, { midi: 60, beats: 0.5 }, { midi: 55, beats: 0.25 },
        { midi: 60, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 62, beats: 1 },
        { midi: 60, beats: 0.5 }, { midi: 55, beats: 0.25 }, { midi: 60, beats: 0.5 }, { midi: 55, beats: 2 },
      ],
      3: [
        { midi: 60, beats: 0.5 }, { midi: 55, beats: 0.25 }, { midi: 60, beats: 0.5 }, { midi: 55, beats: 0.25 },
        { midi: 60, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 62, beats: 1 },
        { midi: 60, beats: 0.5 }, { midi: 55, beats: 0.25 }, { midi: 60, beats: 0.5 }, { midi: 55, beats: 0.25 },
        { midi: 60, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 62, beats: 2 },
      ],
    },
  },
  {
    // Reescrita em 09/12/2026: faltava o "what a" e o ritmo estava travado.
    // Agora "Ha-ku-na ma-ta-ta / what a won-der-ful phrase / ain't no pass-ing
    // craze" inteiro. Em Dó, como o arranjo da Musicnotes (59 a 65), mais claro
    // que o Sib das fontes. Fontes: noobnotes.net e pianoletternotes (a primeira
    // frase bate nas duas; o resto é do noobnotes). Ritmo estimado.
    id: 'hakuna-matata',
    name: 'Hakuna Matata (O Rei Leão)',
    bpm: 76,
    versions: {
      1: [
        { midi: 64, beats: 0.5 }, { midi: 65, beats: 1 }, { midi: 64, beats: 0.5 }, { midi: 65, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 2 },
      ],
      2: [
        { midi: 64, beats: 0.5 }, { midi: 65, beats: 1 }, { midi: 64, beats: 0.5 }, { midi: 65, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 2 }, { midi: 59, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 62, beats: 0.5 }, { midi: 59, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 64, beats: 2 },
      ],
      3: [
        { midi: 64, beats: 0.5 }, { midi: 65, beats: 1 }, { midi: 64, beats: 0.5 }, { midi: 65, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 2 }, { midi: 59, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 62, beats: 0.5 }, { midi: 59, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 64, beats: 2 },
        { midi: 59, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 64, beats: 2 },
      ],
    },
  },
  // ---------------------------------------------------------------------
  // In The End — Linkin Park (Hybrid Theory, 2000)
  //
  // 1. TRECHO: o riff de piano da introdução — reconhecível na primeira
  //    nota longa seguida do desenho descendente.
  //
  // 2. FONTE: transcrição em nomes de notas (pianokeyboardnotes):
  //    D | A-A-F | E-E-E | (E-F), sobre acordes Dm-C-Bb-C — arranjo em
  //    teclas brancas (Ré menor); o original está um semitom ACIMA, em
  //    Mi♭ menor. Mantive o arranjo em Ré menor: mesma decisão de
  //    praticidade das fontes, e a transposição global não altera o
  //    reconhecimento.
  //
  // 3. TRANSPOSIÇÃO: -12 do arranjo (o riff original toca na oitava 5;
  //    D5=74 estoura o teto): D4=62, A3=57, F3=53, E3=52.
  //
  // 4. NÍVEL 3 fecha no D da repetição do ciclo (2 beats) — mesmo
  //    recurso de 'teen-spirit' e 'popipo': o riff é um loop, e o D de
  //    retorno é o que dá sensação de fechamento.
  //
  // 5. BPM 66: original ~105.
  // ---------------------------------------------------------------------
  {
    // Revisada em 02/12/2026: o riff do piano sobe da tônica para a quinta
    // (D#-A#-A#-F#-F-F-F-F-F#-D#); a versão antiga descia. Conferido em
    // pianoletternotes.blogspot.com, no tom original.
    id: 'in-the-end',
    name: 'In The End (Linkin Park)',
    bpm: 66,
    versions: {
      1: [
        { midi: 51, beats: 1 }, { midi: 58, beats: 1 }, { midi: 58, beats: 1 },
        { midi: 54, beats: 2 },
      ],
      2: [
        { midi: 51, beats: 1 }, { midi: 58, beats: 1 }, { midi: 58, beats: 1 },
        { midi: 54, beats: 1 }, { midi: 53, beats: 1 }, { midi: 53, beats: 1 },
        { midi: 53, beats: 2 },
      ],
      3: [
        { midi: 51, beats: 1 }, { midi: 58, beats: 1 }, { midi: 58, beats: 1 },
        { midi: 54, beats: 1 }, { midi: 53, beats: 1 }, { midi: 53, beats: 1 },
        { midi: 53, beats: 0.5 }, { midi: 53, beats: 0.5 }, { midi: 54, beats: 0.5 },
        { midi: 51, beats: 2 },
      ],
    },
  },
  // ---------------------------------------------------------------------
  // GÊNEROS NOVOS — 07/12/2026: forró e rap. O banco não tinha nenhuma
  // música brasileira. Regra da equipe: o trecho é a melodia CANTADA do
  // refrão (ou do verso que todo mundo canta), nunca a introdução da
  // sanfona ou um riff, porque o público só reconhece a voz.
  // ---------------------------------------------------------------------
  {
    // Luiz Gonzaga. A voz, não a introdução da sanfona (Sol-Lá-Si-Ré...,
    // que é outro desenho): "Quando olhei a terra ardendo" (nível 3) e o
    // começo de "qual fogueira de São João" fica de fora para o desafio
    // não passar de 10 notas. Transposta de Sol para Dó (60 a 67).
    // Fonte: melodia em código Arduino (wokwi.com/projects/394015579440961537),
    // conferida de memória nota a nota. O ritmo é o da fonte, simplificado.
    id: 'asa-branca',
    name: 'Asa Branca (Luiz Gonzaga)',
    bpm: 76,
    versions: {
      1: [
        { midi: 60, beats: 0.5 }, { midi: 60, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 64, beats: 1 }, { midi: 67, beats: 2 },
      ],
      2: [
        { midi: 60, beats: 0.5 }, { midi: 60, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 64, beats: 1 }, { midi: 67, beats: 1.5 },
        { midi: 67, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 64, beats: 2 },
      ],
      3: [
        { midi: 60, beats: 0.5 }, { midi: 60, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 64, beats: 1 }, { midi: 67, beats: 1.5 },
        { midi: 67, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 60, beats: 1 }, { midi: 65, beats: 2 },
      ],
    },
  },
  {
    // Revisada em 09/12/2026: faltava o Mib do "Been" e a descida Si-Sol antes de
    // subir no "gangsta's". Refrão de L.V., "Been spending most our lives / living
    // in the gangsta's paradise", em Dó menor, tom original (55 a 65). O Sib de
    // passagem em "pa-ra-dise" saiu. Fontes: pianoletternotes (o refrão aparece
    // duas vezes, igual) e Hooktheory (extensão Sol3 a Fá4, igual).
    id: 'gangstas-paradise',
    name: "Gangsta's Paradise (Coolio)",
    bpm: 76,
    versions: {
      1: [
        { midi: 63, beats: 1 }, { midi: 65, beats: 1 }, { midi: 63, beats: 0.5 }, { midi: 62, beats: 1 },
        { midi: 60, beats: 1 }, { midi: 60, beats: 2 },
      ],
      2: [
        { midi: 63, beats: 1 }, { midi: 65, beats: 1 }, { midi: 63, beats: 0.5 }, { midi: 62, beats: 1 },
        { midi: 60, beats: 1 }, { midi: 60, beats: 1 }, { midi: 60, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 60, beats: 0.5 }, { midi: 59, beats: 2 },
      ],
      3: [
        { midi: 63, beats: 1 }, { midi: 65, beats: 1 }, { midi: 63, beats: 0.5 }, { midi: 62, beats: 1 },
        { midi: 60, beats: 1 }, { midi: 60, beats: 1 }, { midi: 60, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 60, beats: 0.5 }, { midi: 59, beats: 1 }, { midi: 55, beats: 0.5 }, { midi: 62, beats: 1 },
        { midi: 63, beats: 1.5 }, { midi: 62, beats: 1.5 }, { midi: 60, beats: 2 },
      ],
    },
  },
  {
    // Revisada em 09/12/2026: as notas eram as do refrão, mas em Sol, sem as
    // notas longas de "long" e "day" e parando antes da subida. Agora em Sib, tom
    // original, "It's been a long day / without you my friend / and I'll tell you
    // all about" (58 a 69). Fontes: pianoletternotes (em Sol, transposta) e
    // Hooktheory (Sib maior, 80 BPM, extensão do refrão).
    id: 'see-you-again',
    name: 'See You Again (Wiz Khalifa e Charlie Puth)',
    bpm: 76,
    versions: {
      1: [
        { midi: 58, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 67, beats: 1.5 },
        { midi: 65, beats: 2 },
      ],
      2: [
        { midi: 58, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 67, beats: 1.5 },
        { midi: 65, beats: 2 }, { midi: 58, beats: 0.5 }, { midi: 60, beats: 0.5 }, { midi: 60, beats: 0.5 },
        { midi: 58, beats: 0.5 }, { midi: 62, beats: 2 },
      ],
      3: [
        { midi: 58, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 65, beats: 0.5 }, { midi: 67, beats: 1.5 },
        { midi: 65, beats: 2 }, { midi: 58, beats: 0.5 }, { midi: 60, beats: 0.5 }, { midi: 60, beats: 0.5 },
        { midi: 58, beats: 0.5 }, { midi: 62, beats: 1.5 }, { midi: 62, beats: 0.5 }, { midi: 65, beats: 0.5 },
        { midi: 67, beats: 0.5 }, { midi: 69, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 65, beats: 0.5 },
        { midi: 62, beats: 2 },
      ],
    },
  },
  // ---------------------------------------------------------------------
  // POP ATUAL — 07/12/2026, pedido da equipe. Mesma regra: voz do refrão.
  // ---------------------------------------------------------------------
  {
    // Reescrita em 09/12/2026: o gancho "let it all go" não foi reconhecido. Agora
    // é a linha cantada do refrão, que sobe Dó# Fá# Sol# Lá e volta. Fá# menor,
    // tom original (61 a 69). Fonte: pianoletternotes.blogspot.com, extensão
    // conferida no Hooktheory. Ressalva: a música fez pouco sucesso (Reino Unido,
    // por volta do 60º lugar) e pode seguir desconhecida para o público.
    id: 'girl-like-me',
    name: 'Girl Like Me (PinkPantheress)',
    bpm: 76,
    versions: {
      1: [
        { midi: 61, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 68, beats: 0.5 }, { midi: 69, beats: 0.5 },
        { midi: 68, beats: 2 },
      ],
      2: [
        { midi: 61, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 68, beats: 0.5 }, { midi: 69, beats: 0.5 },
        { midi: 68, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 64, beats: 1 }, { midi: 64, beats: 2 },
      ],
      3: [
        { midi: 61, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 68, beats: 0.5 }, { midi: 69, beats: 0.5 },
        { midi: 68, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 64, beats: 1 }, { midi: 64, beats: 2 }, { midi: 61, beats: 0.5 },
        { midi: 66, beats: 0.5 }, { midi: 68, beats: 0.5 }, { midi: 69, beats: 0.5 }, { midi: 68, beats: 2 },
      ],
    },
  },
  {
    // Reescrita em 09/12/2026: a versão anterior (só Sol, Lá e Si) não foi
    // reconhecida. Agora é o trecho com a extensão exata do refrão no Hooktheory
    // (Ré4 a Ré5), com o salto de sexta do começo. Sol maior no original, baixada
    // 5 semitons para Ré (57 a 66). Fonte: pianoletternotes.blogspot.com.
    // Ressalva: a ligação nota-sílaba não foi confirmada; conferir de ouvido.
    id: 'manchild',
    name: 'Manchild (Sabrina Carpenter)',
    bpm: 76,
    versions: {
      1: [
        { midi: 57, beats: 1 }, { midi: 57, beats: 0.5 }, { midi: 66, beats: 2.5 }, { midi: 64, beats: 1 },
        { midi: 62, beats: 2 },
      ],
      2: [
        { midi: 57, beats: 1 }, { midi: 57, beats: 0.5 }, { midi: 66, beats: 2.5 }, { midi: 64, beats: 1 },
        { midi: 62, beats: 2 }, { midi: 64, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 66, beats: 1 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 2 },
      ],
      3: [
        { midi: 57, beats: 1 }, { midi: 57, beats: 0.5 }, { midi: 66, beats: 2.5 }, { midi: 64, beats: 1 },
        { midi: 62, beats: 2 }, { midi: 64, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 66, beats: 1 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 1 }, { midi: 62, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 66, beats: 0.5 }, { midi: 62, beats: 2 },
      ],
    },
  },
  // ---------------------------------------------------------------------
  // MÚSICA BRASILEIRA — 07/12/2026. Nenhuma de 2020 a 2026 tinha a voz em
  // fonte aberta; estas têm. Fontes em letras (dó ré mi): pianoletternotes,
  // notasparaflautadoce.blogspot.com e partiturascarlyevandro.wordpress.com.
  // Fora o pianoletternotes, as fontes não marcam duração: o ritmo daqui é
  // estimado pela letra e precisa ser conferido de ouvido.
  // ---------------------------------------------------------------------
  {
    // Michel Teló (2011). "Nossa, nossa / Assim você me mata". As três fontes
    // concordam nas 11 notas (graus 1 1 7 7 6 1 6 1 6 1 6). Transposta de
    // Si para Sol (64 a 67).
    id: 'ai-se-eu-te-pego',
    name: 'Ai Se Eu Te Pego (Michel Teló)',
    bpm: 72,
    versions: {
      1: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 1.5 },
        { midi: 66, beats: 0.5 }, { midi: 66, beats: 2 },
      ],
      2: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 1.5 },
        { midi: 66, beats: 0.5 }, { midi: 66, beats: 1.5 },
        { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 67, beats: 1.5 },
      ],
      3: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 1.5 },
        { midi: 66, beats: 0.5 }, { midi: 66, beats: 1.5 },
        { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 67, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 },
        { midi: 64, beats: 2 },
      ],
    },
  },
  {
    // Reescrita em 09/12/2026: faltavam o Sol repetido e um Mi, e sem eles a frase
    // perdia o balanço. "Olha que coisa mais linda / mais cheia de graça / é ela,
    // menina" com a síncopa do lead sheet (Sol pontuado, Mi Mi Mi Ré, Sol
    // antecipado). Fá maior (62 a 67). Fontes: três blogs de flauta com as notas
    // iguais (inesmcgutti.jimdofree.com, escaletaelira e gabrielollem33.blogspot).
    id: 'garota-de-ipanema',
    name: 'Garota de Ipanema (Tom Jobim)',
    bpm: 80,
    versions: {
      1: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 1.5 }, { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 2 },
      ],
      2: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 1.5 }, { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 1.5 },
        { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 2 },
      ],
      3: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 1.5 }, { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 1.5 },
        { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 1.5 }, { midi: 64, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 2 },
      ],
    },
  },
  {
    // Revisada em 09/12/2026: as notas estavam certas, mas eram poucas. Agora o
    // refrão inteiro: "Avião sem asa / fogueira sem brasa / sou eu assim sem
    // você". Ré maior, baixada da fonte em Sol para o salto agudo caber (57 a 69).
    // Fontes: cifrasparaflauta.wordpress.com e inesmcgutti.jimdofree.com (mesmos
    // intervalos). Discordam na 3ª nota de "sou eu assim" (Ré ou Mi); ficou Ré.
    id: 'fico-assim-sem-voce',
    name: 'Fico Assim Sem Você (Claudinho & Buchecha)',
    bpm: 80,
    versions: {
      1: [
        { midi: 57, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 62, beats: 1 }, { midi: 69, beats: 0.5 },
        { midi: 67, beats: 0.5 }, { midi: 66, beats: 2 },
      ],
      2: [
        { midi: 57, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 62, beats: 1 }, { midi: 69, beats: 0.5 },
        { midi: 67, beats: 0.5 }, { midi: 66, beats: 1 }, { midi: 57, beats: 0.5 }, { midi: 57, beats: 0.5 },
        { midi: 62, beats: 1 }, { midi: 69, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 66, beats: 2 },
      ],
      3: [
        { midi: 57, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 62, beats: 1 }, { midi: 69, beats: 0.5 },
        { midi: 67, beats: 0.5 }, { midi: 66, beats: 1 }, { midi: 57, beats: 0.5 }, { midi: 57, beats: 0.5 },
        { midi: 62, beats: 1 }, { midi: 69, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 66, beats: 1.5 },
        { midi: 66, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 64, beats: 2 },
      ],
    },
  },
  // ---------------------------------------------------------------------
  // MAIS MÚSICA BRASILEIRA — 07/12/2026, segunda leva. Fonte principal:
  // joanir.com, blog aberto com cada nota embaixo da sílaba da letra (por
  // isso o alinhamento é confiável). Nenhuma fonte marca duração: o ritmo é
  // estimado pela letra e precisa ser conferido de ouvido.
  // ---------------------------------------------------------------------
  {
    // Reescrita em 09/12/2026: o verso "Quando eu digo" não foi reconhecido. Agora
    // é o refrão do karaokê, "E nessa loucura de dizer que não te quero". Mi
    // bemol (63 a 68). Fonte: joanir.com (notas sob as sílabas). Ritmo estimado.
    // O refrão abre com quatro Sol iguais: no modo fácil quem identifica é o
    // ritmo, e a música só firma no "de dizer".
    id: 'evidencias',
    name: 'Evidências (Chitãozinho & Xororó)',
    bpm: 72,
    versions: {
      1: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 },
        { midi: 68, beats: 1 }, { midi: 67, beats: 2 },
      ],
      2: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 },
        { midi: 68, beats: 1 }, { midi: 67, beats: 1.5 }, { midi: 65, beats: 0.5 }, { midi: 63, beats: 0.5 },
        { midi: 67, beats: 2 },
      ],
      3: [
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 },
        { midi: 68, beats: 1 }, { midi: 67, beats: 1.5 }, { midi: 65, beats: 0.5 }, { midi: 63, beats: 0.5 },
        { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 67, beats: 0.5 },
        { midi: 68, beats: 1 }, { midi: 67, beats: 2 },
      ],
    },
  },
  {
    // Toquinho (1983). "Numa folha qualquer / eu desenho um sol", em Sol
    // (62 a 67). As duas fontes dão o mesmo desenho; a de flauta escreve "fa",
    // mas a versão em Dó do joanir confirma que é Fá#.
    // Fontes: joanir.com (Aquarela) e notasparaflautadoce.blogspot.com.
    id: 'aquarela',
    name: 'Aquarela (Toquinho)',
    bpm: 70,
    versions: {
      1: [
        { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 1 },
        { midi: 67, beats: 0.5 }, { midi: 66, beats: 1.5 },
      ],
      2: [
        { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 1 },
        { midi: 67, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 64, beats: 2 },
      ],
      3: [
        { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 1 },
        { midi: 67, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 64, beats: 1.5 },
        { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 67, beats: 1 },
        { midi: 67, beats: 0.5 }, { midi: 66, beats: 0.5 }, { midi: 64, beats: 2 },
      ],
    },
  },
  {
    // Los Hermanos (1999). O refrão cantado "Oh, Anna Júlia", duas vezes; o
    // riff da guitarra que vem depois ficou de fora. Baixada 5 semitons para
    // caber no teclado (64 a 69). Fonte: joanir.com (Anna Júlia).
    id: 'anna-julia',
    name: 'Anna Júlia (Los Hermanos)',
    bpm: 76,
    versions: {
      1: [
        { midi: 64, beats: 1 }, { midi: 68, beats: 0.5 }, { midi: 68, beats: 0.5 },
        { midi: 69, beats: 1 }, { midi: 64, beats: 2 },
      ],
      2: [
        { midi: 64, beats: 1 }, { midi: 68, beats: 0.5 }, { midi: 68, beats: 0.5 },
        { midi: 69, beats: 1 }, { midi: 64, beats: 2 },
        { midi: 64, beats: 1 }, { midi: 68, beats: 2 },
      ],
      3: [
        { midi: 64, beats: 1 }, { midi: 68, beats: 0.5 }, { midi: 68, beats: 0.5 },
        { midi: 69, beats: 1 }, { midi: 64, beats: 2 },
        { midi: 64, beats: 1 }, { midi: 68, beats: 0.5 }, { midi: 68, beats: 0.5 },
        { midi: 69, beats: 1 }, { midi: 64, beats: 2 },
      ],
    },
  },
  {
    // Calcinha Preta, forró de banda (anos 2000). "Liga pra mim / eu tenho
    // tantas coisas", em Lá menor (64 a 72). Fonte: joanir.com (Liga pra Mim).
    id: 'liga-pra-mim',
    name: 'Liga pra Mim (Calcinha Preta)',
    bpm: 76,
    versions: {
      1: [
        { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 69, beats: 2.5 },
      ],
      2: [
        { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 69, beats: 2.5 },
        { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 72, beats: 2 },
      ],
      3: [
        { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 69, beats: 2.5 },
        { midi: 64, beats: 0.5 }, { midi: 67, beats: 0.5 }, { midi: 64, beats: 0.5 },
        { midi: 72, beats: 1 }, { midi: 71, beats: 0.5 }, { midi: 69, beats: 0.5 },
        { midi: 67, beats: 2 },
      ],
    },
  },
  {
    // Zé Felipe e Ana Castela (2025), a única sertaneja atual com fonte
    // aberta. O refrão "Quem só me fez chorar? Tu / Quem só me fez beber",
    // uma oitava abaixo da fonte (55 a 63); o "(A solidão)" do fundo ficou
    // de fora. Fonte: joanir.com (Sua Boca Mente).
    id: 'sua-boca-mente',
    name: 'Sua Boca Mente (Zé Felipe e Ana Castela)',
    bpm: 72,
    versions: {
      1: [
        { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 60, beats: 0.5 },
        { midi: 58, beats: 0.5 }, { midi: 57, beats: 1.5 },
      ],
      2: [
        { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 60, beats: 0.5 },
        { midi: 58, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 55, beats: 1 },
        { midi: 62, beats: 0.5 }, { midi: 60, beats: 2 },
      ],
      3: [
        { midi: 62, beats: 0.5 }, { midi: 62, beats: 0.5 }, { midi: 60, beats: 0.5 },
        { midi: 58, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 55, beats: 1 },
        { midi: 62, beats: 0.5 }, { midi: 60, beats: 1.5 },
        { midi: 63, beats: 0.5 }, { midi: 63, beats: 0.5 }, { midi: 62, beats: 0.5 },
        { midi: 60, beats: 0.5 }, { midi: 58, beats: 0.5 }, { midi: 57, beats: 2 },
      ],
    },
  },
  {
    // Entrou em 07/12/2026 a pedido da equipe: a música do Canal Mii do Wii
    // (tema instrumental, vale a melodia principal). O original fica em Ré e
    // chega a Dó#5; baixada 2 semitons para Dó, só teclas brancas (59 a 71).
    // A anacruse Dó#-Ré do começo ficou de fora (a versão fácil da fonte
    // também omite). Não é a "Wii Sports" retirada em 02/12/2026.
    // Fonte: pianoletternotes.blogspot.com (Mii Channel Theme, versões hard e
    // fácil, que batem entre si).
    id: 'mii-channel',
    name: 'Canal Mii (Wii)',
    bpm: 74,
    versions: {
      1: [
        { midi: 64, beats: 1 },
        { midi: 67, beats: 0.5 },
        { midi: 71, beats: 1 },
        { midi: 67, beats: 1 },
        { midi: 64, beats: 1 },
      ],
      2: [
        { midi: 64, beats: 1 },
        { midi: 67, beats: 0.5 },
        { midi: 71, beats: 1 },
        { midi: 67, beats: 1 },
        { midi: 64, beats: 0.5 },
        { midi: 60, beats: 0.5 },
        { midi: 60, beats: 0.5 },
        { midi: 60, beats: 2.5 },
      ],
      3: [
        { midi: 64, beats: 1 },
        { midi: 67, beats: 0.5 },
        { midi: 71, beats: 1 },
        { midi: 67, beats: 1 },
        { midi: 64, beats: 0.5 },
        { midi: 60, beats: 0.5 },
        { midi: 60, beats: 0.5 },
        { midi: 60, beats: 2.5 },
        { midi: 59, beats: 0.5 },
        { midi: 60, beats: 0.5 },
        { midi: 64, beats: 0.5 },
        { midi: 67, beats: 0.5 },
        { midi: 71, beats: 1 },
        { midi: 67, beats: 2 },
      ],
    },
  },
  {
    // Entrou em 09/12/2026 a pedido da equipe: "Saria's Song" (Lost Woods), de
    // The Legend of Zelda: Ocarina of Time. Tema instrumental: vale a melodia
    // principal. Fá lídio, só teclas brancas, uma oitava abaixo do original
    // (53 a 64). Os cortes caem em fim de frase: o desenho Fá-Lá-Si (nível 1,
    // a "cara" da música), ele repetido (nível 2) e a frase até o Ré (nível 3).
    // Fonte: pianoletternotes.blogspot.com (Saria's Song, Legend of Zelda), com
    // ritmo; notas conferidas no stlocarina.com.
    id: 'sarias-song',
    name: "Saria's Song (Zelda: Ocarina of Time)",
    bpm: 76,
    versions: {
      1: [
        { midi: 53, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 59, beats: 2 },
      ],
      2: [
        { midi: 53, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 59, beats: 1 },
        { midi: 53, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 59, beats: 2 },
      ],
      3: [
        { midi: 53, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 59, beats: 1 },
        { midi: 53, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 59, beats: 1 },
        { midi: 53, beats: 0.5 }, { midi: 57, beats: 0.5 }, { midi: 59, beats: 0.5 },
        { midi: 64, beats: 0.5 }, { midi: 62, beats: 2 },
      ],
    },
  },
];

export function pickRandomMelody(excludeId) {
  let pool = MELODIES.filter((m) => m.id !== excludeId);
  if (pool.length === 0) pool = MELODIES;
  return pool[Math.floor(Math.random() * pool.length)];
}

// Modo fácil: quantas notas cada estágio usa. As notas são o começo da versão
// mais longa (nível 3) da mesma música, então a melodia cresce de estágio em
// estágio (2, depois 4, depois 6 notas) sem precisar de transcrições novas.
export const NOTAS_MODO_FACIL = { 1: 2, 2: 4, 3: 6 };

// modo: 'facil' | 'desafio'. O modo desafio usa as versões escritas para
// cada nível (o funcionamento original do jogo).
export function resolveMelody(melody, level, modo = 'desafio') {
  if (modo === 'facil') {
    const longa = melody.versions[3] || melody.versions[2] || melody.versions[1];
    const qtd = NOTAS_MODO_FACIL[level] || NOTAS_MODO_FACIL[1];
    const notes = longa.slice(0, qtd).map((n) => ({ ...n }));
    // A última nota ganha pelo menos 1,5 tempo: o trecho cortado termina com
    // respiro, em vez de parar seco numa colcheia.
    const ultima = notes[notes.length - 1];
    if (ultima && ultima.beats < 1.5) ultima.beats = 1.5;
    return { id: melody.id, name: melody.name, bpm: melody.bpm, notes };
  }
  const notes = melody.versions[level] || melody.versions[1];
  return {
    id: melody.id,
    name: melody.name,
    bpm: melody.bpm,
    notes,
  };
}
