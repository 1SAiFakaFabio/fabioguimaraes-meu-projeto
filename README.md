# Projeto CRUD — Alunos e Cursos

Versão atualizada — inclui:
- Relação Alunos ⇄ Cursos (campo `curso` no aluno é um id que referencia cursos)
- Select de cursos no formulário de aluno (populado dinamicamente)
- Exportar / Importar JSON (backup/restore)
- Seed de dados de exemplo (botão "Adicionar dados de exemplo")
- Flash messages melhoradas, validação mínima e máscara simples para telefone
- Estrutura pronta para publicação em GitHub Pages / Netlify

Como subir a atualização (passo a passo)
1. Extraia o ZIP ou copie os arquivos para a pasta do projeto.
2. Teste abrindo `index.html` localmente (arraste o arquivo para o navegador).
3. Para GitHub Pages:
   - Faça push dos arquivos para um branch no seu repositório (ex.: crud-alunos-cursos-update).
   - Vá em Settings → Pages e selecione o branch e a pasta (root) como fonte.
4. Para Netlify: acesse https://app.netlify.com/drop e arraste a pasta `meu-projeto-web` para publicar.

Formato de exportação/importação JSON
- Export cria um arquivo com `{ "cursos": [...], "alunos": [...], "exportedAt": "..." }`.
- Import aceita o mesmo formato.

Notas
- O relacionamento entre aluno e curso é feito por `id` do curso (armazenado no campo `curso` do aluno).
- Seed adiciona dados de exemplo apenas se as coleções estiverem vazias.
