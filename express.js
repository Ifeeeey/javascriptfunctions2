const express = require("express");

const app = express();
app.use(express.json());

// In-memory database
let students = [];
let idCounter = 1;


// CREATE Student
app.post("/students", (req, res) => {
const { name, email, course, age } = req.body;

if (!name || !email) {
return res.status(400).json({ message: "Name and email are required" });
}

const student = {
id: idCounter++,
name,
email,
course,
age
};

students.push(student);

res.status(201).json({
message: "Student created successfully",
data: student
});
});


// GET All Students
app.get("/students", (req, res) => {
res.json({
count: students.length,
data: students
});
});


// GET Student By ID
app.get("/students/:id", (req, res) => {
const id = parseInt(req.params.id);

const student = students.find(s => s.id === id);

if (!student) {
return res.status(404).json({ message: "Student not found" });
}

res.json(student);
});


// UPDATE Student
app.put("/students/:id", (req, res) => {
const id = parseInt(req.params.id);

const student = students.find(s => s.id === id);

if (!student) {
return res.status(404).json({ message: "Student not found" });
}

const { name, email, course, age } = req.body;

if (name) student.name = name;
if (email) student.email = email;
if (course) student.course = course;
if (age) student.age = age;

res.json({
message: "Student updated",
data: student
});
});


// DELETE Student
app.delete("/students/:id", (req, res) => {
const id = parseInt(req.params.id);

const index = students.findIndex(s => s.id === id);

if (index === -1) {
return res.status(404).json({ message: "Student not found" });
}

const deletedStudent = students.splice(index, 1);

res.json({
message: "Student deleted",
data: deletedStudent
});
});


const PORT = 3000;

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});
