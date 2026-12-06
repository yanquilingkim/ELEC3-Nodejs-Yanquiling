
/*
 * N6: Middleware
 * Name: Kimber Yanquiling
 * Section: IV-BSIT-B
 * Date: December 6, 2026
 */

const express = require("express");
const app = express();

let students = [
    { id: 1, name: "Ash Reyes", course: "BSIT" },
    { id: 2, name: "Mark Santos", course: "BSIT" },
    { id: 3, name: "Bea Cruz", course: "BSIT" }
];

// Logger Middleware
function logger(req, res, next) {
    console.log(req.method, req.originalUrl, new Date().toISOString());
    next();
}

// JSON Middleware
function jsonHeader(req, res, next) {
    res.set("Content-Type", "application/json");
    next();
}

// Apply Middleware
app.use(logger);
app.use(express.json());
app.use("/api", jsonHeader);

// GET all students
app.get("/api/students", (req, res) => {
    res.json(students);
});

// POST new student
app.post("/api/students", (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({ message: "name and course are required" });
    }

    const student = {
        id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name,
        course
    };

    students.push(student);
    res.status(201).json(student);
});

// GET one student
app.get("/api/students/:id", (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));

    if (!student) return res.status(404).json({ message: "Student not found" });

    res.json(student);
});

// PUT update student
app.put("/api/students/:id", (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));

    if (!student) return res.status(404).json({ message: "Student not found" });

    student.name = req.body.name || student.name;
    student.course = req.body.course || student.course;

    res.json(student);
});

// DELETE student
app.delete("/api/students/:id", (req, res) => {
    const index = students.findIndex(s => s.id === Number(req.params.id));

    if (index === -1) return res.status(404).json({ message: "Student not found" });

    const deleted = students.splice(index, 1)[0];
    res.json({ message: "Student deleted", student: deleted });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: "Endpoint not found" });
});

// Start server
app.listen(8002, () => {
    console.log("N6 API running at http://localhost:8002/api/students");
});
