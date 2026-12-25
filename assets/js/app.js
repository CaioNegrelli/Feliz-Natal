// ═══════════════════════════════════════════
// APP.JS — Orquestrador principal
// ═══════════════════════════════════════════

const SENHA_CORRETA = 'amorzinho';
const DATA_REENCONTRO = new Date('2027-01-03T00:00:00');

const FASES = [
  'tela-senha',
  'tela-boas-vindas',
  'tela-memoria',
  'tela-quebracabeca',
  'tela-coracoes',
  'tela-constelacao',
  'tela-final'
];

let faseAtual = 0;

// ── Barra de progresso ──────────────────────
const barra = document.createElement('div');
barra.className = 'barra-progresso';
barra.innerHTML = '<div class="barra-progresso-fill" id="barra-fill"></div>';
document.body.appendChild(barra);

// ── Overlay de transição ──────────────────────
const overlay = document.createElement('div');
overlay.className = 'fase-transicao';
overlay.innerHTML = '<h2 id="overlay-titulo"></h2><p id="overlay-sub"></p>';
document.body.appendChild(overlay);

function atualizarBarra() {
  const pct = (faseAtual / (FASES.length - 1)) * 100;
  document.getElementById('barra-fill').style.width = pct + '%';
}

function irParaFase(indice, titulo = '', sub = '') {
  if (titulo) {
    overlay.querySelector('#overlay-titulo').textContent = titulo;
    overlay.querySelector('#overlay-sub').textContent = sub;
    overlay.classList.add('visivel');
    setTimeout(() => {
      _trocarTela(indice);
      setTimeout(() => overlay.classList.remove('visivel'), 400);
    }, 900);
  } else {
    _trocarTela(indice);
  }
}

function _trocarTela(indice) {
  document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
  document.getElementById(FASES[indice]).classList.add('ativa');
  faseAtual = indice;
  atualizarBarra();
}

// ── Senha ──────────────────────────────────
document.getElementById('campo-senha').addEventListener('keydown', e => {
  if (e.key === 'Enter') verificarSenha();
});
document.getElementById('btn-senha').addEventListener('click', verificarSenha);

function verificarSenha() {
  const val = document.getElementById('campo-senha').value.trim().toLowerCase();
  if (val === SENHA_CORRETA) {
    irParaFase(1);
  } else {
    const err = document.getElementById('erro-senha');
    err.textContent = '❌ Não é essa... pensa melhor 😉';
    document.getElementById('campo-senha').value = '';
    setTimeout(() => err.textContent = '', 3000);
  }
}

// ── Boas-vindas → Memória ────────────────────
document.getElementById('btn-comecar').addEventListener('click', () => {
  iniciarMemoria();
  irParaFase(2, '🃏 Jogo da Memória', 'Encontre todos os pares!');
});

// ── Callbacks dos jogos ──────────────────────
window.memoriaCompleta = function() {
  setTimeout(() => {
    iniciarQuebraCabeca();
    irParaFase(3, '🧩 Quebra-Cabeça', 'Monte a imagem especial!');
  }, 1000);
};

window.puzzleCompleto = function() {
  setTimeout(() => {
    iniciarCoracoes();
    irParaFase(4, '❤️ Chuva de Corações', 'Colete todos antes do tempo!');
  }, 1500);
};

window.coracoesCompleto = function() {
  setTimeout(() => {
    iniciarConstelacao();
    irParaFase(5, '⭐ Constelação', 'Conecte as estrelas em ordem!');
  }, 1000);
};

window.constelacaoCompleta = function() {
  setTimeout(() => {
    iniciarFinal();
    irParaFase(6, '💌 Surpresa Final', 'Você chegou até aqui... 🎄');
  }, 1500);
};

// ── Neve ────────────────────────────────────
gerarNeve('neve');
gerarNeve('neve2');

atualizarBarra();
