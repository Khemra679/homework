const studentsList = [
  { name: "Dara", subject: "Mathematics", grade: "A" },
  { name: "Sok", subject: "English", grade: "B+" },
  { name: "Maly", subject: "Science", grade: "A-" }
];

function renderStudents() {
  const tableBody = document.getElementById("table-body");
  tableBody.innerHTML = studentsList.map(student => `
    <tr>
      <td>${student.name}</td>
      <td>${student.subject}</td>
      <td>${student.grade}</td>
    </tr>
  `).join('');
}

renderStudents();
