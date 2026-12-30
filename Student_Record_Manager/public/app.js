// Frontend JavaScript: communicates with the Express REST API.
const API_URL = '/api/students';

const form = document.getElementById('studentForm');
const studentIdInput = document.getElementById('studentId');
const nameInput = document.getElementById('name');
const rollInput = document.getElementById('rollNumber');
const branchInput = document.getElementById('branch');
const marksInput = document.getElementById('marks');
const tableBody = document.getElementById('studentTable');
const message = document.getElementById('message');
const formTitle = document.getElementById('formTitle');
const saveButton = document.getElementById('saveButton');
const cancelButton = document.getElementById('cancelButton');
const searchInput = document.getElementById('searchInput');
const recordCount = document.getElementById('recordCount');

function showMessage(text, type = 'success') {
  message.textContent = text;
  message.className = `message ${type}`;
}

async function checkServer() {
  const status = document.getElementById('serverStatus');
  try {
    const response = await fetch('/api/health');
    const data = await response.json();
    status.textContent = data.status === 'OK' ? 'Server connected' : 'Server issue';
  } catch {
    status.textContent = 'Server not reachable';
  }
}

async function loadStudents(search = '') {
  tableBody.innerHTML = '<tr><td colspan="5" class="empty">Loading...</td></tr>';
  try {
    const url = search ? `${API_URL}?search=${encodeURIComponent(search)}` : API_URL;
    const response = await fetch(url);
    const students = await response.json();
    if (!response.ok) throw new Error(students.message || 'Could not load records.');

    recordCount.textContent = `${students.length} record(s) found`;
    tableBody.innerHTML = '';

    if (students.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="5" class="empty">No student records found.</td></tr>';
      return;
    }

    students.forEach((student) => {
      const row = document.createElement('tr');
      // textContent is used to display user input safely as text.
      const values = [student.name, student.rollNumber, student.branch, `${student.marks}%`];
      values.forEach((value) => {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.appendChild(cell);
      });

      const actions = document.createElement('td');
      const editButton = document.createElement('button');
      editButton.textContent = 'Edit';
      editButton.className = 'small secondary';
      editButton.addEventListener('click', () => startEdit(student));

      const deleteButton = document.createElement('button');
      deleteButton.textContent = 'Delete';
      deleteButton.className = 'small danger';
      deleteButton.addEventListener('click', () => deleteStudent(student._id));

      actions.append(editButton, deleteButton);
      row.appendChild(actions);
      tableBody.appendChild(row);
    });
  } catch (error) {
    tableBody.innerHTML = `<tr><td colspan="5" class="empty">${error.message}</td></tr>`;
    recordCount.textContent = 'Unable to load records';
  }
}

function getFormData() {
  return {
    name: nameInput.value.trim(),
    rollNumber: rollInput.value.trim(),
    branch: branchInput.value.trim(),
    marks: Number(marksInput.value)
  };
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const id = studentIdInput.value;
  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/${id}` : API_URL;

  try {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(getFormData())
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Request failed.');

    showMessage(result.message);
    resetForm();
    loadStudents(searchInput.value.trim());
  } catch (error) {
    showMessage(error.message, 'error');
  }
});

function startEdit(student) {
  studentIdInput.value = student._id;
  nameInput.value = student.name;
  rollInput.value = student.rollNumber;
  branchInput.value = student.branch;
  marksInput.value = student.marks;
  formTitle.textContent = 'Update Student';
  saveButton.textContent = 'Save Changes';
  cancelButton.classList.remove('hidden');
  nameInput.focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
  form.reset();
  studentIdInput.value = '';
  formTitle.textContent = 'Add Student';
  saveButton.textContent = 'Add Student';
  cancelButton.classList.add('hidden');
}

cancelButton.addEventListener('click', resetForm);

async function deleteStudent(id) {
  if (!window.confirm('Are you sure you want to delete this student record?')) return;
  try {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Delete failed.');
    showMessage(result.message);
    loadStudents(searchInput.value.trim());
  } catch (error) {
    showMessage(error.message, 'error');
  }
}

document.getElementById('searchButton').addEventListener('click', () => {
  loadStudents(searchInput.value.trim());
});
document.getElementById('resetButton').addEventListener('click', () => {
  searchInput.value = '';
  loadStudents();
});
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') loadStudents(searchInput.value.trim());
});

checkServer();
loadStudents();
