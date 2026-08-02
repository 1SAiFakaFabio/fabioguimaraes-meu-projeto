// js/app.js
const DB = { alunos: 'crud_alunos', cursos: 'crud_cursos' };

// Safe localStorage helpers
function _lsGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (err) {
    console.error('localStorage get error', err);
    return null;
  }
}
function _lsSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (err) {
    console.error('localStorage set error', err);
    return false;
  }
}

function getAll(tipo) {
  const raw = _lsGet(DB[tipo]) || '[]';
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.warn('Erro ao parsear dado do localStorage', tipo, e);
    return [];
  }
}
function saveAll(tipo, dados) {
  _lsSet(DB[tipo], JSON.stringify(dados || []));
}

function novoId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
function query(name) {
  return new URLSearchParams(location.search).get(name);
}
function esc(valor) {
  return String(valor ?? '').replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
}

// Flash message (creates #mensagem inside first .container or top of body)
function flash(msg, type = 'success', timeout = 3000) {
  let container = document.querySelector('.container');
  let parent = container || document.body;
  let existing = parent.querySelector('#mensagem');
  if (!existing) {
    existing = document.createElement('div');
    existing.id = 'mensagem';
    existing.className = 'notice';
    if (container) parent.insertBefore(existing, container.firstChild);
    else parent.insertBefore(existing, parent.firstChild);
  }
  existing.textContent = msg;
  existing.className = 'notice ' + (type === 'success' ? 'success' : 'danger');
  clearTimeout(existing._t);
  existing._t = setTimeout(() => {
    existing.remove();
  }, timeout);
}

// Export localStorage data (alunos + cursos) as JSON file
function exportData() {
  const data = {
    alunos: getAll('alunos'),
    cursos: getAll('cursos'),
    exportedAt: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `crud-dados-${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  flash('Exportação concluída', 'success');
}

// Import JSON file (expects object with alunos and cursos arrays)
function importDataFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!parsed || typeof parsed !== 'object') throw new Error('Arquivo inválido');
      if (Array.isArray(parsed.cursos)) saveAll('cursos', parsed.cursos);
      if (Array.isArray(parsed.alunos)) saveAll('alunos', parsed.alunos);
      flash('Importação concluída', 'success');
      // If on listing pages, refresh lists if functions present
      if (typeof renderAlunos === 'function') renderAlunos();
      if (typeof renderCursos === 'function') renderCursos();
    } catch (err) {
      console.error(err);
      flash('Erro ao importar: arquivo inválido', 'danger', 5000);
    }
  };
  reader.readAsText(file);
}

// Seed sample data if collections are empty
function seedData(confirmPrompt = true) {
  if (confirmPrompt && !confirm('Criar dados de exemplo? Isso não removerá dados existentes, apenas adicionará se estiver vazio.')) return;
  const cursos = getAll('cursos');
  if (cursos.length === 0) {
    const sampleCursos = [
      { id: novoId(), codigo: 'ADS101', nome: 'Análise e Desenvolvimento de Sistemas', duracao: '6 semestres', descricao: 'Curso técnico superior em ADS.' },
      { id: novoId(), codigo: 'SI202', nome: 'Sistemas para Internet', duracao: '4 semestres', descricao: 'Curso de sistemas para desenvolvimento web.' }
    ];
    saveAll('cursos', sampleCursos);
  }
  const alunos = getAll('alunos');
  if (alunos.length === 0) {
    const cursosAtual = getAll('cursos');
    const primeiroCursoId = (cursosAtual[0] && cursosAtual[0].id) || '';
    const sampleAlunos = [
      { id: novoId(), nome: 'Maria da Silva', email: 'maria@example.com', telefone: '11987654321', curso: primeiroCursoId },
      { id: novoId(), nome: 'João Pereira', email: 'joao@example.com', telefone: '21991234567', curso: primeiroCursoId }
    ];
    saveAll('alunos', sampleAlunos);
  }
  flash('Dados de exemplo adicionados (se estavam vazios).', 'success');
  if (typeof renderAlunos === 'function') renderAlunos();
  if (typeof renderCursos === 'function') renderCursos();
}

// Utility: trigger hidden file input for import
function triggerImport() {
  let input = document.querySelector('#importFile');
  if (!input) {
    input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.id = 'importFile';
    input.style.display = 'none';
    input.addEventListener('change', e => importDataFile(e.target.files[0]));
    document.body.appendChild(input);
  }
  input.click();
}
