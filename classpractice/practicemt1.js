// // Question 1: Student Notification System (Node.js)
// // Aim: Create a custom EventEmitter that performs the following operations:
// // 1. Create an event named studentRegistered.
// // 2. When the event is triggered, display the student's name and roll number.
// // 3. Create another event named studentLogout.
// // 4. Display an appropriate message when the student logs out.

// const EventEmitter = require('events'); 

// // Create an EventEmitter object
// const student = new EventEmitter();

// // Create studentRegistered event
// student.on('studentRegistered', (name, rollNo) => {
//     console.log("Student Registered Successfully!");
//     console.log("Student Name:", name);
//     console.log("Roll Number:", rollNo);
// });

// // Create studentLogout event
// student.on('studentLogout', () => {
//     console.log("Student has logged out successfully!");
// });

// // Trigger the events
// student.emit('studentRegistered', 'Ayush Panwar', 101);

// student.emit('studentLogout');


// // Question 2: Event Loop Demonstration (Node.js)
// // Aim: Write a Node.js program using:
// // 1. console.log()
// // 2. setTimeout()
// // 3. setImmediate()
// // 4. process.nextTick()

// console.log("1. Start");

// setTimeout(() => {
//     console.log("2. SetTimeout");
// }, 0);

// setImmediate(() => {
//     console.log("3. SetImmediate");
// });

// process.nextTick(() => {
//     console.log("4. NextTick");
// });

// console.log("5. End");

// Question 3: Student Record Management System (Node.js)
// Aim: Create a file named students.txt and perform the following operations:
// 1. Create a file and insert student details.
// 2. Read and display the file contents.
// 3. Append a new student's details without deleting existing records.
// 4. Update the file contents with new information.
// 5. Delete the file.

const fs = require('fs');

// 1. Create a file and insert student details
fs.writeFileSync('students.txt', 'Name: Ayush Panwar, Roll No: 101\n');

console.log("Student record created successfully!");

// 2. Read and display file contents
let data = fs.readFileSync('students.txt', 'utf8');
console.log("File Contents:");
console.log(data);

// 3. Append a new student's details
fs.appendFileSync('students.txt', 'Name: Rahul, Roll No: 102\n');

console.log("New student record added!");

// 4. Update file contents with new information
fs.writeFileSync('students.txt', 'Name: Ayush Panwar, Roll No: 101, Course: CSE AIML\n');

console.log("File updated successfully!");

// Display updated contents
data = fs.readFileSync('students.txt', 'utf8');
console.log("Updated File Contents:");
console.log(data);

// 5. Delete the file
fs.unlinkSync('students.txt');

console.log("File deleted successfully!");
