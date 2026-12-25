// ═══════════════════════════════════════════
// FINAL.JS — Tela surpresa (carta, countdown, galeria)
// ═══════════════════════════════════════════

// ── CARTA ──────────────────────────────────
const TEXTO_CARTA = `A certeza de que era você surgiu primeiramente com minha admiração — com a menina esforçada, meiga e tímida, e ao mesmo tempo extremamente alegre, ligada no 220. Já naquela época sentia essa admiração, e assim que nos encontramos a primeira vez, tive a certeza, e fui bem insistente desde então.

Vivemos tantas coisas esse ano, mas acho que meu momento favorito com você foi o fim de semana na praia, onde "brincamos de casados". Desde aquele dia, o que mais quero é que tenhamos aquela vida todos os dias.

Tô morrendo de saudades, amor. Até mês que vem.`;

// ── GALERIA ─────────────────────────────────
const FOTOS_GALERIA = [
  { arquivo: 'gal-praia-extra2.jpg', legenda: 'Nossa primeira foto — deitados juntos, antes de tudo dar certo 🤍' },
  { arquivo: 'gal-01.jpg',           legenda: 'Jogos Universitários — onde tudo começou 🏅' },
  { arquivo: 'gal-02.jpg',           legenda: 'Aquele beijinho de surpresa 😘' },
  { arquivo: 'gal-03.jpg',           legenda: 'Almoço em casa — macarrão e muito amor 🍝' },
  { arquivo: 'gal-04.jpg',           legenda: 'Indo pra praia ☀️' },
  { arquivo: 'gal-05.jpg',           legenda: 'Depois do mar 🌊' },
  { arquivo: 'gal-06.jpg',           legenda: 'Na praia, debaixo do guarda-sol 🏖️' },
  { arquivo: 'gal-07.jpg',           legenda: 'Jogos Universitários — sorrindo muito 🏆' },
  { arquivo: 'gal-08.jpg',           legenda: 'Hora dourada com você 🌅' },
  { arquivo: 'gal-09.jpg',           legenda: 'Depois do banho, fazendo bobagem 🚿' },
  { arquivo: 'gal-10.jpg',           legenda: 'Pôr do sol num evento — essa luz em você 🧡' },
];

// ── COUNTDOWN ───────────────────────────────
// DATA_REENCONTRO definida em app.js

let musicaAtiva = false;
let cartaAberta = false;

function iniciarFinal() {
  lancarConfetti();
  renderCarta();
  renderGaleria();
  iniciarCountdown();
  // Música começa automaticamente
  setTimeout(function() {
    const audio = document.getElementById('audio-musica');
    const btn = document.getElementById('btn-musica');
    audio.play().then(function() {
      btn.textContent = '⏸ Pausar';
    }).catch(function() {
      // navegador bloqueou autoplay — mantém botão Play
      btn.textContent = '▶ Play';
    });
  }, 800);
}

// Carta
function renderCarta() {
  const envelope = document.getElementById('carta-envelope');
  envelope.innerHTML = `
    <div class="envelope-frente" style="cursor:pointer">💌</div>
    <p style="color:rgba(255,255,255,0.4);font-size:0.85rem;margin-top:8px">Clique para abrir a carta</p>
  `;
  envelope.addEventListener('click', abrirCarta);
}

function abrirCarta() {
  if (cartaAberta) return;
  cartaAberta = true;

  const envelope = document.getElementById('carta-envelope');
  const cartaTexto = document.getElementById('carta-texto');

  envelope.style.animation = 'pulsar 0.3s ease';
  setTimeout(() => {
    envelope.style.display = 'none';
    cartaTexto.style.display = 'block';

    const conteudo = document.getElementById('carta-conteudo');
    conteudo.textContent = '';
    let i = 0;
    const intervalo = setInterval(() => {
      if (i < TEXTO_CARTA.length) {
        conteudo.textContent += TEXTO_CARTA[i];
        i++;
      } else {
        clearInterval(intervalo);
      }
    }, 18);
  }, 400);
}

// Galeria
function renderGaleria() {
  const grid = document.getElementById('grid-galeria');
  grid.innerHTML = '';

  FOTOS_GALERIA.forEach(foto => {
    const div = document.createElement('div');
    div.className = 'foto-galeria';
    div.innerHTML = `
      <img src="assets/fotos/galeria/${foto.arquivo}" alt="${foto.legenda}"
           onerror="this.parentElement.style.background='rgba(255,255,255,0.05)'"/>
      <div class="foto-legenda">${foto.legenda}</div>
    `;
    grid.appendChild(div);
  });
}

// Countdown
function iniciarCountdown() {
  atualizarCountdown();
  setInterval(atualizarCountdown, 1000);
}

function atualizarCountdown() {
  const agora = new Date();
  const diff = DATA_REENCONTRO - agora;

  if (diff <= 0) {
    document.getElementById('cd-dias').textContent = '00';
    document.getElementById('cd-horas').textContent = '00';
    document.getElementById('cd-min').textContent = '00';
    document.getElementById('cd-seg').textContent = '00';
    return;
  }

  const dias  = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const min   = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seg   = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('cd-dias').textContent  = String(dias).padStart(2, '0');
  document.getElementById('cd-horas').textContent = String(horas).padStart(2, '0');
  document.getElementById('cd-min').textContent   = String(min).padStart(2, '0');
  document.getElementById('cd-seg').textContent   = String(seg).padStart(2, '0');
}

// Música
function toggleMusica() {
  const audio = document.getElementById('audio-musica');
  const btn = document.getElementById('btn-musica');

  if (audio.paused) {
    audio.play();
    btn.textContent = '⏸ Pausar';
  } else {
    audio.pause();
    btn.textContent = '▶ Play';
  }
}

// Confetti
function lancarConfetti() {
  const cores = ['#f4c842', '#52b788', '#e8a0bf', '#ffffff', '#d4a017', '#ff6b9d'];
  const container = document.getElementById('confetti-container');
  container.innerHTML = '';

  for (let i = 0; i < 80; i++) {
    const peca = document.createElement('div');
    peca.className = 'confetti-piece';
    const cor = cores[Math.floor(Math.random() * cores.length)];
    const left = Math.random() * 100;
    const delay = Math.random() * 3;
    const duration = 2 + Math.random() * 3;
    const size = 6 + Math.random() * 10;

    peca.style.cssText = `
      left: ${left}%;
      background: ${cor};
      width: ${size}px;
      height: ${size}px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(peca);
  }

  // Limpa após animação
  setTimeout(() => container.innerHTML = '', 7000);
}
