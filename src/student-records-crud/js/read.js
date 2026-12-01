let students = [];

const tableBody = document.querySelector('#student-table tbody');
const searchInput = document.getElementById('search');

let latestRequest = 0; 

function showMessageRow(text) {
    tableBody.innerHTML = '';
    const row = tableBody.insertRow();
    const cell = row.insertCell();
    cell.colSpan = 4;
    cell.textContent = text;
}

async function renderTable(search = searchInput.value) {
    const term = (search || '').trim();
    const query = term ? '?search=' + encodeURIComponent(term) : '';
    const requestId = ++latestRequest;

    let result;
    try {
        result = await apiRequest('read.php' + query, 'GET');
    } catch (err) {
        if (requestId === latestRequest) showMessageRow('Could not load records.');
        return;
    }

    if (requestId !== latestRequest) return; 

    if (!result.success) {
        showMessageRow(result.message || 'Failed to load students.');
        return;
    }

    students = result.data;

    if (students.length === 0) {
        showMessageRow('No records yet');
        return;
    }

    tableBody.innerHTML = '';

    students.forEach(student => {
        const row = tableBody.insertRow();

        row.insertCell().textContent = student.name;
        row.insertCell().textContent = student.course;
        row.insertCell().textContent = student.year_level;

        const actions = row.insertCell();

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.textContent = 'Edit';
        editBtn.className = 'edit-btn';
        editBtn.addEventListener('click', () => startEdit(student.id));

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => deleteStudent(student.id));

        actions.append(editBtn, ' ', deleteBtn);
    });
}

let searchTimer;
searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => renderTable(searchInput.value), 300);
});

renderTable();