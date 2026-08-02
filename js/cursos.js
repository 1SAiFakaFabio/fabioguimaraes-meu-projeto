// js/cursos.js
const tipoCursos = 'cursos';

function renderCursos() {
  const corpo = document.querySelector('#lista');
  if (!corpo) return;
  const busca = (document.querySelector('#busca')?.value || '').toLowerCase();
  const dados = getAll('cursos').filter(c => `${c.nome} ${c.codigo} ${c.duracao}`.toLowerCase().includes(busca));
  corpo.innerHTML = dados.length ? dados.map(c => `<tr><td>${esc(c.codigo)}</td><td>${esc(c.nome)}</td><td>${esc(c.duracao)}</td><td><a class="btn small secondary" href="detalhe.html?id=${c.id}">Detalhes</a> <a class="btn small" href="cadastro.html?id=${c.id}">Editar</a> <button class="btn small danger" onclick="excluirCurso('${c.id}')">Excluir</button></td></tr>`).join('') : '<tr><td colspan="4" class="empty">Nenhum curso encontrado.</td></tr>';
}

function excluirCurso(id) {
  if (!confirm('Deseja excluir este curso? Os alunos vinculados não serão removidos automaticamente.')) return;
  saveAll('cursos', getAll('cursos').filter(c => c.id !== id));
  flash('Curso excluído', 'success');
  renderCursos();
}

function initCursoForm() {
  const id = query('id');
  const registro = getAll('cursos').find(c => c.id === id);
  const form = document.querySelector('form');
  if (!form) return;
  if (registro) Object.keys(registro).forEach(k => {
    const e = form.elements[k];
    if (e) e.value = registro[k];
  });
  form.onsubmit = e => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(form));
    const lista = getAll('cursos');
    if (id) {
      const i = lista.findIndex(c => c.id === id);
      lista[i] = { ...lista[i], ...dados };
    } else {
      lista.push({ id: novoId(), ...dados });
    }
    saveAll('cursos', lista);
    flash('Curso salvo com sucesso', 'success');
    location.href = 'index.html';
  };
}

function initCursoDetalhe() {
  const c = getAll('cursos').find(x => x.id === query('id'));
  const container = document.querySelector('#detalhe');
  if (!container) return;
  if (!c) {
    container.innerHTML = '<p>Curso não encontrado.</p>';
    return;
  }
  container.innerHTML = `<p><strong>Código:</strong> ${esc(c.codigo)}</p><p><strong>Nome:</strong> ${esc(c.nome)}</p><p><strong>Duração:</strong> ${esc(c.duracao)}</p><p><strong>Descrição:</strong> ${esc(c.descricao || '-')}</p>`;
}
