// ═══════════════════════════════════════════
// QUEBRACABECA.JS — Puzzle 3x3
// ═══════════════════════════════════════════

// Coloque aqui o nome exato da foto do quebra-cabeça
const FOTO_PUZZLE = 'assets/fotos/quebracabeca/quebracabeca.jpg';

const TAMANHO = 3;
const TOTAL = TAMANHO * TAMANHO;
let ordemAtual = [];
let pecaVazia = TOTAL - 1;

function iniciarQuebraCabeca() {
  ordemAtual = Array.from({ length: TOTAL }, (_, i) => i);
  pecaVazia = TOTAL - 1;
  embaralharPuzzle();
  renderPuzzle();
  document.getElementById('puzzle-status').textContent = '';
}

function embaralharPuzzle() {
  // Embaralha fazendo movimentos aleatórios válidos (garante solubilidade)
  for (let i = 0; i < 200; i++) {
    const vizinhos = getVizinhosValidos(pecaVazia);
    const escolhido = vizinhos[Math.floor(Math.random() * vizinhos.length)];
    trocar(pecaVazia, escolhido);
    pecaVazia = escolhido;
  }
}

function getVizinhosValidos(pos) {
  const vizinhos = [];
  const linha = Math.floor(pos / TAMANHO);
  const col = pos % TAMANHO;
  if (linha > 0) vizinhos.push(pos - TAMANHO);
  if (linha < TAMANHO - 1) vizinhos.push(pos + TAMANHO);
  if (col > 0) vizinhos.push(pos - 1);
  if (col < TAMANHO - 1) vizinhos.push(pos + 1);
  return vizinhos;
}

function trocar(a, b) {
  [ordemAtual[a], ordemAtual[b]] = [ordemAtual[b], ordemAtual[a]];
}

function renderPuzzle() {
  const grid = document.getElementById('grid-puzzle');
  grid.innerHTML = '';
  const pecaSize = 300 / TAMANHO;

  ordemAtual.forEach((numOriginal, posAtual) => {
    const peca = document.createElement('div');
    peca.className = 'peca-puzzle';

    if (numOriginal === TOTAL - 1) {
      peca.classList.add('peca-vazia');
    } else {
      const col = numOriginal % TAMANHO;
      const linha = Math.floor(numOriginal / TAMANHO);
      peca.style.backgroundImage = `url('${FOTO_PUZZLE}')`;
      peca.style.backgroundPosition = `-${col * pecaSize}px -${linha * pecaSize}px`;
      peca.addEventListener('click', () => moverPeca(posAtual));
    }
    grid.appendChild(peca);
  });
}

function moverPeca(posClicada) {
  const vizinhos = getVizinhosValidos(pecaVazia);
  if (!vizinhos.includes(posClicada)) return;

  trocar(posClicada, pecaVazia);
  pecaVazia = posClicada;
  renderPuzzle();
  verificarVitoriaPuzzle();
}

function verificarVitoriaPuzzle() {
  const resolvido = ordemAtual.every((val, idx) => val === idx);
  if (resolvido) {
    document.getElementById('puzzle-status').textContent = '✨ Perfeito! Que foto linda... 💛';
    setTimeout(() => window.puzzleCompleto(), 1200);
  }
}

document.getElementById('btn-embaralhar').addEventListener('click', () => {
  embaralharPuzzle();
  renderPuzzle();
  document.getElementById('puzzle-status').textContent = '';
});
