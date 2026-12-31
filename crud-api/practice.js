// 1. Student Management System
// Create a Node.js application using Express.js to manage student records.

// Perform the following operations:
// 1. GET: Display all student records.
// 2. POST: Add a new student with ID, name, branch and semester.
// 3. PUT: Update the details of an existing student using their ID.
// 4. DELETE: Delete a student record using their ID.

const express = require('express');
 const app = express();

//  middle`ware
app.use(express.json());

// temprary student data
let students = [
    { id:1, name: 'amit', branch: "CSE",semester:'3'},
    { id:2, name: 'rahul', branch: "AIML",semester:'4' },
    { id:3, name: 'priya', branch: "it",semester:'2' }
];

// get -fectch all students
app.get('/students', (req, res) => {
    res.send(students);
});

// start server
app.listen(4000, () => {
    console.log('server is running on port 4000');
});

// post - create new student
app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        branch: req.body.branch,
        semester: req.body.semester
    };
    students.push(newStudent);
    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});


// put - update student by id
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }
    student.name = req.body.name;
    student.branch = req.body.branch;
    student.semester = req.body.semester;
    res.json({
        message: "Student updated successfully",
        student: student
    });
});

// delete - delete student by id
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }
    const deletedStudent = students.splice(index, 1);
    res.json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});