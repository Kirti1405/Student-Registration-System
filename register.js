<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Student Records</title>

<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">

<style>
body {
  background: linear-gradient(to right, #1e3c72, #2a5298);
  font-family: 'Segoe UI', sans-serif;
}

/* Card Container */
.table-container {
  background: white;
  padding: 30px;
  border-radius: 15px;
  animation: fadeIn 0.8s ease-in-out;
}

/* Heading */
h3 {
  font-weight: bold;
  color: #2a5298;
}

/* Search Box */
#search {
  border-radius: 25px;
  padding: 10px 15px;
  border: 2px solid #2a5298;
  transition: 0.3s;
}
#search:focus {
  box-shadow: 0 0 10px rgba(42,82,152,0.5);
  border-color: #1e3c72;
}

/* Table */
.table {
  border-radius: 10px;
  overflow: hidden;
}
.table thead {
  background: #2a5298;
  color: white;
}
.table tbody tr:hover {
  background: #f2f6ff;
  transition: 0.3s;
}

/* Button */
.btn-danger {
  border-radius: 20px;
  padding: 5px 12px;
}

/* Animation */
@keyframes fadeIn {
  from {opacity: 0; transform: translateY(20px);}
  to {opacity: 1; transform: translateY(0);}
}
</style>
</head>

<body>

<div class="container mt-5">
  <div class="table-container shadow-lg">
    
    <h3 class="text-center mb-4">📚 Student Records</h3>

    <input type="text" id="search" class="form-control mb-4" placeholder="🔍 Search student...">

    <div class="table-responsive">
      <table class="table table-hover align-middle text-center">
        <thead>
          <tr>
            <th>👤 Name</th>
            <th>📧 Email</th>
            <th>🎓 Course</th>
            <th>⚙ Action</th>
          </tr>
        </thead>
        <tbody id="list"></tbody>
      </table>
    </div>

  </div>
</div>

<script>
let students = JSON.parse(localStorage.getItem("students")) || [];
let list = document.getElementById("list");
let search = document.getElementById("search");

function show(data){
  list.innerHTML = "";
  data.forEach((s, index) => {
    list.innerHTML += `
    <tr>
      <td>${s.name}</td>
      <td>${s.email}</td>
      <td><span class="badge bg-primary">${s.course}</span></td>
      <td>
        <button class="btn btn-danger btn-sm" onclick="del(${index})">Delete</button>
      </td>
    </tr>`;
  });
}

function del(index){
  students.splice(index,1);
  localStorage.setItem("students", JSON.stringify(students));
  show(students);
}

search.addEventListener("keyup", function(){
  let value = this.value.toLowerCase();
  let filtered = students.filter(s =>
    s.name.toLowerCase().includes(value) ||
    s.email.toLowerCase().includes(value) ||
    s.course.toLowerCase().includes(value)
  );
  show(filtered);
});

show(students);
</script>

</body>
</html>
