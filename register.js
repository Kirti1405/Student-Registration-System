document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let course = document.getElementById("course").value.trim();

    // Validation
    if (name.length < 3) {
        alert("Name must be at least 3 characters");
        return;
    }

    if (!email.includes("@")) {
        alert("Enter valid email");
        return;
    }

    // Get existing data
    let students = JSON.parse(localStorage.getItem("students")) || [];

    // Add new student
    students.push({ name, email, course });

    // Save back to localStorage
    localStorage.setItem("students", JSON.stringify(students));

    alert("✅ Student Registered Successfully!");

    // Redirect
    window.location.href = "students.html";
});