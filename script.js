let students = [];
let studentId = 1;

const nameInput = document.getElementById("studentName");
const gradeInput = document.getElementById("studentGrade");
const addButton = document.getElementById("addStudentBtn");
const tableBody = document.getElementById("studentTableBody");
const averageGradeDisplay = document.getElementById("averageGrade");

addButton.addEventListener("click", addStudent);

function addStudent() {

    const name = nameInput.value.trim();
    const grade = Number(gradeInput.value);

    // Validation
    if (name === "") {
        alert("Student name cannot be empty.");
        return;
    }

    if (isNaN(grade) || grade < 0 || grade > 100) {
        alert("Grade must be between 0 and 100.");
        return;
    }

    const student = {
        id: studentId++,
        name: name,
        grade: grade
    };

    students.push(student);

    renderStudents();

    nameInput.value = "";
    gradeInput.value = "";
}

function renderStudents() {

    tableBody.innerHTML = "";

    const average = calculateAverage();

    students.forEach(student => {

        const row = document.createElement("tr");

        if (student.grade > average) {
            row.classList.add("above-average");
        }

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td>
                <button onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });

    averageGradeDisplay.textContent = average.toFixed(2);
}

function deleteStudent(id) {

    students = students.filter(student => student.id !== id);

    renderStudents();
}

function calculateAverage() {

    if (students.length === 0) {
        return 0;
    }

    let total = 0;

    students.forEach(student => {
        total += student.grade;
    });

    return total / students.length;
}