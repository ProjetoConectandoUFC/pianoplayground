import { buildPiano, clearAll, setKeyLabels } from './piano.js';
import { initMidi, on as onMidi } from './midi.js';
import { pickRandomMelody, resolveMelody, MELODIES, DIFICULDADES } from './melodies.js';
import * as Game from './game.js';
import {
  primeAudio,
  playWinJingle,
  playLoseJingle,
  playChampionJingle,
  playFireworks,
  cancelCelebrationSounds,
  playSplat,
  playBoo,
  stopBoo,
  preloadBoo,
} from './audio.js';
import { initTomates, throwTomatoes, clearTomatoes } from './tomates.js';
import { startConfetti, stopConfetti } from './confetti.js';
import { setupDebugUi, showPanel as showDebugPanel, hidePanel as hideDebugPanel, dlog, midiName } from './debug.js';
import { getInputMode, onInputModeChange } from '../shared/inputMode';
import { attachKeyboard, MIDI_TO_LABEL } from '../shared/keyboardInput';
import { publicarStatus } from '../shared/ui/statusEntrada';

// Inicializa o Genius UMA vez sobre o markup já injetado no documento e devolve
// { activate, deactivate }. A alternância com o Piano Tipográfico NÃO desmonta o
// Genius — apenas liga/desliga os listeners globais (teclado/clique) e zera a
// partida — para não duplicar os handlers singleton dos módulos (game/midi/debug).
let started = false;

export function initGenius() {
  const ui = {
    app: document.getElementById('app'),
    fase: document.getElementById('fase'),
    faseTexto: document.getElementById('fase-texto'),
    faseNotas: document.getElementById('fase-notas'),
    fasePrazo: document.getElementById('fase-prazo'),
    fasePrazoBarra: document.getElementById('fase-prazo-barra'),
    fasePrazoTexto: document.getElementById('fase-prazo-texto'),
    stageIndicator: document.getElementById('stage-indicator'),
    message: document.getElementById('message'),
    melodyName: document.getElementById('melody-name'),
    startBtn: document.getElementById('start-btn'),
    piano: document.getElementById('piano'),
    countdown: document.getElementById('countdown'),
    overlay: document.getElementById('overlay'),
    overlayTitle: document.getElementById('overlay-title'),
    overlayBadge: document.getElementById('overlay-badge'),
    overlayScore: document.getElementById('overlay-score'),
    overlayStars: document.getElementById('overlay-stars'),
    overlaySub: document.getElementById('overlay-sub'),
    overlayBtn: document.getElementById('overlay-btn'),
    overlayBtn2: document.getElementById('overlay-btn-2'),
    picker: document.getElementById('melody-picker'),
    pickerLevel: document.getElementById('picker-level'),
    pickerList: document.getElementById('picker-list'),
    pickerClose: document.getElementById('picker-close'),
    settingsBtn: document.getElementById('settings-btn'),
    topbar: document.querySelector('.genius-root .topbar'),
    settingsPanel: document.getElementById('settings-panel'),
    settingSameMelody: document.getElementById('setting-same-melody'),
    settingConsole: document.getElementById('setting-console'),
    settingTomate: document.getElementById('setting-tomate'),
    settingSomJogador: document.getElementById('setting-som-jogador'),
    tomates: document.getElementById('tomates'),
    settingsMelodias: document.getElementById('settings-melodias'),
    modoBtns: Array.from(document.querySelectorAll('#settings-panel [data-modo]')),
    modoDica: document.getElementById('setting-modo-dica'),
    // Dificuldade: os botões da tela inicial e os da gaveta (data-dificuldade)
    dificuldadeBtns: Array.from(document.querySelectorAll('[data-dificuldade]')),
    dificuldadeInicial: document.getElementById('dificuldade-inicial'),
  };

  const MAX_LEVEL = 3;
  const TIER_LABELS = {
    0: 'Sem brinde',
    1: 'Brinde Nível 1',
    2: 'Brinde Nível 2',
    3: 'Brinde Premium',
  };

  let midiConnected = false;
  let midiStatus = { connected: false, deviceName: null, error: null };
  let isActive = false;       // Genius em foco (visível)?
  let detachKeyboard = null;  // limpeza do listener de teclado do computador

  const isKeyboardMode = () => getInputMode() === 'keyboard';
  // Pronto para jogar: no modo teclado não depende de dispositivo MIDI.
  const inputReady = () => isKeyboardMode() || midiConnected;
  const idleMessage = () => {
    // Pronto para jogar: o convite do layout aprovado. No modo Teclado as
    // letras de Q a U e de Z a M aparecem sobre as teclas do piano.
    if (isKeyboardMode() || midiConnected) return 'Ouça a melodia e repita no teclado.';
    return 'Conecte um teclado MIDI compatível com MPK Mini.';
  };
  let currentLevel = 1;
  let lastMelodyId = null;
  let nextAction = 'restart'; // 'continue' | 'restart' | 'desafio' | 'repetir' | 'rodizio'
  let nextAction2 = null;     // ação do botão secundário (só no fim do tutorial)
  // Avanço automático entre estágios (07/12/2026): o cartão "Estágio N
  // conquistado!" passa sozinho em 3 s, para a fila do estande andar sem
  // depender de alguém clicar. O botão continua e adianta o avanço.
  const AVANCO_AUTO_S = 3;
  let avancoTimer = null;

  // Modo de jogo: 'tutorial' (2, 4 e 6 notas) ou 'desafio' (as versões completas
  // de cada nível, o funcionamento original). O tutorial se chamava "modo
  // fácil" até 11/12/2026 (só o nome mudou). O jogo sempre abre no tutorial;
  // a troca é pela gaveta ou pelo convite ao fim do tutorial.
  let modo = 'tutorial';
  // Dificuldade (11/12/2026): escolhida na tela inicial, vale para o tutorial e
  // para o desafio que vem em seguida. Só sorteia músicas do próprio grupo,
  // pela quantidade de notas (dificuldadeDe, em melodies.js).
  let dificuldade = 'facil';
  // A equipe marcou Desafio na gaveta: o próximo Iniciar partida pula o tutorial
  let desafioPelaGaveta = false;
  const ROTULO_DIFICULDADE = { facil: 'fácil', medio: 'médio', dificil: 'difícil' };
  // Modo tomate: começa desligado a cada execução; liga pela gaveta.
  let tomatoMode = false;
  // Invalida a derrota "atrasada" do modo tomate (o cartão espera os
  // tomates caírem) quando a partida muda antes disso.
  let loseToken = 0;
  initTomates(ui.tomates);

  const MODO_DICAS = {
    tutorial: 'Tutorial: 2, 4 e 6 notas nos três estágios. Ao vencer os três, o jogo oferece o desafio.',
    desafio: 'Desafio: as melodias completas de cada estágio, valendo os brindes.',
  };

  // Modo de sorteio: por padrão, a mesma música é executada nos 3 níveis
  // (apenas em comprimentos diferentes). Alternar via menu para randomizar.
  let sameMelodyMode = true;
  let currentBaseMelody = null;

  buildPiano(ui.piano);

  function setMessage(text) { ui.message.textContent = text; }
  function setMelodyName(text) { ui.melodyName.textContent = text; }

  // fase: o que a pílula anuncia (na tela inicial, o que o Iniciar partida vai começar)
  function showStageIndicator(level, fase = modo) {
    const rotuloModo = `${fase === 'tutorial' ? 'Tutorial' : 'Desafio'} ${ROTULO_DIFICULDADE[dificuldade]}`;
    ui.stageIndicator.innerHTML = `<span class="stage-modo">${rotuloModo} · </span>Estágio ${level} de ${MAX_LEVEL}`;
    ui.stageIndicator.classList.remove('hidden', 'lv1', 'lv2', 'lv3');
    ui.stageIndicator.classList.add(`lv${level}`);
  }
  function hideStageIndicator() {
    ui.stageIndicator.classList.add('hidden');
  }

  // ─── Faixa de fase: memorizar ou tocar (23/11/2026) ───
  // Nos testes com o público, a frase pequena ("Ouça e veja a melodia…" /
  // "Sua vez!") não bastava: muita gente tocava durante a demonstração ou não
  // percebia que ela tinha acabado. A fase agora aparece em quatro canais ao
  // mesmo tempo: faixa grande no lugar do título, contorno do piano na cor da
  // fase, uma bolinha por nota (quantas faltam) e um sinal sonoro na virada.
  // O atributo data-fase fica no #app (o espelho do telão copia), e o CSS
  // troca título, faixa e contorno a partir dele.
  const FASE_TEXTO = { memorizar: 'Memorize', tocar: 'Sua vez!' };
  function mostrarFase(fase, total) {
    ui.app.dataset.fase = fase;
    ui.faseTexto.textContent = FASE_TEXTO[fase];
    ui.faseNotas.innerHTML = '<span class="fase-nota"></span>'.repeat(total || 0);
    ui.fase.classList.remove('hidden');
  }
  function esconderFase() {
    delete ui.app.dataset.fase;
    ui.fase.classList.add('hidden');
    ui.fase.classList.remove('balanca-a', 'balanca-b');
    ui.faseNotas.innerHTML = '';
    esconderPrazo();
  }
  // Acende as bolinhas até a nota `feitas` (1 = primeira); a última acesa
  // ganha um pulo, para o olho acompanhar a nota da vez.
  function marcarNotas(feitas) {
    const bolinhas = ui.faseNotas.children;
    for (let i = 0; i < bolinhas.length; i++) {
      bolinhas[i].classList.toggle('feita', i < feitas);
      bolinhas[i].classList.toggle('atual', i === feitas - 1);
    }
  }
  Game.on('progresso', ({ feitas }) => marcarNotas(feitas));

  // ─── Prazo da próxima nota (23/11/2026) ───
  // O jogo já encerrava a rodada por "Tempo esgotado" quando o jogador ficava
  // parado, mas sem avisar. Agora a vez do jogador mostra uma barra que
  // esvazia e os segundos restantes; nos 3 últimos, os dois ficam coral.
  // A barra anda por animação CSS (duração em --prazo-ms), alternando duas
  // classes para reiniciar a cada nota também no telão. O texto é atualizado
  // a cada 200ms (o espelho copia o texto).
  const PRAZO_URGENTE_MS = 3000;
  let prazoFim = 0;
  let prazoPrimeira = false;
  let prazoTimer = null;
  let prazoPar = false;
  function atualizarPrazoTexto() {
    const resta = Math.max(0, prazoFim - performance.now());
    const s = Math.ceil(resta / 1000);
    // O texto diz a regra inteira: o tempo e o que acontece quando ele acaba
    ui.fasePrazoTexto.textContent =
      `${s} s para a ${prazoPrimeira ? 'primeira' : 'próxima'} nota, ou a rodada acaba`;
    ui.fasePrazo.classList.toggle('urgente', resta <= PRAZO_URGENTE_MS);
  }
  function pararPrazo() {
    if (prazoTimer) { clearInterval(prazoTimer); prazoTimer = null; }
  }
  Game.on('prazo', ({ ms, primeira }) => {
    pararPrazo();
    if (ms == null) {
      // Fim da vez (acerto final ou derrota): a barra para onde estava
      ui.fasePrazo.classList.add('parado');
      return;
    }
    prazoFim = performance.now() + ms;
    prazoPrimeira = !!primeira;
    prazoPar = !prazoPar;
    ui.fasePrazo.style.setProperty('--prazo-ms', `${ms}ms`);
    ui.fasePrazo.classList.remove('hidden', 'parado', 'corre-a', 'corre-b');
    ui.fasePrazo.classList.add(prazoPar ? 'corre-a' : 'corre-b');
    atualizarPrazoTexto();
    prazoTimer = setInterval(atualizarPrazoTexto, 200);
  });
  function esconderPrazo() {
    pararPrazo();
    ui.fasePrazo.classList.add('hidden');
    ui.fasePrazo.classList.remove('urgente', 'parado', 'corre-a', 'corre-b');
  }
  // Tocou durante a demonstração: a faixa balança, avisando que ainda não é a
  // vez. Alterna entre duas classes (duas animações iguais com nomes
  // diferentes) para reiniciar o balanço também no telão, que só recebe a
  // classe final de cada mudança.
  let balancoPar = false;
  Game.on('cedo', () => {
    balancoPar = !balancoPar;
    ui.fase.classList.remove('balanca-a', 'balanca-b');
    ui.fase.classList.add(balancoPar ? 'balanca-a' : 'balanca-b');
  });

  function showCountdown(n) {
    ui.countdown.innerHTML = `<div class="countdown-num">${n}</div>`;
    ui.countdown.classList.remove('hidden');
  }
  function hideCountdown() {
    ui.countdown.classList.add('hidden');
    ui.countdown.innerHTML = '';
  }

  function cancelarAvancoAuto() {
    if (avancoTimer) { clearInterval(avancoTimer); avancoTimer = null; }
  }

  function hideOverlay() {
    cancelarAvancoAuto();
    ui.overlay.classList.add('hidden');
    hideSecondButton();
    ui.overlay.classList.remove('win', 'lose', 'champion');
    stopConfetti();
    cancelCelebrationSounds();
    stopBoo(); // nova rodada ou volta ao início: a vaia para
  }

  function setOverlayBadge(tier) {
    ui.overlayBadge.style.display = 'inline-block';
    // No tutorial não há brindes: a etiqueta só diz o modo.
    if (modo === 'tutorial') {
      ui.overlayBadge.className = 'tier-badge facil';
      ui.overlayBadge.textContent = 'Tutorial';
      return;
    }
    ui.overlayBadge.className = `tier-badge t${tier}`;
    ui.overlayBadge.textContent = TIER_LABELS[tier];
  }

  function showSecondButton(text, action) {
    ui.overlayBtn2.textContent = text;
    ui.overlayBtn2.classList.remove('hidden');
    nextAction2 = action;
  }
  function hideSecondButton() {
    ui.overlayBtn2.classList.add('hidden');
    nextAction2 = null;
  }

  // Pontuação e estrelas saíram dos cartões (23/11/2026): acertar as notas já
  // vale para passar, então um número de 0 a 100 e de 1 a 3 estrelas entre os
  // estágios confundia o público. Os elementos continuam no markup, ocultos.
  function esconderPontuacao() {
    ui.overlayScore.style.display = 'none';
    ui.overlayStars.style.display = 'none';
  }

  // Fim do tutorial com os três estágios vencidos: convite ao desafio.
  function showEasyComplete() {
    ui.overlay.classList.remove('hidden', 'lose', 'win');
    ui.overlay.classList.add('win', 'champion');
    ui.overlayTitle.textContent = 'Tutorial concluído!';
    ui.overlayTitle.className = 'overlay-title win';
    setOverlayBadge(3);
    esconderPontuacao();
    ui.overlaySub.textContent = 'Você venceu os três estágios. Que tal encarar as melodias completas no desafio?';
    ui.overlayBtn.textContent = 'Avançar para o desafio →';
    nextAction = 'desafio';
    showSecondButton('Jogar o tutorial de novo', 'restart');
  }

  function showInterimWin({ level }) {
    ui.overlay.classList.remove('hidden', 'lose', 'champion');
    ui.overlay.classList.add('win');
    ui.overlayTitle.textContent = `Estágio ${level} conquistado!`;
    ui.overlayTitle.className = 'overlay-title win';
    setOverlayBadge(level);
    esconderPontuacao();
    ui.overlaySub.textContent = 'Você acertou todas as notas. No próximo estágio, a melodia fica mais longa.';
    nextAction = 'continue';
    // Contagem no próprio botão, para o jogador saber que vai passar sozinho
    // (o telão espelha o texto). Clicar adianta; ESC ou trocar de jogo
    // cancelam pelo hideOverlay.
    cancelarAvancoAuto();
    let resta = AVANCO_AUTO_S;
    ui.overlayBtn.textContent = `Próximo estágio em ${resta} s →`;
    avancoTimer = setInterval(() => {
      resta -= 1;
      if (resta > 0) {
        ui.overlayBtn.textContent = `Próximo estágio em ${resta} s →`;
        return;
      }
      cancelarAvancoAuto();
      runAction('continue');
    }, 1000);
  }

  function showChampion() {
    ui.overlay.classList.remove('hidden', 'lose', 'win');
    ui.overlay.classList.add('win', 'champion');
    ui.overlayTitle.textContent = 'Mestre do Piano!';
    ui.overlayTitle.className = 'overlay-title win';
    setOverlayBadge(3);
    esconderPontuacao();
    ui.overlaySub.textContent = 'Procure nossa equipe no stand pra retirar o Brinde Premium!';
    // Fim do desafio: a próxima pessoa volta à tela inicial para escolher a
    // dificuldade e começa pelo tutorial
    ui.overlayBtn.textContent = 'Nova partida';
    nextAction = 'rodizio';
  }

  // Quantos tomates: quanto mais cedo o erro, mais tomates. 8 na primeira
  // nota, caindo em linha reta até 2 na última.
  const TOMATES_MAX = 8;
  const TOMATES_MIN = 2;
  function tomatoCount(pos, total) {
    if (!total || total <= 1) return TOMATES_MAX;
    const p = Math.min(Math.max(pos, 1), total);
    const frac = (p - 1) / (total - 1);
    return Math.round(TOMATES_MAX - frac * (TOMATES_MAX - TOMATES_MIN));
  }

  // Título da derrota quando o jogador levou tomates
  let lastLoseKind = null;
  function tomatoTitle() {
    return tomatoMode && lastLoseKind ? 'Tomatada!' : null;
  }

  function showFinalLose({ reason, level }) {
    const tier = Math.max(0, level - 1);
    ui.overlay.classList.remove('hidden', 'win', 'champion');
    ui.overlay.classList.add(tier === 0 ? 'lose' : 'win');
    ui.overlayScore.style.display = 'none';
    ui.overlayStars.style.display = 'none';

    if (modo === 'tutorial') {
      // Sem brindes no tutorial: só o incentivo para tentar de novo.
      ui.overlay.classList.remove('win');
      ui.overlay.classList.add('lose');
      ui.overlayTitle.textContent = tomatoTitle() || 'Quase lá!';
      ui.overlayTitle.className = 'overlay-title lose';
      setOverlayBadge(0);
      ui.overlaySub.textContent = `${reason || ''} Respire fundo e tente outra vez, você consegue!`;
      ui.overlayBtn.textContent = 'Tentar a mesma música';
      nextAction = 'repetir';
      showSecondButton('Nova música', 'restart');
      return;
    }

    if (tier === 0) {
      ui.overlayTitle.textContent = tomatoTitle() || 'Quase lá!';
      ui.overlayTitle.className = 'overlay-title lose';
      setOverlayBadge(0);
      ui.overlaySub.textContent = `${reason || ''} Respire fundo e tente outra vez, você consegue!`;
    } else {
      ui.overlayTitle.textContent = `Brinde Nível ${tier} conquistado!`;
      ui.overlayTitle.className = 'overlay-title win';
      setOverlayBadge(tier);
      const congrats = tier === 2
        ? 'Mandou muito bem! Procure nossa equipe pra retirar seu brinde.'
        : 'Parabéns! Procure nossa equipe pra retirar seu brinde.';
      ui.overlaySub.textContent = congrats;
    }
    // Sem brinde: o principal é tentar de novo a mesma música. Com brinde, o
    // principal segue sendo a nova partida (a fila do estande anda) e a
    // repetição fica como segunda opção.
    // "Nova partida" no desafio sempre faz o rodízio: volta à tela inicial,
    // no tutorial, para a próxima pessoa escolher a dificuldade.
    if (tier === 0) {
      ui.overlayBtn.textContent = 'Tentar a mesma música';
      nextAction = 'repetir';
      showSecondButton('Nova partida', 'rodizio');
    } else {
      ui.overlayBtn.textContent = 'Nova partida';
      nextAction = 'rodizio';
      showSecondButton('Tentar a mesma música', 'repetir');
    }
  }

  function updateButton() {
    const idle = Game.getState() === Game.States.IDLE;
    const enabled = inputReady() && idle;
    ui.startBtn.disabled = !enabled;
    ui.startBtn.style.display = idle ? '' : 'none';
    // A escolha de dificuldade da tela inicial só aparece antes da partida
    if (ui.dificuldadeInicial) ui.dificuldadeInicial.classList.toggle('hidden', !idle);
    // A lista de melodias (na gaveta) só vale antes da demonstração começar
    if (ui.settingsMelodias) ui.settingsMelodias.disabled = !pickerAllowed();
  }

  // Estados em que a lista de melodias (modo desenvolvedor) pode ser aberta
  function pickerAllowed() {
    const okStates = [Game.States.IDLE, Game.States.INTRO, Game.States.COUNTDOWN];
    return okStates.includes(Game.getState());
  }
  function openPickerIfAllowed() {
    if (!pickerAllowed()) return;
    const level = Game.getState() === Game.States.IDLE ? 1 : currentLevel;
    showMelodyPicker(level);
  }

  // Configurações disponíveis em todo momento, menos na vez do jogador
  // (07/12/2026): abrir a gaveta no meio da resposta cobria o piano e o
  // prazo da próxima nota continuava correndo. Fora isso (tela inicial,
  // contagem, demonstração e cartões) a equipe precisa poder trocar modo,
  // melodia ou tomate sem esperar a rodada acabar.
  function syncConfigDisponivel(state) {
    const vezDoJogador = state === Game.States.INPUT;
    ui.topbar.classList.toggle('vez-jogador', vezDoJogador);
    ui.settingsBtn.disabled = vezDoJogador;
    if (vezDoJogador) closeSettings();
  }

  Game.on('state', ({ state, payload }) => {
    syncConfigDisponivel(state);
    switch (state) {
      case Game.States.IDLE:
        loseToken++;
        clearTomatoes(true);
        hideCountdown();
        esconderFase();
        // Antes da partida a pílula já mostra o estágio de partida (layout aprovado)
        // e a fase que o Iniciar partida vai começar (o tutorial, salvo o
        // Desafio marcado na gaveta)
        showStageIndicator(1, desafioPelaGaveta ? 'desafio' : 'tutorial');
        hideOverlay();
        setMelodyName('');
        ui.message.classList.remove('pulse');
        setMessage(idleMessage());
        break;
      case Game.States.INTRO:
        loseToken++;
        // Tela "lavada" antes da nova rodada
        clearTomatoes(true);
        hideCountdown();
        hideOverlay();
        esconderFase();
        showStageIndicator(payload.level);
        setMessage('Prepare-se!');
        setMelodyName(`Sua música: ${payload.melodyName}`);
        break;
      case Game.States.COUNTDOWN:
        showCountdown(payload.n);
        break;
      case Game.States.DEMO:
        hideCountdown();
        mostrarFase('memorizar', payload.total);
        setMessage('Observe as teclas amarelas e ouça. Espere para tocar.');
        break;
      case Game.States.INPUT:
        mostrarFase('tocar', payload.total);
        setMessage('Toque as mesmas notas, na mesma ordem.');
        // Reinicia animação para dar sinal visual claro de "input aberto"
        ui.message.classList.remove('pulse');
        void ui.message.offsetWidth;
        ui.message.classList.add('pulse');
        break;
      case Game.States.WIN:
        esconderFase();
        if (payload.level < MAX_LEVEL) {
          showInterimWin(payload);
          playWinJingle();
        } else if (modo === 'tutorial') {
          showEasyComplete(payload);
          playChampionJingle();
          startConfetti();
        } else {
          showChampion(payload);
          playChampionJingle();
          startConfetti();
          // Estouros de fogos entram depois do arpejo inicial
          setTimeout(() => playFireworks(7), 700);
        }
        break;
      case Game.States.LOSE: {
        lastLoseKind = payload.kind;
        // A faixa fica (o cartão cobre a tela depois); a bolinha da nota errada
        // ou da que faltou fica em coral, para mostrar onde a sequência parou.
        if (payload.kind !== 'ritmo') {
          const b = ui.faseNotas.children[payload.pos - 1];
          if (b) b.classList.add('erro');
        }
        // Modo tomate: qualquer derrota leva tomate (nota errada, tempo
        // esgotado; a derrota por ritmo não existe mais desde 23/11/2026)
        if (tomatoMode) {
          // Primeiro os tomates (o jogador vê a tela suja), depois o cartão.
          const token = ++loseToken;
          const qtd = tomatoCount(payload.pos, payload.total);
          dlog('info', `Modo tomate: erro na nota ${payload.pos}/${payload.total} → ${qtd} tomates`);
          setMessage('Tomatada!');
          // A vaia da plateia (gravação de 3 s) substitui o jingle de derrota
          playBoo();
          throwTomatoes(qtd, () => playSplat()).then(() => {
            setTimeout(() => {
              if (token !== loseToken || Game.getState() !== Game.States.LOSE) return;
              showFinalLose(payload);
              updateButton();
            }, 650);
          });
        } else {
          showFinalLose(payload);
          playLoseJingle();
        }
        break;
      }
    }
    updateButton();
  });

  // Status no topo: reflete o modo de entrada e o dispositivo MIDI. Agora é
  // mostrado pela barra comum do App (src/shared/ui/statusEntrada.ts).
  function renderStatus() {
    if (isKeyboardMode()) {
      publicarStatus('genius', { texto: 'Teclado do computador', estado: 'ok' });
    } else if (midiStatus.connected) {
      publicarStatus('genius', { texto: `Conectado: ${midiStatus.deviceName ?? 'dispositivo MIDI'}`, estado: 'ok' });
    } else {
      publicarStatus('genius', {
        texto: midiStatus.error ? 'Web MIDI indisponível' : 'Nenhum dispositivo MIDI detectado',
        estado: 'aviso',
      });
    }
    if (Game.getState() === Game.States.IDLE) setMessage(idleMessage());
    updateButton();
  }

  onMidi('status', ({ connected, deviceName, error }) => {
    midiConnected = connected;
    midiStatus = { connected, deviceName, error: error ?? null };
    renderStatus();
  });

  // Modos exclusivos: mensagens MIDI só contam no modo MIDI.
  onMidi('noteOn', (e) => {
    if (isKeyboardMode()) return;
    Game.handleNoteOn(e);
  });

  // ─── Modo teclado do computador ───
  // Liga o listener só quando o Genius está em foco E o modo é "teclado".
  function syncKeyboard() {
    const want = isActive && isKeyboardMode();
    if (want && !detachKeyboard) {
      detachKeyboard = attachKeyboard(window, {
        onNoteOn: ({ midi, time, key }) => {
          dlog('midi', `Teclado [${key}] NoteOn  ${midiName(midi)} (#${midi})`);
          Game.handleNoteOn({ midi, velocity: 100, time });
        },
        onNoteOff: ({ midi, key }) => {
          dlog('midi-off', `Teclado [${key}] NoteOff ${midiName(midi)} (#${midi})`);
        },
      });
      dlog('info', 'Modo teclado ativo: Q 2 W 3 E R 5 T 6 Y 7 U (1ª oitava) · Z S X D C V G B H N J M (2ª oitava)');
    } else if (!want && detachKeyboard) {
      detachKeyboard();
      detachKeyboard = null;
    }
  }

  function applyInputMode() {
    setKeyLabels(isKeyboardMode() ? MIDI_TO_LABEL : null);
    syncKeyboard();
    renderStatus();
  }

  onInputModeChange((mode) => {
    dlog('info', `Modo de entrada: ${mode === 'keyboard' ? 'teclado do computador' : 'MIDI'}`);
    // Trocar de modo no meio da rodada zera a partida (evita misturar entradas).
    if (Game.getState() !== Game.States.IDLE) Game.abort();
    applyInputMode();
  });

  function startRoundAtLevel(level) {
    primeAudio();
    hideOverlay();
    hideCountdown();
    clearAll();

    // No nível 1, ou se o modo é random, sorteamos uma melodia nova.
    // Caso contrário, mantemos a melodia base e tocamos a versão do nível atual.
    if (level === 1 || !sameMelodyMode || !currentBaseMelody) {
      currentBaseMelody = pickRandomMelody(lastMelodyId, dificuldade);
      lastMelodyId = currentBaseMelody.id;
    }

    const resolved = resolveMelody(currentBaseMelody, level, modo);
    Game.startRound(resolved, level);
  }

  function startRoundWithBase(baseMelody, level) {
    primeAudio();
    hideOverlay();
    hideCountdown();
    clearAll();
    currentBaseMelody = baseMelody;
    lastMelodyId = baseMelody.id;
    currentLevel = level;
    const resolved = resolveMelody(baseMelody, level, modo);
    Game.startRound(resolved, level);
  }

  function showMelodyPicker(level) {
    ui.pickerLevel.textContent = String(level);
    ui.pickerList.innerHTML = '';
    for (const m of MELODIES) {
      const noteCount = resolveMelody(m, level, modo).notes.length;
      const btn = document.createElement('button');
      btn.className = 'picker-item';
      btn.innerHTML =
        `${m.name}<span class="picker-meta">${noteCount} notas · ${m.bpm} BPM</span>`;
      btn.addEventListener('click', () => {
        hideMelodyPicker();
        Game.abort();
        startRoundWithBase(m, level);
      });
      ui.pickerList.appendChild(btn);
    }
    ui.picker.classList.remove('hidden');
  }

  function hideMelodyPicker() {
    ui.picker.classList.add('hidden');
  }

  function isPickerOpen() {
    return !ui.picker.classList.contains('hidden');
  }

  ui.pickerClose.addEventListener('click', hideMelodyPicker);
  ui.picker.addEventListener('click', (e) => {
    if (e.target === ui.picker) hideMelodyPicker();
  });

  function startNewGame() {
    currentLevel = 1;
    currentBaseMelody = null; // garante novo sorteio
    startRoundAtLevel(currentLevel);
  }

  // Iniciar partida pela tela inicial começa sempre pelo tutorial (obrigatório
  // antes do desafio), mesmo que a partida anterior tenha sido interrompida no
  // desafio. A exceção é a equipe ter marcado Desafio na gaveta depois disso
  // (desafioPelaGaveta, declarado junto do modo).
  ui.startBtn.addEventListener('click', () => {
    if (!desafioPelaGaveta) setModo('tutorial', { silencioso: true });
    desafioPelaGaveta = false;
    startNewGame();
  });

  function runAction(action) {
    Game.abort();
    if (action === 'continue') {
      currentLevel = Math.min(MAX_LEVEL, currentLevel + 1);
      startRoundAtLevel(currentLevel);
    } else if (action === 'desafio') {
      // O desafio começa com a mesma música que o jogador acabou de vencer
      // no tutorial (do mesmo grupo de dificuldade), agora com as melodias completas.
      setModo('desafio', { silencioso: true });
      currentLevel = 1;
      if (currentBaseMelody) startRoundWithBase(currentBaseMelody, 1);
      else startNewGame();
    } else if (action === 'rodizio') {
      // Rodízio do estande: "Nova partida" no desafio volta à tela inicial no
      // tutorial (desde 11/12/2026 não começa sozinho: a próxima pessoa escolhe
      // a dificuldade antes). pickRandomMelody evita repetir a última música.
      setModo('tutorial', { silencioso: true });
      showStageIndicator(1);
    } else if (action === 'repetir') {
      // Mesma música, mesmo modo, do estágio 1
      currentLevel = 1;
      if (currentBaseMelody) startRoundWithBase(currentBaseMelody, 1);
      else startNewGame();
    } else {
      startNewGame();
    }
  }
  ui.overlayBtn.addEventListener('click', () => runAction(nextAction));
  ui.overlayBtn2.addEventListener('click', () => {
    if (nextAction2) runAction(nextAction2);
  });

  // ─── Modo de jogo (gaveta) ───
  function syncModoUi() {
    for (const b of ui.modoBtns) {
      const on = b.dataset.modo === modo;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (ui.modoDica) ui.modoDica.textContent = MODO_DICAS[modo];
  }
  // Trocar de modo zera a partida (volta à tela inicial), exceto quando o
  // próprio jogo faz a troca para começar o desafio em seguida.
  function setModo(novo, { silencioso = false } = {}) {
    if (novo !== 'tutorial' && novo !== 'desafio') return;
    const mudou = novo !== modo;
    modo = novo;
    syncModoUi();
    if (!mudou) return;
    dlog('info', `Modo de jogo: ${modo === 'tutorial' ? 'tutorial' : 'desafio'}`);
    if (!silencioso) {
      Game.abort();
      showStageIndicator(1);
    }
  }
  for (const b of ui.modoBtns) {
    b.addEventListener('click', (e) => {
      e.currentTarget.blur();
      setModo(b.dataset.modo);
      desafioPelaGaveta = b.dataset.modo === 'desafio';
    });
  }
  syncModoUi();

  // ─── Dificuldade (tela inicial e gaveta) ───
  function syncDificuldadeUi() {
    for (const b of ui.dificuldadeBtns) {
      const on = b.dataset.dificuldade === dificuldade;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  // Trocar a dificuldade zera a partida (volta à tela inicial) e recomeça
  // pelo tutorial: o tutorial é obrigatório antes do desafio.
  function setDificuldade(nova) {
    if (!DIFICULDADES.includes(nova)) return;
    const mudou = nova !== dificuldade;
    dificuldade = nova;
    syncDificuldadeUi();
    if (!mudou) return;
    dlog('info', `Dificuldade: ${ROTULO_DIFICULDADE[dificuldade]}`);
    if (Game.getState() !== Game.States.IDLE) Game.abort();
    desafioPelaGaveta = false;
    setModo('tutorial', { silencioso: true });
    showStageIndicator(1);
  }
  for (const b of ui.dificuldadeBtns) {
    b.addEventListener('click', (e) => {
      e.currentTarget.blur();
      setDificuldade(b.dataset.dificuldade);
    });
  }
  syncDificuldadeUi();

  // Atalhos de teclado:
  //   ESC: fecha o picker; senão fecha a gaveta; senão aborta a rodada atual
  //   A:   abre/fecha a gaveta de configurações, como nos outros dois jogos
  //        (com o picker aberto, fecha o picker). A lista de melodias agora
  //        abre pelo botão "Escolher melodia" da gaveta.
  //        A tecla A não é usada pelo mapeamento de notas do modo teclado.
  // Registrado/removido em activate()/deactivate() para não interferir no
  // Piano Tipográfico quando o Genius não estiver em foco.
  function onKeydown(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === 'Escape') {
      if (isPickerOpen()) { hideMelodyPicker(); return; }
      // Com a gaveta de configurações aberta, o ESC só fecha a gaveta.
      if (!ui.settingsPanel.classList.contains('hidden')) { closeSettings(); return; }
      if (Game.getState() === Game.States.IDLE) return;
      Game.abort();
      return;
    }

    if (e.code === 'KeyA') {
      if (e.repeat) return;
      // Na vez do jogador a gaveta fica fechada (ver syncConfigDisponivel)
      if (Game.getState() === Game.States.INPUT) return;
      if (isPickerOpen()) { hideMelodyPicker(); return; }
      toggleSettings();
    }
  }

  // ─── Menu de configurações (≡) ───
  function toggleSettings() {
    ui.settingsPanel.classList.toggle('hidden');
  }
  function closeSettings() {
    ui.settingsPanel.classList.add('hidden');
  }
  function onDocClick(e) {
    if (ui.settingsPanel.classList.contains('hidden')) return;
    if (ui.settingsPanel.contains(e.target)) return;
    if (e.target === ui.settingsBtn) return;
    closeSettings();
  }
  ui.settingsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleSettings();
  });
  if (ui.settingsMelodias) {
    ui.settingsMelodias.addEventListener('click', () => {
      closeSettings();
      openPickerIfAllowed();
    });
  }
  ui.settingSameMelody.addEventListener('change', (e) => {
    sameMelodyMode = e.target.checked;
  });
  ui.settingSomJogador.addEventListener('change', (e) => {
    Game.setPlayerSound(e.target.checked);
    dlog('info', `Som das notas do jogador: ${e.target.checked ? 'ligado' : 'desligado'}`);
  });
  ui.settingTomate.addEventListener('change', (e) => {
    tomatoMode = e.target.checked;
    if (tomatoMode) preloadBoo();
    dlog('info', `Modo tomate: ${tomatoMode ? 'ligado' : 'desligado'}`);
    if (!tomatoMode) clearTomatoes(true);
  });
  ui.settingConsole.addEventListener('change', (e) => {
    if (e.target.checked) showDebugPanel();
    else hideDebugPanel();
  });

  setupDebugUi();
  initMidi();
  applyInputMode();

  function activate() {
    isActive = true;
    syncKeyboard();
    window.addEventListener('keydown', onKeydown);
    document.addEventListener('click', onDocClick);
    Game.abort(); // volta ao estado IDLE limpo ao (re)focar o jogo
    updateButton();
  }

  function deactivate() {
    isActive = false;
    syncKeyboard();
    window.removeEventListener('keydown', onKeydown);
    document.removeEventListener('click', onDocClick);
    Game.abort();
    stopConfetti();
    cancelCelebrationSounds();
    hideMelodyPicker();
    closeSettings();
  }

  return { activate, deactivate };
}

// Garante init único (React StrictMode/remontagens não duplicam handlers).
let api = null;
export function ensureGenius() {
  if (!started) {
    started = true;
    api = initGenius();
  }
  return api;
}
