// Member 2 - Create feature
const studentForm = document.getElementById('student-form');

studentForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('student-id').value;
  const data = {
    name: document.getElementById('name').value.trim(),
    course: document.getElementById('course').value.trim(),
    year_level: Number(document.getElementById('year').value)
  };

  if (!data.name || !data.course || !Number.isInteger(data.year_level) || data.year_level < 1 || data.year_level > 5) {
    alert('Please enter a name, a course and a year level from 1 to 5.');
    return;
  }

  if (id) {
    await updateStudent(id, data);   // Member 4's function
  } else {
    await addStudent(data);
  }
});

async function addStudent(student) {
  const result = await apiRequest('create.php', 'POST', student);
  if (!result.success) {
    alert(result.message);           // show the server's message
    return;
  }
  resetForm();
  renderTable();                     // Member 3's function
}

function resetForm() {
  studentForm.reset();
  document.getElementById('student-id').value = '';
  document.getElementById('save-btn').textContent = 'Add Student';
  document.getElementById('cancel-btn').hidden = true;
}