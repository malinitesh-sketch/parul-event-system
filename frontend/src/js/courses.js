
fetch("http://localhost:5000/api/courses")
  .then(res => res.json())
  .then(result => {
    const courses = result.data;
    const tbody = document.getElementById("courseTableBody");

    tbody.innerHTML = "";

    courses.forEach(course => {
      tbody.innerHTML += `
        <tr>
          <td>${course.course_name}</td>
          <td>${course.duration}</td>
          <td>${course.department}</td>
          <td>₹${course.fees}</td>
        </tr>
      `;
    });
  })
  .catch(err => {
    console.error("Error loading courses", err);
  });

  function searchMarks() {
  const id = document.getElementById("studentId").value;

  fetch(`http://localhost:5000/api/marks/${id}`)
    .then(res => res.json())
    .then(result => {
      const tbody = document.getElementById("marksTableBody");
      tbody.innerHTML = "";

      result.data.forEach(m => {
        tbody.innerHTML += `
          <tr>
            <td>${m.subject}</td>
            <td>${m.internal}</td>
            <td>${m.external}</td>
            <td>${m.total}</td>
          </tr>
        `;
      });
    });
}
