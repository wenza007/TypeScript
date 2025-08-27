// 1. ประกาศ Interface Employee
interface Employee {
  id: number
  name: string
  position: string
  salary: number
}

// 2. สร้างอาเรย์ employees
const employees: Employee[] = [
  { id: 1, name: "Alice", position: "Developer", salary: 40000 },
  { id: 2, name: "Bob", position: "Designer", salary: 35000 },
  { id: 3, name: "Charlie", position: "Manager", salary: 50000 }
]

// 3. เขียนฟังก์ชัน findEmployeeByName
function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase())
}

// 4. แสดงผลข้อมูลพนักงานทั้งหมด
console.log("📋 ข้อมูลพนักงานทั้งหมด:")
employees.forEach(emp => {
  console.log(
    `ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`
  )
})

// 5. แสดงผลการค้นหาพนักงาน
const searchName = "Bob"
const foundEmployee = findEmployeeByName(searchName)

console.log(`\n🔍 ค้นหาพนักงานชื่อ "${searchName}":`)
if (foundEmployee) {
  console.log(
    `ID: ${foundEmployee.id}, Name: ${foundEmployee.name}, Position: ${foundEmployee.position}, Salary: ${foundEmployee.salary}`
  )
} else {
  console.log("ไม่พบพนักงาน")
}
