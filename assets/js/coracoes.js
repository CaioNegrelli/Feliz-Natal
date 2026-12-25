// ═══════════════════════════════════════════
// CORACOES.JS — Chuva de Corações
// ═══════════════════════════════════════════

const META_CORACOES = 30;
const TEMPO_TOTAL = 30; // segundos

let coletados = 0;
let tempoRestante = TEMPO_TOTAL;
let timerCoracoes = null;
let spawnCoracoes = null;
let jogoAtivo = false;

function iniciarCoracoes() {
  coletados = 0;
  tempoRestante = TEMPO_TOTAL;
  jogoAtivo = true;
  document.getElementById('coracoes-coletados').textContent = '0';
  document.getElementById('tempo-coracoes').textContent = TEMPO_TOTAL;
  document.getElementById('meta-coracoes').textContent = META_CORACOES;
  document.getElementById('area-coracoes').innerHTML = '';

  // Timer
  timerCoracoes = setInterval(() => {
    tempoRestante--;
    document.getElementById('tempo-coracoes').textContent = tempoRestante;
    if (tempoRestante <= 0) {
      encerrarCoracoes(false);
    }
  }, 1000);

  // Spawn de corações
  spawnCoracoes = setInterval(spawnCoracao, 500);
  spawnCoracao(); // imediato
}

const EMOJIS_CORACAO = ['❤️', '🧡', '💛', '💚', '💙', '💜', '🩷', '🤍', '💖', '💗', '💓', '💞'];

function spawnCoracao() {
  if (!jogoAtivo) return;
  const area = document.getElementById('area-coracoes');
  const el = document.createElement('div');
  el.className = 'coracao-item';
  el.textContent = EMOJIS_CORACAO[Math.floor(Math.random() * EMOJIS_CORACAO.length)];

  const left = 5 + Math.random() * 85;
  const duration = 2.5 + Math.random() * 3;
  const size = 1.2 + Math.random() * 1.2;

  el.style.cssText = `
    left: ${left}%;
    animation-duration: ${duration}s;
    font-size: ${size}rem;
  `;

  el.addEventListener('click', () => {
    if (!jogoAtivo) return;
    el.remove();
    coletados++;
    document.getElementById('coracoes-coletados').textContent = coletados;

    if (coletados >= META_CORACOES) {
      encerrarCoracoes(true);
    }
  });

  el.addEventListener('animationend', () => el.remove());
  area.appendChild(el);
}

function encerrarCoracoes(vitoria) {
  jogoAtivo = false;
  clearInterval(timerCoracoes);
  clearInterval(spawnCoracoes);

  if (vitoria) {
    window.coracoesCompleto();
  } else {
    // Recomeça automaticamente se perder
    setTimeout(() => iniciarCoracoes(), 1500);
    document.getElementById('area-coracoes').innerHTML =
      '<p style="color:#ff6b6b;text-align:center;padding-top:40px;">Não foi dessa vez... tente de novo! 💪</p>';
  }
}
