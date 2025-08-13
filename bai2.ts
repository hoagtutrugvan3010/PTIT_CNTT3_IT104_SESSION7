class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: number;
    constructor(name: string, speed: number, id: number) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(): void {
        this.speed -= 10;
        console.log(`${this.name}, ${this.id} slowed down to ${this.speed} km/h`);
    }
    speedUp(): void {
        this.speed += 10;
        console.log(`${this.name}, ${this.id} sped up to ${this.speed} km/h`);
    }
    showSpeed(): void {
        console.log(`${this.name}, ${this.id} is moving at ${this.speed} km/h`);
    }
}
class Bycicle extends Vehicle {
    private gear: number;
    constructor(name: string, speed: number, id: number, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }
    slowDown(): void {
        this.speed -= 10;
        console.log(`${this.name}, ${this.id} slowed down to ${this.speed} km/h`);
    }
    speedUp(): void {
        this.speed += 10;
        console.log(`${this.name}, ${this.id} sped up to ${this.speed} km/h`);
    }
    showSpeed(): void {
        console.log(`${this.name}, ${this.id} is moving at ${this.speed} km/h`);
    }
    showInfo(): void {
        super.showSpeed();
        console.log(`Gear: ${this.gear}`);
    }
}
let bicycle = new Bycicle("Mountain Bike", 20, 1, 5);
bicycle.showInfo(); // Output: Mountain Bike, 1 is moving at 20 km