const addStudentForm = document.getElementById("add-student-form");
const editStudentForm = document.getElementById("edit-student-form");
const addStudentList = document.getElementById("add-student-list");
const editStudentList = document.getElementById("edit-student-list");
const studentStatus = document.getElementById("student-status");
const updateStudentButton = document.getElementById("update-student-button");
const editIdInput = document.getElementById("edit-id");
const editKhmerNameInput = document.getElementById("edit-khmer-name");
const editEnglishNameInput = document.getElementById("edit-english-name");
const editAgeInput = document.getElementById("edit-age");
const editGenderInput = document.getElementById("edit-gender");

const storedStudents = JSON.parse(localStorage.getItem("students") || "[]");
const defaultStudents = [
  { id: 1, khmerName: "សុខ សីហា", englishName: "Sok Sitha", age: 17, gender: "Male" },
  { id: 2, khmerName: "ចន្ថា ស្រីល័ក្ខ", englishName: "Chantha Sreyleak", age: 18, gender: "Female" },
  { id: 3, khmerName: "វ៉ាន់ដា", englishName: "Vanda", age: 16, gender: "Male" },
  { id: 4, khmerName: "ប៉ុណ្ណា សុភា", englishName: "Ponna Sophea", age: 17, gender: "Female" },
  { id: 5, khmerName: "សុវណ្ណា រតនា", englishName: "Sovanna Ratana", age: 18, gender: "Female" }
];

const savedStudents = storedStudents.map(function (student) {
  return {
    id: Number(student.id),
    khmerName: student.khmerName || student.name || "",
    englishName: student.englishName || "",
    age: Number(student.age),
    gender: student.gender
  };
});

const students = savedStudents.length > 0 ? savedStudents : defaultStudents;

if (savedStudents.length === 0) {
  localStorage.setItem("students", JSON.stringify(students));
}
let nextStudentId = students.reduce(function (nextId, student) {
  return Math.max(nextId, Number(student.id) + 1);
}, 1);

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

function showStatus(message) {
  studentStatus.textContent = message;
}

function selectStudent(student) {
  editIdInput.value = student.id;
  editKhmerNameInput.value = student.khmerName;
  editEnglishNameInput.value = student.englishName;
  editAgeInput.value = student.age;
  editGenderInput.value = student.gender;
  updateStudentButton.disabled = false;
  showStatus("Editing student " + student.id + ".");
}

function createStudentRow(student) {
  const row = document.createElement("tr");
  [student.id, student.khmerName, student.englishName, student.age, student.gender].forEach(function (value) {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
  });

  const actionsCell = document.createElement("td");
  actionsCell.className = "student-actions";

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "student-action edit-action";
  editButton.textContent = "Edit";
  editButton.setAttribute("aria-label", "Edit " + student.englishName + " (" + student.khmerName + ")");
  editButton.addEventListener("click", function () {
    selectStudent(student);
  });

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "student-action delete-action";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", "Delete " + student.englishName + " (" + student.khmerName + ")");
  deleteButton.addEventListener("click", function () {
    const studentIndex = students.findIndex(function (item) {
      return item.id === student.id;
    });

    if (studentIndex === -1) {
      return;
    }

    students.splice(studentIndex, 1);
    saveStudents();

    if (editIdInput.value === String(student.id)) {
      editStudentForm.reset();
      updateStudentButton.disabled = true;
    }

    renderStudents();
    showStatus(student.englishName + " (" + student.khmerName + ") was deleted.");
  });

  actionsCell.append(editButton, deleteButton);
  row.appendChild(actionsCell);
  return row;
}

function renderStudents() {
  [addStudentList, editStudentList].forEach(function (list) {
    list.replaceChildren();
    students.forEach(function (student) {
      list.appendChild(createStudentRow(student));
    });
  });
}

addStudentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const student = {
    id: nextStudentId++,
    khmerName: document.getElementById("new-khmer-name").value.trim(),
    englishName: document.getElementById("new-english-name").value.trim(),
    age: Number(document.getElementById("new-age").value),
    gender: document.getElementById("new-gender").value
  };

  if (!student.khmerName || !student.englishName || !Number.isInteger(student.age) || student.age < 1 || !student.gender) {
    return;
  }

  students.push(student);
  saveStudents();
  renderStudents();
  addStudentForm.reset();
  showStatus(student.englishName + " (" + student.khmerName + ") was added.");
});

editStudentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const studentId = Number(editIdInput.value);
  const student = students.find(function (item) {
    return item.id === studentId;
  });

  if (!student || !editStudentForm.reportValidity()) {
    return;
  }

  const khmerName = editKhmerNameInput.value.trim();
  const englishName = editEnglishNameInput.value.trim();
  const age = Number(editAgeInput.value);
  const gender = editGenderInput.value;

  if (!khmerName || !englishName || !Number.isInteger(age) || age < 1 || !gender) {
    return;
  }

  student.khmerName = khmerName;
  student.englishName = englishName;
  student.age = age;
  student.gender = gender;

  saveStudents();
  renderStudents();
  showStatus(englishName + " (" + khmerName + ") was updated.");
});

renderStudents();
