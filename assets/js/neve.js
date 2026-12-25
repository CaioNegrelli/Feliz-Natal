// ═══════════════════════════════════════════
// NEVE.JS — Flocos de neve animados
// ═══════════════════════════════════════════

function gerarNeve(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const flocos = ['❄', '❅', '❆', '·', '*'];
  const quantidade = 40;

  for (let i = 0; i < quantidade; i++) {
    const floco = document.createElement('span');
    floco.className = 'floco';
    floco.textContent = flocos[Math.floor(Math.random() * flocos.length)];

    const left = Math.random() * 100;
    const delay = Math.random() * 8;
    const duration = 5 + Math.random() * 8;
    const size = 0.6 + Math.random() * 1.2;

    floco.style.cssText = `
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      font-size: ${size}rem;
      opacity: ${0.3 + Math.random() * 0.5};
    `;
    container.appendChild(floco);
  }
}
