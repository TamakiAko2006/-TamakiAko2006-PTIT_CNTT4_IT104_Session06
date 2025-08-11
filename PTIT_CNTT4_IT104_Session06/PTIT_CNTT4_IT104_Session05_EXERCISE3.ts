// Khai báo của 2 phương thức
// 	Abstract Method: Chỉ khai báo tên và kiểu tham số/trả về, không có phần thân (body).
// 	Method thường: Có cả phần khai báo và phần thân (code thực thi).

//Mục đích
// abstract method: Để buộc các lớp con phải triển khai phương thức này.
// method thường: Để thực hiện một hành động cụ thể mà không cần bắt buộc các lớp con phải triển khai lại.

abstract class Shape {
    protected name: string;

    constructor(name: string) {
        this.name = name;
    }

    // Method thường - đã có phần thân
    getName(): string {
        return this.name;
    }

    // Abstract method - chỉ khai báo, không có thân
    abstract getArea(): number;
}

// Class con bắt buộc override getArea()
class Rectangle extends Shape {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        super("Rectangle");
        this.width = width;
        this.height = height;
    }

    getArea(): number {
        return this.width * this.height;
    }
}

class Circle extends Shape {
    private radius: number;

    constructor(radius: number) {
        super("Circle");
        this.radius = radius;
    }

    getArea(): number {
        return Math.PI * this.radius ** 2;
    }
}

const shapes: Shape[] = [
    new Rectangle(5, 10),
    new Circle(7)
];

shapes.forEach(shape => {
    console.log(`${shape.getName()} area: ${shape.getArea()}`);
});
