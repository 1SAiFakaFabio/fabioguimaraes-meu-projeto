(() => {
  const KEY_COURSES = "crud_courses";
  const KEY_STUDENTS = "crud_students";

  const courseForm = document.getElementById("course-form");
  const courseId = document.getElementById("course-id");
  const courseName = document.getElementById("course-name");
  const courseCancel = document.getElementById("course-cancel");
  const courseFilter = document.getElementById("course-filter");
  const coursesList = document.getElementById("courses-list");

  const studentForm = document.getElementById("student-form");
  const studentId = document.getElementById("student-id");
  const studentName = document.getElementById("student-name");
  const studentCourse = document.getElementById("student-course");
  const studentCancel = document.getElementById("student-cancel");
  const studentFilter = document.getElementById("student-filter");
  const studentsList = document.getElementById("students-list");

  const exportBtn = document.getElementById("export-json");
  const importBtn = document.getElementById("import-json");
  const importFile = document.getElementById("import-file");
  const clearDataBtn = document.getElementById("clear-data");

  let courses = [];
  let students = [];

  const save = () => {
    localStorage.setItem(KEY_COURSES, JSON.stringify(courses));
    localStorage.setItem(KEY_STUDENTS, JSON.stringify(students));
  };
  const load = () => {
    courses = JSON.parse(localStorage.getItem(KEY_COURSES) || "[]");
    students = JSON.parse(localStorage.getItem(KEY_STUDENTS) || "[]");
  };
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2,6);

  function renderCourseOptions() {
    studentCourse.innerHTML = "<option value=\"\">(sem curso)</option>";
    courses.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.id; opt.textContent = c.name;
      studentCourse.appendChild(opt);
    });
  }

  function renderCourses() {
    const q = courseFilter.value.trim().toLowerCase();
    coursesList.innerHTML = "";
    const filtered = courses.filter(c => c.name.toLowerCase().includes(q));
    if (!filtered.length) {
      coursesList.innerHTML = "<li class=\"meta\">Nenhum curso encontrado</li>"; return;
    }
    filtered.forEach(c => {
      const li = document.createElement("li");
      const left = document.createElement("div");
      left.innerHTML = `<strong>${escapeHtml(c.name)}</strong><div class="meta">${countStudentsInCourse(c.id)} aluno(s)</div>`;
      const actions = document.createElement("div");
      actions.className = "actions";
      const edit = document.createElement("button"); edit.textContent="Editar"; edit.className="edit";
      edit.onclick = () => { courseId.value = c.id; courseName.value = c.name; courseName.focus(); };
      const del = document.createElement("button"); del.textContent="Apagar"; del.className="del";
      del.onclick = () => { if(confirm("Remover curso e desvincular alunos?")) removeCourse(c.id); };
      actions.appendChild(edit); actions.appendChild(del);
      li.appendChild(left); li.appendChild(actions);
      coursesList.appendChild(li);
    });
  }

  function renderStudents() {
    const q = studentFilter.value.trim().toLowerCase();
    studentsList.innerHTML = "";
    const filtered = students.filter(s => s.name.toLowerCase().includes(q));
    if (!filtered.length) { studentsList.innerHTML = "<li class=\"meta\">Nenhum aluno encontrado</li>"; return; }
    filtered.forEach(s => {
      const li = document.createElement("li");
      const courseNameText = courses.find(c => c.id === s.courseId)?.name || "(sem curso)";
      const left = document.createElement("div");
      left.innerHTML = `<strong>${escapeHtml(s.name)}</strong><div class="meta">${escapeHtml(courseNameText)}</div>`;
      const actions = document.createElement("div"); actions.className="actions";
      const edit = document.createElement("button"); edit.textContent="Editar"; edit.className="edit";
      edit.onclick = () => { studentId.value = s.id; studentName.value = s.name; studentCourse.value = s.courseId||""; studentName.focus(); };
      const del = document.createElement("button"); del.textContent="Apagar"; del.className="del";
      del.onclick = () => { if(confirm("Remover este aluno?")) removeStudent(s.id); };
      actions.appendChild(edit); actions.appendChild(del);
      li.appendChild(left); li.appendChild(actions);
      studentsList.appendChild(li);
    });
  }

  function escapeHtml(s){ return String(s).replace(/[&<>"']/g, m=>({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" })[m]); }
  function countStudentsInCourse(courseId){ return students.filter(s=>s.courseId===courseId).length; }

  function addOrUpdateCourse(e){
    e.preventDefault();
    const name = courseName.value.trim();
    if(!name){ alert("Informe o nome do curso"); return; }
    if(courseId.value){
      const idx = courses.findIndex(c=>c.id===courseId.value);
      if(idx>=0){ courses[idx].name = name; save(); resetCourseForm(); renderAll(); }
    } else {
      courses.push({ id:newId(), name });
      save(); resetCourseForm(); renderAll();
    }
  }
  function resetCourseForm(){ courseId.value=""; courseName.value=""; }
  function removeCourse(id){
    students = students.map(s => (s.courseId===id? {...s, courseId: ""} : s));
    courses = courses.filter(c=>c.id!==id);
    save(); renderAll();
  }

  function addOrUpdateStudent(e){
    e.preventDefault();
    const name = studentName.value.trim();
    const courseIdVal = studentCourse.value || "";
    if(!name){ alert("Informe o nome do aluno"); return; }
    if(studentId.value){
      const idx = students.findIndex(s=>s.id===studentId.value);
      if(idx>=0){ students[idx].name = name; students[idx].courseId = courseIdVal; save(); resetStudentForm(); renderAll(); }
    } else {
      students.push({ id:newId(), name, courseId: courseIdVal });
      save(); resetStudentForm(); renderAll();
    }
  }
  function resetStudentForm(){ studentId.value=""; studentName.value=""; studentCourse.value=""; }
  function removeStudent(id){ students = students.filter(s=>s.id!==id); save(); renderAll(); }

  function exportJSON(){
    const payload = { courses, students, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "crud_export.json"; document.body.appendChild(a); a.click();
    a.remove(); URL.revokeObjectURL(url);
  }

  function importJSONFile(file){
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(reader.result);
        if(Array.isArray(obj.courses) && Array.isArray(obj.students)){
          courses = obj.courses;
          students = obj.students;
          save(); renderAll();
          alert("Importação concluída.");
        } else alert("Arquivo inválido: estrutura esperada não encontrada.");
      } catch(err){
        alert("Erro ao ler JSON: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  function renderAll(){ renderCourseOptions(); renderCourses(); renderStudents(); }

  courseForm.addEventListener("submit", addOrUpdateCourse);
  courseCancel.addEventListener("click", (e)=>{ e.preventDefault(); resetCourseForm(); });
  studentForm.addEventListener("submit", addOrUpdateStudent);
  studentCancel.addEventListener("click", (e)=>{ e.preventDefault(); resetStudentForm(); });

  courseFilter.addEventListener("input", renderCourses);
  studentFilter.addEventListener("input", renderStudents);

  exportBtn.addEventListener("click", exportJSON);
  importBtn.addEventListener("click", ()=> importFile.click());
  importFile.addEventListener("change", (ev) => {
    const f = ev.target.files && ev.target.files[0];
    if(f) importJSONFile(f);
    importFile.value = "";
  });

  clearDataBtn.addEventListener("click", () => {
    if(confirm("Remover TODOS os dados (cursos e alunos) do navegador?")) {
      localStorage.removeItem(KEY_COURSES); localStorage.removeItem(KEY_STUDENTS);
      load(); renderAll(); alert("Dados removidos.");
    }
  });

  load(); renderAll();
  window._crud = { load, save, courses, students };
})();
