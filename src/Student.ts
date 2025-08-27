import { Course } from "./Course"

export class Student {
  studentID: number
  name: string
  courses: Course[]

  constructor(studentID: number, name: string, courses: Course[] = []) {
    this.studentID = studentID
    this.name = name
    this.courses = courses
  }

  // เพิ่มรายวิชา
  addCourse(course: Course): void {
    this.courses.push(course)
  }

  // คำนวณเกรดเฉลี่ย
  getAverage(): number {
    if (this.courses.length === 0) return 0
    const total = this.courses.reduce((sum, c) => sum + c.grade, 0)
    return total / this.courses.length
  }
}
