// ═══════════════════════════════════════════
// CONSTELACAO.JS — Conecte as estrelas
// ═══════════════════════════════════════════

// Estrelas formam um coração quando conectadas em ordem
const ESTRELAS_CORACAO = [
  { x: 0.50, y: 0.15 }, // topo centro
  { x: 0.65, y: 0.10 }, // topo direita
  { x: 0.80, y: 0.20 }, // direita alta
  { x: 0.85, y: 0.38 }, // direita meio
  { x: 0.72, y: 0.55 }, // direita baixo
  { x: 0.50, y: 0.75 }, // ponta inferior
  { x: 0.28, y: 0.55 }, // esquerda baixo
  { x: 0.15, y: 0.38 }, // esquerda meio
  { x: 0.20, y: 0.20 }, // esquerda alta
  { x: 0.35, y: 0.10 }, // topo esquerda
];

let canvasEl, ctx, W, H;
let proximaEstrela = 0;
let linhasDesenhadas = [];
let estrelasConectadas = [];

function iniciarConstelacao() {
  canvasEl = document.getElementById('canvas-constelacao');
  ctx = canvasEl.getContext('2d');
  proximaEstrela = 0;
  linhasDesenhadas = [];
  estrelasConectadas = [];
  document.getElementById('constelacao-status').textContent = 'Clique na estrela 1 para começar ✨';

  ajustarCanvas();
  window.addEventListener('resize', ajustarCanvas);
  canvasEl.addEventListener('click', onClickCanvas);
  desenhar();
}

function ajustarCanvas() {
  W = canvasEl.width = Math.min(400, window.innerWidth - 40);
  H = canvasEl.height = W;
  desenhar();
}

function getPos(estrela) {
  return { x: estrela.x * W, y: estrela.y * H };
}

function desenhar() {
  ctx.clearRect(0, 0, W, H);

  // Fundo estrelado
  ctx.fillStyle = 'rgba(5, 13, 26, 0.95)';
  ctx.fillRect(0, 0, W, H);

  // Estrelas de fundo (decorativas)
  for (let i = 0; i < 60; i++) {
    const seed = i * 137.5;
    const x = (seed * 7 % W);
    const y = (seed * 13 % H);
    const r = 0.5 + (i % 3) * 0.4;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${0.1 + (i % 5) * 0.08})`;
    ctx.fill();
  }

  // Linhas já desenhadas
  linhasDesenhadas.forEach(({ de, para }) => {
    const posA = getPos(ESTRELAS_CORACAO[de]);
    const posB = getPos(ESTRELAS_CORACAO[para]);
    ctx.beginPath();
    ctx.moveTo(posA.x, posA.y);
    ctx.lineTo(posB.x, posB.y);
    ctx.strokeStyle = 'rgba(212, 160, 23, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });

  // Estrelas
  ESTRELAS_CORACAO.forEach((estrela, i) => {
    const { x, y } = getPos(estrela);
    const conectada = estrelasConectadas.includes(i);
    const eProxima = i === proximaEstrela;

    // Brilho
    if (eProxima) {
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(212, 160, 23, 0.15)';
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(x, y, conectada ? 7 : 5, 0, Math.PI * 2);
    ctx.fillStyle = conectada ? '#f4c842' : eProxima ? '#ffffff' : 'rgba(255,255,255,0.4)';
    ctx.fill();

    // Número
    ctx.font = `bold ${eProxima ? '14px' : '11px'} Lato, sans-serif`;
    ctx.fillStyle = conectada ? '#d4a017' : eProxima ? '#fff' : 'rgba(255,255,255,0.3)';
    ctx.textAlign = 'center';
    ctx.fillText(i + 1, x, y - 12);
  });
}

function onClickCanvas(e) {
  const rect = canvasEl.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  ESTRELAS_CORACAO.forEach((estrela, i) => {
    if (i !== proximaEstrela) return;
    const { x, y } = getPos(estrela);
    const dist = Math.hypot(mx - x, my - y);
    if (dist < 25) {
      estrelasConectadas.push(i);
      if (proximaEstrela > 0) {
        linhasDesenhadas.push({ de: proximaEstrela - 1, para: proximaEstrela });
      }
      proximaEstrela++;
      desenhar();

      if (proximaEstrela === ESTRELAS_CORACAO.length) {
        // Fecha o coração
        linhasDesenhadas.push({ de: ESTRELAS_CORACAO.length - 1, para: 0 });
        desenhar();
        document.getElementById('constelacao-status').textContent = '💛 Constelação do amor completa!';
        canvasEl.removeEventListener('click', onClickCanvas);
        setTimeout(() => window.constelacaoCompleta(), 1500);
      } else {
        document.getElementById('constelacao-status').textContent =
          `⭐ ${proximaEstrela}/${ESTRELAS_CORACAO.length} — clique na estrela ${proximaEstrela + 1}`;
      }
    }
  });
}
