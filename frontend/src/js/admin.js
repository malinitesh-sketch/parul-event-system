const table = document.getElementById("studentTable");

// Load students
fetch("http://localhost:5000/api/admin/students")
  .then(res => res.json())
  .then(data => {
    if (!data.success) return;

    data.students.forEach(student => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${student.user_id}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.created_at}</td>
        <td>
          <button onclick="deleteStudent(${student.user_id})">
            Delete
          </button>
        </td>
      `;

      table.appendChild(row);
    });
  });

// Delete student
function deleteStudent(id) {
  if (!confirm("Are you sure?")) return;

  fetch(`http://localhost:5000/api/admin/students/${id}`, {
    method: "DELETE"
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      alert("Student deleted");
      location.reload();
    }
  });
}
