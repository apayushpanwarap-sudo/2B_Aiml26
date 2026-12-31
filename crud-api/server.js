const express = require('express');
 const app = express();

//  middle`ware
app.use(express.json());

// temprary student data
let students = [
    { id: 1, name: 'amit', course: "CSE"},
    { id: 2, name: 'rahul', course: "AIML" },
    { id: 3, name: 'priya', course: "it" }
];

// get -fectch all students
app.get('/students', (req, res) => {
    res.send(students);
});

// start server
app.listen(3000, () => {
    console.log('server is running on port 3000');
});

// post - create new student
app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };
    students.push(newStudent);
    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});
//3.put - update student details
app.put('/students/:id', (req, res) => {
    const Id = parseInt(req.params.id);
    const student = students.find(s => s.id === Id);
    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }
    student.name = req.body.name;
    student.course = req.body.course;
    res.json({
        message: "Student updated successfully",
        student: student
    });
});
//4 delete -detete a student
app.delete('/students/:id', (req, res) => {
    const Id = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === Id);
    if (studentIndex === -1) {
        return res.status(404).json({ message: "Student not found" });
    }
    students.splice(studentIndex, 1);
    res.json({ message: "Student deleted successfully" });
});

