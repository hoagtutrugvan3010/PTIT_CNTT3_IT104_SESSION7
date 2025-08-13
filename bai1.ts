class Employee {
    public name: string;
    protected company: string;
    private phone: number;
    constructor(name: string, company: string, phone: number) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo(): void {
        console.log `Name: ${this.name}, Company: ${this.company}, Phone: ${this.phone}`;
    }
}
class Manager extends Employee {
    private teamSize: number;
    constructor(name: string, company: string, phone: number, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo(): void {
        super.printInfo();
        console.log(`Team Size: ${this.teamSize}`);
    }
}
let manager = new Manager("djt piaa", "riot", 1234567890, 10);
manager.printInfo(); // Output: Name: Alice, Company: TechCorp, Phone: