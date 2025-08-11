abstract class Job {
    protected type: string;

    constructor(type: string) {
        this.type = type;
    }

    printType(): void {
        console.log(`Job Type: ${this.type}`);
    }

    abstract calculateSalary(): void;
}

class PartTimeJob extends Job {
    private hoursWorked: number;

    constructor(type: string, hoursWorked: number) {
        super(type);
        this.hoursWorked = hoursWorked;
    }

    calculateSalary(): void {
        const salary = this.hoursWorked * 30000;
        console.log(`Part-time Job Salary: ${salary.toLocaleString()} VND`);
    }
}

class FullTimeJob extends Job {
    private monthlySalary: number;

    constructor(type: string, monthlySalary: number = 10000000) {
        super(type);
        this.monthlySalary = monthlySalary;
    }

    calculateSalary(): void {
        console.log(`Full-time Job Salary: ${this.monthlySalary.toLocaleString()} VND`);
    }
}

const partTime = new PartTimeJob("Part-time", 50);
const fullTime = new FullTimeJob("Full-time");

partTime.printType();
partTime.calculateSalary();

fullTime.printType();
fullTime.calculateSalary();
