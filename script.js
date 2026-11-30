const table = document.getElementById("student-table");

// Calculate total
function calculateTotal(student) {
  return Number(student.midterm) + Number(student.final);
}

// Calculate grade
function calculateGrade(total) {
  if (total >= 80) return "A";
  if (total >= 70) return "B";
  if (total >= 60) return "C";
  if (total >= 50) return "D";
  return "F";
}

// Display students
function displayStudents() {
  table.innerHTML = "";

  students.forEach((student, index) => {
    const total = calculateTotal(student);
    const grade = calculateGrade(total);

    const row = document.createElement("tr");

    row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>

            <td class="editable"
                data-index="${index}"
                data-field="midterm">
                ${student.midterm}
            </td>

            <td class="editable"
                data-index="${index}"
                data-field="final">
                ${student.final}
            </td>

            <td><strong>${total}</strong></td>
            <td><strong>${grade}</strong></td>
        `;

    table.appendChild(row);
  });
}

// Handle editing
table.addEventListener("click", function (event) {
  const cell = event.target.closest(".editable");

  if (!cell || cell.querySelector("input")) return;

  const index = Number(cell.dataset.index);
  const field = cell.dataset.field;

  const oldScore = students[index][field];

  const input = document.createElement("input");

  input.type = "number";
  input.min = 0;
  input.max = 50;
  input.step = "any";
  input.value = oldScore;
  input.className = "form-control text-center";

  cell.textContent = "";
  cell.appendChild(input);

  input.focus();
  input.select();

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      const value = input.value.trim();
      const newScore = Number(value);

      if (
        value === "" ||
        !Number.isFinite(newScore) ||
        newScore < 0 ||
        newScore > 50
      ) {
        alert("Score must be between 0 and 50.");
        return;
      }

      students[index][field] = newScore;

      displayStudents();
    }

    if (e.key === "Escape") {
      displayStudents();
    }
  });
});

// Initial display
displayStudents();
