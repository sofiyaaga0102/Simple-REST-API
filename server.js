
const express = require("express");

const app = express();
const PORT = 3001;

// Middleware to read JSON data
app.use(express.json());

// Initial student records
let students = [
    { id: 1, name: "Rahul", course: "BCA" },
    { id: 2, name: "Priya", course: "B.Tech" }
];

// Welcome API
app.get("/", (req, res) => {
    res.send("Welcome to Simple REST API!");
});

// GET API - View all students
app.get("/students", (req, res) => {
    res.status(200).json(students);
});

// POST API - Add a student
app.post("/students", (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    const newId = students.length > 0
        ? Math.max(...students.map(s => s.id)) + 1
        : 1;

    const newStudent = {
        id: newId,
        name: name,
        course: course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// PUT API - Update student
app.put("/students/:id", (req, res) => {
    const studentId = Number(req.params.id);

    const student = students.find(s => s.id === studentId);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    student.name = name;
    student.course = course;

    res.status(200).json({
        message: "Student updated successfully",
        student: student
    });
});

// DELETE API - Delete student
app.delete("/students/:id", (req, res) => {
    const studentId = Number(req.params.id);

    const studentIndex = students.findIndex(
        s => s.id === studentId
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
