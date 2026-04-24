// ===== GET ELEMENTS =====
const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");
const downloadBtn = document.getElementById("downloadBtn");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

// ===== GRADE FUNCTION =====
function getGrade(marks){
    marks = Number(marks);

    if(marks >= 90) return "A";
    else if(marks >= 75) return "B";
    else if(marks >= 60) return "C";
    else if(marks >= 50) return "D";
    else return "F";
}

// ===== DISPLAY STUDENTS =====
function displayStudents(data){

    studentList.innerHTML = "";

    data.forEach((student,index)=>{

        const row = document.createElement("tr");
        const grade = getGrade(student.marks);

        if(grade === "A"){
            row.classList.add("top-performer");
        }

        row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.branch}</td>
        <td>${student.marks}</td>
        <td>${grade}</td>
        <td>
            <button onclick="editStudent(${index})">Edit</button>
            <button onclick="deleteStudent(${index})">Delete</button>
        </td>
        `;

        studentList.appendChild(row);
    });
}

// ===== ADD / UPDATE STUDENT =====
form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const branch = document.getElementById("branch").value.trim();
    const marks = document.getElementById("marks").value.trim();

    if(name === "" || roll === "" || branch === "" || marks === ""){
        message.textContent = "Please fill all fields!";
        return;
    }

    const student = {name, roll, branch, marks};

    if(editIndex === -1){
        students.push(student);
        message.textContent = "Student Added ✅";
    } else {
        students[editIndex] = student;
        editIndex = -1;
        message.textContent = "Student Updated ✏️";
    }

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents(students);
    form.reset();

    form.querySelector("button").textContent = "Add Student";
});

// ===== EDIT STUDENT =====
function editStudent(index){

    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("branch").value = student.branch;
    document.getElementById("marks").value = student.marks;

    editIndex = index;

    form.querySelector("button").textContent = "Update Student";
}

// ===== DELETE STUDENT =====
function deleteStudent(index){

    if(confirm("Are you sure you want to delete this student?")){
        students.splice(index,1);
        localStorage.setItem("students", JSON.stringify(students));
        displayStudents(students);
    }
}

// ===== SEARCH =====
searchInput.addEventListener("input", function(){

    const value = searchInput.value.toLowerCase();

    const filtered = students.filter(s =>
        s.name.toLowerCase().includes(value) ||
        s.roll.includes(value)
    );

    displayStudents(filtered);
});

// ===== DOWNLOAD DATA (CSV) =====
downloadBtn.addEventListener("click", function(){

    let csv = "Name,Roll,Branch,Marks\n";

    students.forEach(s=>{
        csv += `${s.name},${s.roll},${s.branch},${s.marks}\n`;
    });

    const blob = new Blob([csv], {type:"text/csv"});

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "students.csv";

    link.click();
});

// ===== INITIAL LOAD =====
displayStudents(students);