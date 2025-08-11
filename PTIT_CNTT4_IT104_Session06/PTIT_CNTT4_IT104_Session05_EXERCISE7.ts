export {}

class Student {
    private id: number
    private name: string

    constructor(id: number, name: string) {
        this.id = id
        this.name = name
    }

    getId(): number {
        return this.id
    }

    getName(): string {
        return this.name
    }

    setName(newName: string): void {
        this.name = newName
    }

    toString(): string {
        return `ID: ${this.id}, Name: ${this.name}`
    }
}

const allStudents: Student[] = []

class Classroom {
    students: Student[] = []

    showStudents(): void {
        if (this.students.length === 0) {
            console.log("Lớp chưa có học sinh nào.")
            return
        }
        this.students.forEach(s => console.log(s.toString()))
    }

    addStudent(student: Student): void {
        this.students.push(student)
    }

    filterStudent(id: number): Student[] {
        return this.students.filter(s => s.getId() === id)
    }

    addStudentInClass(studentId: number): void {
        const index = allStudents.findIndex(s => s.getId() === studentId)
        if (index !== -1) {
            const [student] = allStudents.splice(index, 1)
            if (student) {
                this.students.push(student)
            }
        } else {
            console.log(`Không tìm thấy học sinh có ID ${studentId}`)
        }
    }

    removeStudent(studentId: number): void {
        const index = this.students.findIndex(s => s.getId() === studentId)
        if (index !== -1) {
            const [student] = this.students.splice(index, 1)
            if (student) {
                allStudents.push(student)
            }
        } else {
            console.log(`Không tìm thấy học sinh có ID ${studentId} trong lớp`)
        }
    }

    editStudent(studentId: number, newName: string): void {
        const student = this.students.find(s => s.getId() === studentId)
        if (student) {
            student.setName(newName)
        } else {
            console.log(`Không tìm thấy học sinh có ID ${studentId} trong lớp`)
        }
    }
}

allStudents.push(new Student(1, "An"))
allStudents.push(new Student(2, "Bình"))
allStudents.push(new Student(3, "Chi"))
allStudents.push(new Student(4, "Dũng"))
allStudents.push(new Student(5, "Hà"))
allStudents.push(new Student(6, "Khánh"))

const classA = new Classroom()
const classB = new Classroom()

classA.addStudentInClass(1)
classA.addStudentInClass(2)
classA.addStudentInClass(3)

classB.addStudentInClass(4)
classB.addStudentInClass(5)
classB.addStudentInClass(6)

console.log("== Lớp A ban đầu ==")
classA.showStudents()

// Xóa học sinh khỏi lớp A
classA.removeStudent(2)
console.log("== Lớp A sau khi xóa học sinh ID 2 ==")
classA.showStudents()

// Chỉnh sửa tên học sinh ID 3
classA.editStudent(3, "Chi Nguyễn")
console.log("== Lớp A sau khi đổi tên học sinh ID 3 ==")
classA.showStudents()

console.log("== allStudents sau khi xóa từ lớp A ==")
console.log(allStudents)
