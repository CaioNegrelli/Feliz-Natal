// ═══════════════════════════════════════════
// MEMORIA.JS — Jogo da Memória
// ═══════════════════════════════════════════

const FOTOS_MEMORIA = [
  { arquivo: 'mem-amuleto-municipal.jpg',   legenda: 'Amuleto da sorte — Municipal 🍀' },
  { arquivo: 'mem-beijo-oktoberfest.jpg',   legenda: 'Beijaço na Oktoberfest 🍺' },
  { arquivo: 'mem-caminhada-praia.jpg',     legenda: 'Caminhada na praia 🌊' },
  { arquivo: 'mem-casal-pico-malwee.jpg',   legenda: 'Casal bem lindo — Pico Malwee 🏔️' },
  { arquivo: 'mem-indo-oktober.jpg',        legenda: 'Indo pra Oktoberfest 🎉' },
  { arquivo: 'mem-indo-praia.jpg',          legenda: 'Indo pra praia 🚗' },
  { arquivo: 'mem-manha-praia.jpg',         legenda: 'Manhã na praia ☀️' },
  { arquivo: 'mem-nascer-sol-malwee.jpg',   legenda: 'Nascer do sol — Pico Malwee 🌅' },
];

let cartasViradas = [];
let paresEncontrados = 0;
let tentativas = 0;
let bloqueado = false;

function iniciarMemoria() {
  const grid = document.getElementById('grid-memoria');
  grid.innerHTML = '';
  cartasViradas = [];
  paresEncontrados = 0;
  tentativas = 0;
  bloqueado = false;
  document.getElementById('tentativas').textContent = '0';
  document.getElementById('pares-encontrados').textContent = '0';

  // Duplicar e embaralhar
  const deck = [...FOTOS_MEMORIA, ...FOTOS_MEMORIA]
    .sort(() => Math.random() - 0.5)
    .map((foto, i) => ({ ...foto, id: i }));

  deck.forEach(card => {
    const el = document.createElement('div');
    el.className = 'carta-mem';
    el.dataset.arquivo = card.arquivo;
    el.innerHTML = `
      <div class="carta-mem-frente">🎄</div>
      <div class="carta-mem-verso">
        <img src="assets/fotos/memoria/${card.arquivo}" alt="${card.legenda}" />
      </div>
    `;
    el.addEventListener('click', () => virarCarta(el));
    grid.appendChild(el);
  });
}

function virarCarta(el) {
  if (bloqueado) return;
  if (el.classList.contains('virada') || el.classList.contains('encontrada')) return;
  if (cartasViradas.length >= 2) return;

  el.classList.add('virada');
  cartasViradas.push(el);

  if (cartasViradas.length === 2) {
    tentativas++;
    document.getElementById('tentativas').textContent = tentativas;
    bloqueado = true;

    setTimeout(() => verificarPar(), 900);
  }
}

function verificarPar() {
  const [a, b] = cartasViradas;
  if (a.dataset.arquivo === b.dataset.arquivo) {
    a.classList.add('encontrada');
    b.classList.add('encontrada');
    paresEncontrados++;
    document.getElementById('pares-encontrados').textContent = paresEncontrados;

    if (paresEncontrados === FOTOS_MEMORIA.length) {
      setTimeout(() => window.memoriaCompleta(), 600);
    }
  } else {
    a.classList.remove('virada');
    b.classList.remove('virada');
  }
  cartasViradas = [];
  bloqueado = false;
}
