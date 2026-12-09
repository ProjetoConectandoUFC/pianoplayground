// CONFERÊNCIA DAS MELODIAS (temporário, período de testes, 07/12/2026)
//
// Para a equipe ouvir o banco inteiro sem jogar: toca o último estágio de
// cada música nas duas fases (o trecho do fácil, 6 notas, e o nível 3 do
// desafio), uma música depois da outra, com o nome e a fase na tela.
//
// Tudo fica neste arquivo de propósito, para sair fácil depois:
//   1. apagar este arquivo;
//   2. em renderer.js, apagar as duas linhas marcadas "CONFERÊNCIA".
// Não há nada no markup (GeniusView.tsx) nem no CSS: a seção da gaveta é
// criada aqui, com as classes da moldura comum.
//
// O som e o acender das teclas usam as mesmas funções da demonstração do jogo
// (playNote e flash, nota com 75% da duração e 25% de respiro), então o que se
// ouve aqui é o que o visitante ouve.

import { MELODIES, resolveMelody } from './melodies.js';
import { playNote, primeAudio } from './audio.js';
import { flash } from './piano.js';
import * as Game from './game.js';

const PAUSA_ENTRE_FASES_MS = 1200;
const PAUSA_ENTRE_MUSICAS_MS = 2200;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function montarConferencia({ painel, fecharGaveta }) {
  const elMensagem = document.getElementById('message');
  const elNome = document.getElementById('melody-name');

  const secao = document.createElement('section');
  secao.className = 'ui-secao';
  secao.innerHTML = `
    <h3 class="ui-secao-titulo">Conferência das melodias (teste)</h3>
    <div>
      <label class="ui-rotulo" for="conferencia-inicio">Começar por</label>
      <select id="conferencia-inicio" class="ui-select"></select>
    </div>
    <button type="button" id="conferencia-tocar" class="ui-btn-secundario">Ouvir todas, fácil e desafio</button>
    <button type="button" id="conferencia-uma" class="ui-btn-secundario">Ouvir só esta</button>
    <p class="ui-dica">Toca o último estágio de cada música nas duas fases, com o nome na tela. ESC ou A param. Opção temporária do período de testes.</p>
  `;
  painel.appendChild(secao);

  const select = secao.querySelector('#conferencia-inicio');
  MELODIES.forEach((m, i) => {
    const op = document.createElement('option');
    op.value = String(i);
    op.textContent = `${i + 1}. ${m.name}`;
    select.appendChild(op);
  });
  const btnTodas = secao.querySelector('#conferencia-tocar');
  const btnUma = secao.querySelector('#conferencia-uma');

  // Cada execução ganha um número; parar incrementa, e o laço antigo morre na
  // próxima checagem (o mesmo padrão de "generation" do game.js).
  let execucao = 0;
  let tocando = false;

  function escrever(nome, fase) {
    if (elNome) elNome.textContent = nome;
    if (elMensagem) elMensagem.textContent = fase;
  }

  // O Genius fica sempre montado, só oculto, quando outro jogo está na tela:
  // se ele sumir no meio da conferência, ela para (sem mexer no renderer).
  const raiz = document.querySelector('.genius-root');
  const geniusVisivel = () => !raiz || raiz.offsetParent !== null;

  async function tocarFase(melodia, exec) {
    const beatMs = 60000 / melodia.bpm;
    for (const nota of melodia.notes) {
      if (!geniusVisivel()) { parar(); return false; }
      if (exec !== execucao) return false;
      const ms = nota.beats * beatMs;
      playNote(nota.midi, ms * 0.75);
      flash(nota.midi, ms * 0.75, 'demo');
      await sleep(ms);
    }
    return exec === execucao;
  }

  async function tocar(inicio, so) {
    parar();
    // Volta o jogo ao início (IDLE) antes de usar a tela
    Game.abort();
    primeAudio();
    const exec = ++execucao;
    tocando = true;
    atualizarBotoes();
    fecharGaveta();
    const fim = so ? inicio + 1 : MELODIES.length;
    for (let i = inicio; i < fim; i++) {
      const m = MELODIES[i];
      select.value = String(i);
      const rotulo = `${i + 1}/${MELODIES.length} · ${m.name}`;
      const facil = resolveMelody(m, 3, 'facil');
      const desafio = resolveMelody(m, 3, 'desafio');
      escrever(rotulo, `Fácil, último estágio (${facil.notes.length} notas)`);
      if (!(await tocarFase(facil, exec))) return;
      await sleep(PAUSA_ENTRE_FASES_MS);
      if (exec !== execucao) return;
      escrever(rotulo, `Desafio, último estágio (${desafio.notes.length} notas)`);
      if (!(await tocarFase(desafio, exec))) return;
      if (i < fim - 1) await sleep(PAUSA_ENTRE_MUSICAS_MS);
      if (exec !== execucao) return;
    }
    parar();
  }

  function parar() {
    if (!tocando) return;
    execucao++;
    tocando = false;
    atualizarBotoes();
    // IDLE de novo: o renderer devolve a mensagem e o nome da tela inicial
    Game.abort();
  }

  function atualizarBotoes() {
    btnTodas.textContent = tocando ? 'Parar a conferência' : 'Ouvir todas, fácil e desafio';
    btnUma.disabled = tocando;
  }

  btnTodas.addEventListener('click', () => {
    if (tocando) parar();
    else tocar(Number(select.value), false);
  });
  btnUma.addEventListener('click', () => tocar(Number(select.value), true));

  // ESC ou A param (a gaveta fecha ao começar, então o botão fica escondido).
  // Fase de captura para agir antes do atalho do renderer.
  window.addEventListener('keydown', (e) => {
    if (!tocando) return;
    if (e.key === 'Escape' || e.code === 'KeyA') {
      e.stopImmediatePropagation();
      parar();
    }
  }, true);

  // Se alguém começar uma partida de verdade, a conferência para.
  Game.on('state', ({ state }) => {
    if (tocando && state !== Game.States.IDLE) parar();
  });
}
