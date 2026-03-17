// Define the Student class
class Student {
  constructor(name, age, grade) {
    this.name = name;
    this.age = age;
    this.grade = grade;
  }
}

// Create the students array
const students = [
  new Student("Ashraf", 20, 90),
  new Student("Ali", 22, 99),
  new Student("Sara", 32, 80),
  new Student("Lina", 11, 77),
  new Student("Omer", 33, 88)
];

// 1️⃣ Find a student named "Ali"
const ali = students.find(student => student.name === "Ali");
console.log("Found student:", ali);

// 2️⃣ Filter students with grade > 70
const topStudents = students.filter(student => student.grade > 70);
console.log("Students with grade > 70:", topStudents);

// 3️⃣ Sort students by grade from highest to lowest
students.sort((a, b) => b.grade - a.grade);
console.log("Students sorted by grade:", students);

// 4️⃣ Calculate total and average grade
const totalGrade = students.reduce((total, student) => total + student.grade, 0);
const averageGrade = totalGrade / students.length;
console.log("Total grade:", totalGrade);
console.log("Average grade:", averageGrade);

// 5️⃣ Higher Order Function
function processStudents(callback) {
  students.forEach(callback);
}

// Example callback function to print student names
function printStudentName(student) {
  console.log(student.name);
}

// Use the higher order function
processStudents(printStudentName);