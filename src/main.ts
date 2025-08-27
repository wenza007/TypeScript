import { Course } from "./Course"
import { Student } from "./Student"

// สร้างนักศึกษา 3 คน คนละ 4 วิชา
const students: Student[] = [
  new Student(1, "Alice", [
    new Course("Math", 3.5),
    new Course("Science", 4.0),
    new Course("English", 3.0),
    new Course("History", 3.2),
  ]),
  new Student(2, "Bob", [
    new Course("Math", 2.8),
    new Course("Science", 3.5),
    new Course("English", 3.0),
    new Course("History", 2.9),
  ]),
  new Student(3, "Charlie", [
    new Course("Math", 3.8),
    new Course("Science", 3.9),
    new Course("English", 3.6),
    new Course("History", 3.7),
  ]),
]

// ฟังก์ชันแสดงข้อมูลนักศึกษา
function showStudents(students: Student[]): void {
  students.forEach(s => {
    console.log(`\n👤 Student ID: ${s.studentID}, Name: ${s.name}`)
    s.courses.forEach(c => {
      console.log(`   📘 ${c.subject}: ${c.grade}`)
    })
    console.log(`   📊 GPA: ${s.getAverage().toFixed(2)}`)
  })
}

console.log("=== ข้อมูลนักศึกษาก่อนเพิ่มวิชา ===")
showStudents(students)

// เพิ่มรายวิชาใหม่ให้แต่ละคน
students[0].addCourse(new Course("Programming", 4.0))
students[1].addCourse(new Course("Programming", 3.2))
students[2].addCourse(new Course("Programming", 3.9))

console.log("\n=== ข้อมูลนักศึกษาหลังเพิ่มวิชา ===")
showStudents(students)
