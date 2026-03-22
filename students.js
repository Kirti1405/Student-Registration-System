let students = JSON.parse(localStorage.getItem("students")) || [];
let list = document.getElementById("list");
let search = document.getElementById("search");

// Show students
function show(data) {
    list.innerHTML = "";

    data.forEach((s, index) => {
        list.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.email}</td>
            <td>${s.course}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>`;
    });
}

// Delete function
function deleteStudent(index) {
    if (confirm("Are you sure you want to delete?")) {
        students.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(students));
        show(students);
    }
}

// Search functionality
search.addEventListener("keyup", function () {
    let value = this.value.toLowerCase();

    let filtered = students.filter(s =>
        s.name.toLowerCase().includes(value) ||
        s.email.toLowerCase().includes(value) ||
        s.course.toLowerCase().includes(value)
    );

    show(filtered);
});

// Initial load
show(students);