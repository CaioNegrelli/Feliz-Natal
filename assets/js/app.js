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

function irParaFase(indice, titulo, sub) {
  if (titulo) {
    overlay.querySelector('#overlay-titulo').textContent = titulo;
    overlay.querySelector('#overlay-sub').textContent = sub || '';
    overlay.classList.add('visivel');
    setTimeout(function() {
      _trocarTela(indice);
      setTimeout(function() { overlay.classList.remove('visivel'); }, 400);
    }, 900);
  } else {
    _trocarTela(indice);
  }
}

function _trocarTela(indice) {
  document.querySelectorAll('.tela').forEach(function(t) { t.classList.remove('ativa'); });
  document.getElementById(FASES[indice]).classList.add('ativa');
  faseAtual = indice;
  atualizarBarra();
}

// ── Senha ──────────────────────────────────
function verificarSenha() {
  var campo = document.getElementById('campo-senha');
  var val = campo.value.trim().toLowerCase();
  if (val === SENHA_CORRETA) {
    irParaFase(1);
  } else {
    var err = document.getElementById('erro-senha');
    err.textContent = '❌ Não é essa... pensa melhor 😉';
    campo.value = '';
    setTimeout(function() { err.textContent = ''; }, 3000);
  }
}

document.getElementById('campo-senha').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') verificarSenha();
});
document.getElementById('btn-senha').addEventListener('click', verificarSenha);

// ── Boas-vindas → Memória ────────────────────
let jogosCompletos = false;

document.getElementById('btn-comecar').addEventListener('click', function() {
  iniciarMemoria();
  irParaFase(2, '🃏 Jogo da Memória', 'Encontre todos os pares!');
});

document.getElementById('btn-ir-final').addEventListener('click', function() {
  iniciarFinal();
  irParaFase(6, '💌 Surpresa Final', 'Tudo isso é pra você... 🎄');
});

// ── Callbacks dos jogos ──────────────────────
window.memoriaCompleta = function() {
  setTimeout(function() {
    iniciarQuebraCabeca();
    irParaFase(3, '🧩 Quebra-Cabeça', 'Monte a imagem especial!');
  }, 1000);
};

window.puzzleCompleto = function() {
  setTimeout(function() {
    iniciarCoracoes();
    irParaFase(4, '❤️ Chuva de Corações', 'Colete todos antes do tempo!');
  }, 1500);
};

window.coracoesCompleto = function() {
  setTimeout(function() {
    iniciarConstelacao();
    irParaFase(5, '⭐ Constelação', 'Conecte as estrelas em ordem!');
  }, 1000);
};

window.constelacaoCompleta = function() {
  setTimeout(function() {
    iniciarFinal();
    irParaFase(6, '💌 Surpresa Final', 'Você chegou até aqui... 🎄');
    // Libera o botão de atalho para próximas visitas
    jogosCompletos = true;
    localStorage.setItem('jogosCompletos', '1');
  }, 1500);
};

// ── Neve em todas as telas ───────────────────
['neve','neve2','neve3','neve4','neve5','neve6','neve7'].forEach(id => gerarNeve(id));

atualizarBarra();

// Mostra botão de atalho sempre — texto muda conforme já zerou ou não
const btnFinal = document.getElementById('btn-ir-final');
btnFinal.style.display = 'block';
if (localStorage.getItem('jogosCompletos') !== '1') {
  btnFinal.textContent = '💌 Pular para a surpresa final';
}
