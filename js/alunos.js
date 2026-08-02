// js/alunos.js
const tipo = 'alunos';

function _mapCursosById() {
  const cursos = getAll('cursos') || [];
  const map = {};
  cursos.forEach(c => { map[c.id] = c; });
  return map;
}

function renderAlunos() {
  const corpo = document.querySelector('#lista');
  if (!corpo) return;
  const busca = (document.querySelector('#busca')?.value || '').toLowerCase();
  const cursosMap = _mapCursosById();
  const dados = getAll(tipo).filter(a => {
    const cursoNome = (cursosMap[a.curso] && cursosMap[a.curso].nome) || '';
    return `${a.nome} ${a.email} ${cursoNome}`.toLowerCase().includes(busca);
  });
  corpo.innerHTML = dados.length ? dados.map(a => {
    const cursoNome = esc((cursosMap[a.curso] && cursosMap[a.curso].nome) || '-');
    return `<tr><td>${esc(a.nome)}</td><td>${esc(a.email)}</td><td>${cursoNome}</td><td><a class="btn small secondary" href="detalhe.html?id=${a.id}">Detalhes</a> <a class="btn small" href="cadastro.html?id=${a.id}">Editar</a> <button class="btn small danger" onclick="excluirAluno('${a.id}')">Excluir</button></td></tr>`;
  }).join('') : '<tr><td colspan="4" class="empty">Nenhum aluno encontrado.</td></tr>';
}

function excluirAluno(id) {
  if (!confirm('Deseja excluir este aluno?')) return;
  saveAll(tipo, getAll(tipo).filter(a => a.id !== id));
  flash('Aluno excluído', 'success');
  renderAlunos();
}

function _populateCursoSelect(selectEl, selectedId) {
  if (!selectEl) return;
  const cursos = getAll('cursos') || [];
  selectEl.innerHTML = `<option value="">— Selecione um curso —</option>` + cursos.map(c => `<option value="${c.id}" ${c.id === selectedId ? 'selected' : ''}>${esc(c.nome)}</option>`).join('');
}

function initAlunoForm() {
  const id = query('id');
  const registro = getAll(tipo).find(a => a.id === id);
  const form = document.querySelector('form');
  if (!form) return;
  const selectCurso = form.elements['curso'] || document.querySelector('#curso');
  _populateCursoSelect(selectCurso, registro?.curso);

  // fill other fields if editing
  if (registro) {
    Object.keys(registro).forEach(k => {
      const e = form.elements[k];
      if (e && k !== 'curso') e.value = registro[k];
    });
    // ensure curso select selected already set above
  }

  // telefone mask simple
  const telefoneEl = form.elements['telefone'];
  if (telefoneEl) {
    telefoneEl.addEventListener('input', (e) => {
      const v = e.target.value.replace(/\D/g, '');
      if (v.length > 10) e.target.value = v.replace(/(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
      else if (v.length > 5) e.target.value = v.replace(/(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
      else if (v.length > 2) e.target.value = v.replace(/(\d{2})(\d{0,5})/, '($1) $2');
      else e.target.value = v;
    });
  }

  form.onsubmit = e => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(form));
    // minimal validation
    if (!dados.nome || !dados.email) {
      flash('Nome e e-mail são obrigatórios', 'danger', 3500);
      return;
    }
    if (!dados.curso) {
      flash('Selecione um curso', 'danger', 3500);
      return;
    }
    const lista = getAll(tipo);
    if (id) {
      const i = lista.findIndex(a => a.id === id);
      if (i >= 0) lista[i] = { ...lista[i], ...dados };
    } else {
      lista.push({ id: novoId(), ...dados });
    }
    saveAll(tipo, lista);
    flash('Aluno salvo com sucesso', 'success');
    location.href = 'index.html';
  };
}

function initAlunoDetalhe() {
  const a = getAll(tipo).find(x => x.id === query('id'));
  const cursosMap = _mapCursosById();
  const container = document.querySelector('#detalhe');
  if (!container) return;
  if (!a) {
    container.innerHTML = '<p>Aluno não encontrado.</p>';
    return;
  }
  const cursoNome = (cursosMap[a.curso] && cursosMap[a.curso].nome) || '-';
  container.innerHTML = `<p><strong>Nome:</strong> ${esc(a.nome)}</p><p><strong>E-mail:</strong> ${esc(a.email)}</p><p><strong>Telefone:</strong> ${esc(a.telefone || '-')}</p><p><strong>Curso:</strong> ${esc(cursoNome)}</p>`;
}
