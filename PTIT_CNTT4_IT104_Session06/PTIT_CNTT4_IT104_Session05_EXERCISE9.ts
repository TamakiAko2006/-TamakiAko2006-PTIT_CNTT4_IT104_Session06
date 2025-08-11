export {}

class Book {
    constructor(
        public id: number,
        public title: string,
        public author: string,
        public stock: number,
        public status: string
    ) {}
}


class LendedBook {
    constructor(
        public memberId: number,
        public bookId: number,
        public dueDate: Date
    ) {}
}


class Member {
    constructor(
        public id: number,
        public name: string,
        public contact: string,
        public lendedBooks: LendedBook[] = [],
        public status: string = "active"
    ) {}
}


class Library {
    books: Book[] = []
    members: Member[] = []

    addBook(book: Book): void {
        this.books.push(book)
    }

    showBooks(): void {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách.")
            return
        }
        console.log("Danh sách sách trong thư viện:")
        this.books.forEach(book => {
            console.log(`ID: ${book.id}, Title: ${book.title}, Author: ${book.author}, Stock: ${book.stock}, Status: ${book.status}`)
        })
    }

    registerMember(id: number, name: string, contact: string): void {
        const newMember = new Member(id, name, contact)
        this.members.push(newMember)
        console.log(`Đã đăng ký thành viên: ${name}`)
    }

    blockMember(memberId: number): void {
        const member = this.members.find(m => m.id === memberId)
        if (member) {
            member.status = "blocked"
            console.log(`Đã khóa tài khoản của thành viên ID: ${memberId}`)
        } else {
            console.log(`Không tìm thấy thành viên ID: ${memberId}`)
        }
    }

    showMembers(): void {
        if (this.members.length === 0) {
            console.log("Thư viện chưa có thành viên.")
            return
        }
        console.log("Danh sách thành viên:")
        this.members.forEach(m => {
            console.log(`ID: ${m.id}, Name: ${m.name}, Contact: ${m.contact}, Status: ${m.status}`)
        })
    }
}


const myLibrary = new Library()

myLibrary.addBook(new Book(1, "Lập Trình JavaScript", "Nguyễn Văn A", 3, "available"))
myLibrary.addBook(new Book(2, "Học TypeScript", "Trần Thị B", 5, "available"))

myLibrary.showBooks()

myLibrary.registerMember(101, "An", "an@example.com")
myLibrary.registerMember(102, "Bình", "binh@example.com")
myLibrary.registerMember(103, "Chi", "chi@example.com")

myLibrary.showMembers()

myLibrary.blockMember(102)

myLibrary.showMembers()
