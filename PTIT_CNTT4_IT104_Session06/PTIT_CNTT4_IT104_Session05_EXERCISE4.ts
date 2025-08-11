interface Geometry {
    calculateArea(): number;        
    calculatePerimeter(): number; 
}

class Circle implements Geometry {
    private radius: number;

    constructor(radius: number) {
        this.radius = radius;
    }

    calculateArea(): number {
        return Math.PI * this.radius ** 2;
    }

    calculatePerimeter(): number {
        return 2 * Math.PI * this.radius;
    }
}

class Rectangle implements Geometry {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    calculateArea(): number {
        return this.width * this.height;
    }

    calculatePerimeter(): number {
        return 2 * (this.width + this.height);
    }
}

const shapes: Geometry[] = [
    new Circle(5),        
    new Rectangle(4, 6)   
];

shapes.forEach(shape => {
    console.log("Area:", shape.calculateArea());
    console.log("Perimeter:", shape.calculatePerimeter());
});
