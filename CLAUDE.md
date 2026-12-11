# Piano Playground (Piano Interativo)

Aplicativo desktop do projeto Conectando (UFC Virtual) que une três jogos com teclado MIDI
(AKAI MPK Mini) ou teclado do computador: Genius do Piano, Piano Tipográfico e Piano Gelatina.
Repositório: github.com/ProjetoConectandoUFC/pianoplayground (branch de trabalho: `main`).

## Comandos

- `npm install` e depois `npm run dev` (navegador; Chrome/Edge para Web MIDI)
- `npm run electron:dev` (desktop)
- `npm run build` (Vite) e `npx tsc --noEmit -p .` (checagem de tipos) antes de dar algo por pronto
- Instaladores: `npm run dist:win` / `npm run dist:mac` (o workflow `build-installers.yml` gera em tags `v*`)

## Mapa do código

- `src/App.tsx`: monta os três jogos. O Genius fica sempre montado (só oculto); Tipográfico e Gelatina montam e desmontam.
- `src/genius/`: JS vanilla montado direto no DOM (`renderer.js`, `game.js`, `piano.js`, `melodies.js`, `tomates.js`, `espelho.js` para o telão). CSS escopado em `.genius-root` (`genius.css`).
- `src/gelatina/`: React + motor em texto (`services/gelatinaEngine.ts`). Fontes e cores em `constants.ts` (`TODAS_AS_FONTES`).
- `src/typographic/`: Piano Tipográfico (React).
- `src/shared/`: entrada MIDI/teclado, janela de projeção (`projectionWindow.ts`) e a moldura comum (`ui/`: gaveta, barra, `LacosFundo`, tokens em `ui.css`).
- `src/fonts.ts`: fontes do Google embutidas via `@fontsource`. As que não vêm de pacote ficam em `public/fontes`, declaradas no `index.html`, com licenças em `LICENCAS.txt` e `OFL-*.txt`.
- `src/assets/`: imagens e áudio (catálogo em `src/assets/LEIA-ME.md`).

## Regras do projeto

- O app precisa funcionar 100% offline (Electron em evento). Nada de CDN ou Google Fonts por link: fonte nova entra como arquivo em `public/fontes` (ou pacote `@fontsource`) e licença junto.
- Toda fonte do menu do Gelatina precisa ter ó, é, á próprios. Acento composto de outra fonte foi rejeitado pela equipe (09/11/2026).
- Visual segue o Design System Conectando: cores chapadas, sem gradiente, sem desfoque, sombras chapadas, Poppins na interface. Cores de identidade: rosa #FF6776, turquesa #24C0C0, céu #3BB8FF, rosa antigo #DD6A75, laranja #D86F33, azul médio #4074B2, roxo #A740B2.
- Textos da interface em português do Brasil, tratando por "você". Não usar travessão (só em diálogos).
- Comentários do código em português, explicando o porquê das escolhas.
- Preferências salvas em localStorage mudam de formato com flags de migração (ex.: `coresIdentidadeV2`, `lacosV2`); siga esse padrão.
- A janela de projeção (telão) precisa refletir qualquer mudança visual; teste os dois.
- Melodias do Genius: o trecho é a parte mais tocada e reconhecida da música, seja o refrão cantado ou um riff marcante (Smoke on the Water, Smells Like Teen Spirit). Substitui a regra de 07/12 que proibia riff (09/12/2026). As 17 aprovadas pela equipe estão listadas nas decisões do Genius: não mexer nelas sem pedido.
- Registre decisões novas em `docs/decisoes/` (data, o que mudou, por quê).

## Histórico de decisões

Leia antes de mexer em cada jogo:

- `docs/decisoes/genius-layout-decisoes.md`: Genius (tela, tutorial obrigatório e desafio, dificuldade fácil, médio ou difícil escolhida na tela inicial, tomate, telão, tamanho do piano, indicação de fase memorizar/tocar, prazo da próxima nota, cartões sem pontuação, avanço automático de estágio em 3 s, engrenagem oculta só na vez do jogador, regra do refrão cantado e banco por gênero), laços e cores dos pianos.
- `docs/decisoes/genius-dificuldade-por-notas.md`: quantidade de notas de cada música do Genius e divisão em fácil, média e difícil (refazer se o banco mudar).
- `docs/decisoes/gelatina-fontes-decisoes.md`: fontes do Gelatina.
- `docs/decisoes/gelatina-sombra-decisoes.md`: sombra das letras do Gelatina (opcional, desligada por padrão).
- `docs/decisoes/gelatina-repouso-sem-distorcao.md`: letras do Gelatina sem distorção em repouso (escala igual na largura e na altura).
- `docs/decisoes/gelatina-maiuscula-e-tamanho-das-notas.md`: maiúscula inicial reforçada por fonte, tamanho equilibrado entre as notas, divisão em linhas fixa pelo formato da tela, espaço entre notas padronizado, espaçamento natural entre letras e as fontes só de maiúsculas.
- `docs/decisoes/gelatina-inclinacao-das-notas.md`: inclinação das notas (-15° a 15° desde 16/11, travada em inteiros; todas iguais ou cada nota com a sua).
- `docs/decisoes/gelatina-expressao-do-arranjo.md`: curva das linhas (padrão reto), notas repetidas pela tela (1 a 6 vezes) e extremos ampliados dos ajustes (LIMITES), o encaixe sem sobreposição que afasta antes de encolher, para preencher a tela, e a densidade padrão em 100%. A palavra de cada nota é um bloco só: mexer nas letras uma a uma foi testado e rejeitado.
- `docs/decisoes/gelatina-volume-do-som.md`: volume geral do som do Gelatina em 1,0 (era 0,22, muito baixo no evento) com limitador, no nível do Genius.
