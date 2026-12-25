// ═══════════════════════════════════════════
// QUEBRACABECA.JS — Puzzle arrasta e solta
// ═══════════════════════════════════════════

const FOTO_PUZZLE = 'assets/fotos/quebracabeca/quebracabeca.jpg';
const TAMANHO = 3;
const TOTAL = TAMANHO * TAMANHO;

let ordemPuzzle = [];       // ordemPuzzle[posicao] = numero da peça original
let pecaArrastando = null;  // índice da posição que está sendo arrastada
let resolvido = false;

function iniciarQuebraCabeca() {
  resolvido = false;
  ordemPuzzle = Array.from({ length: TOTAL }, (_, i) => i);
  embaralharPuzzle();
  renderPuzzle();
  document.getElementById('puzzle-status').textContent = '';
}

function embaralharPuzzle() {
  // Fisher-Yates — garante embaralhamento completo (drag & drop não precisa ser solúvel via slide)
  for (let i = TOTAL - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ordemPuzzle[i], ordemPuzzle[j]] = [ordemPuzzle[j], ordemPuzzle[i]];
  }
}

function renderPuzzle() {
  const grid = document.getElementById('grid-puzzle');
  grid.innerHTML = '';
  const pecaSize = 300 / TAMANHO;

  ordemPuzzle.forEach((numOriginal, posAtual) => {
    const peca = document.createElement('div');
    peca.className = 'peca-puzzle';
    peca.dataset.pos = posAtual;

    const col = numOriginal % TAMANHO;
    const linha = Math.floor(numOriginal / TAMANHO);
    peca.style.backgroundImage = `url('${FOTO_PUZZLE}')`;
    peca.style.backgroundPosition = `-${col * pecaSize}px -${linha * pecaSize}px`;
    peca.style.cursor = 'grab';

    // ── Touch (mobile) ──────────────────────
    peca.addEventListener('touchstart', onTouchStart, { passive: true });
    peca.addEventListener('touchend', onTouchEnd, { passive: true });

    // ── Mouse (desktop) ─────────────────────
    peca.addEventListener('mousedown', onMouseDown);

    grid.appendChild(peca);
  });
}

// ── Drag por toque ───────────────────────────
let touchOrigem = null;

function onTouchStart(e) {
  touchOrigem = parseInt(e.currentTarget.dataset.pos);
}

function onTouchEnd(e) {
  const toque = e.changedTouches[0];
  const destino = getPecaNoPonto(toque.clientX, toque.clientY);
  if (destino !== null && destino !== touchOrigem) {
    trocarPecas(touchOrigem, destino);
  }
  touchOrigem = null;
}

// ── Drag por mouse ───────────────────────────
let mouseOrigem = null;

function onMouseDown(e) {
  mouseOrigem = parseInt(e.currentTarget.dataset.pos);
  e.currentTarget.style.opacity = '0.6';
  e.currentTarget.style.cursor = 'grabbing';

  function onMouseUp(ev) {
    document.removeEventListener('mouseup', onMouseUp);
    // Restaura opacidade de todas as peças
    document.querySelectorAll('.peca-puzzle').forEach(p => {
      p.style.opacity = '';
      p.style.cursor = 'grab';
    });
    const destino = getPecaNoPonto(ev.clientX, ev.clientY);
    if (destino !== null && destino !== mouseOrigem) {
      trocarPecas(mouseOrigem, destino);
    }
    mouseOrigem = null;
  }
  document.addEventListener('mouseup', onMouseUp);
}

// ── Utilitários ──────────────────────────────
function getPecaNoPonto(x, y) {
  const pecas = document.querySelectorAll('.peca-puzzle');
  for (const peca of pecas) {
    const rect = peca.getBoundingClientRect();
    if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
      return parseInt(peca.dataset.pos);
    }
  }
  return null;
}

function trocarPecas(posA, posB) {
  [ordemPuzzle[posA], ordemPuzzle[posB]] = [ordemPuzzle[posB], ordemPuzzle[posA]];
  renderPuzzle();
  verificarVitoriaPuzzle();
}

function verificarVitoriaPuzzle() {
  if (resolvido) return;
  const correto = ordemPuzzle.every((val, idx) => val === idx);
  if (correto) {
    resolvido = true;
    document.getElementById('puzzle-status').textContent = '✨ Perfeito! Que foto linda... 💛';
    setTimeout(() => window.puzzleCompleto(), 1200);
  }
}

document.getElementById('btn-embaralhar').addEventListener('click', () => {
  embaralharPuzzle();
  renderPuzzle();
  document.getElementById('puzzle-status').textContent = '';
});
