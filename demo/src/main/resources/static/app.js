const baseUrl = "http://localhost:8080/students";
const results = document.getElementById('results');

function showMessage(message, isError = false) {
    results.innerHTML = `<div class="${isError ? 'error' : 'success'}">${message}</div>`;
}

// ✅ Render single student
function renderStudent(student) {
    return `
        <div class="student-card">
            <strong>ID:</strong> ${student.id}<br/>
            <strong>Name:</strong> ${student.name}<br/>
            <strong>Email:</strong> ${student.email}<br/>
            <strong>Course:</strong> ${student.course}
        </div>
    `;
}

// ✅ Render table
function renderStudentTable(students) {
    if (!students || students.length === 0) {
        return "<p>No students found.</p>";
    }

    const rows = students.map(s => `
        <tr>
            <td>${s.id}</td>
            <td>${s.name}</td>
            <td>${s.email}</td>
            <td>${s.course}</td>
        </tr>
    `).join('');

    return `
        <table border="1">
            <thead>
                <tr>
                    <th>ID</th><th>Name</th><th>Email</th><th>Course</th>
                </tr>
            </thead>
            <tbody>${rows}</tbody>
        </table>
    `;
}

// ✅ GET ALL
async function fetchAllStudents() {
    try {
        const res = await fetch(baseUrl);
        if (!res.ok) throw new Error("Failed to fetch students");

        const data = await res.json();
        results.innerHTML = renderStudentTable(data);

    } catch (err) {
        showMessage(err.message, true);
    }
}

// ✅ GET BY ID
async function fetchStudentById(id) {
    if (!id) return showMessage("Please enter ID", true);

    try {
        const res = await fetch(`${baseUrl}/${id}`);
        if (!res.ok) throw new Error("Student not found");

        const data = await res.json();
        results.innerHTML = renderStudent(data);

    } catch (err) {
        showMessage(err.message, true);
    }
}

// ✅ CREATE
async function createStudent(e) {
    e.preventDefault();

    const name = document.getElementById('create-name').value.trim();
    const email = document.getElementById('create-email').value.trim();
    const course = document.getElementById('create-course').value.trim();

    // 🔥 Validation
    if (!name || !email || !course) {
        return showMessage("All fields are required", true);
    }

    console.log("Sending:", { name, email, course }); // DEBUG

    try {
        const res = await fetch(baseUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, course })
        });

        if (!res.ok) {
            const text = await res.text();
            throw new Error(text || "Failed to create student");
        }

        showMessage("Student created successfully");
        e.target.reset();
        fetchAllStudents();

    } catch (err) {
        showMessage(err.message, true);
    }
}

// ✅ UPDATE
async function updateStudent(e) {
    e.preventDefault();

    const id = document.getElementById('update-id').value;
    const name = document.getElementById('update-name').value.trim();
    const email = document.getElementById('update-email').value.trim();
    const course = document.getElementById('update-course').value.trim();

    if (!id || !name || !email || !course) {
        return showMessage("All fields are required", true);
    }

    try {
        const res = await fetch(`${baseUrl}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, course })
        });

        if (!res.ok) throw new Error("Update failed");

        showMessage("Student updated successfully");
        e.target.reset();
        fetchAllStudents();

    } catch (err) {
        showMessage(err.message, true);
    }
}

// ✅ DELETE
async function deleteStudent(e) {
    e.preventDefault();

    const id = document.getElementById('delete-id').value;

    if (!id) return showMessage("Enter ID", true);

    try {
        const res = await fetch(`${baseUrl}/${id}`, {
            method: "DELETE"
        });

        if (!res.ok) throw new Error("Delete failed or ID not found");

        showMessage("Student deleted successfully");
        e.target.reset();
        fetchAllStudents();

    } catch (err) {
        showMessage(err.message, true);
    }
}

// ✅ GET BY ID FORM
async function fetchStudent(e) {
    e.preventDefault();
    const id = document.getElementById('view-id').value;
    fetchStudentById(id);
}

// ✅ INIT
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("create-form").addEventListener("submit", createStudent);
    document.getElementById("update-form").addEventListener("submit", updateStudent);
    document.getElementById("delete-form").addEventListener("submit", deleteStudent);
    document.getElementById("get-by-id-form").addEventListener("submit", fetchStudent);
    document.getElementById("fetch-all").addEventListener("click", fetchAllStudents);

    fetchAllStudents();
});