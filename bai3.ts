abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract makeNoise(): void; 

    printName(): void {
        console.log(`Animal name: ${this.name}`);
    }
}

class Cat extends Animal {
    constructor(name: string) {
        super(name);
    }

    makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    constructor(name: string) {
        super(name);
    }

    makeNoise(): void {
        console.log("gâu gâu");
    }
}
const cat = new Cat("Mèo Mun");
const dog = new Dog("Cún Vàng");

cat.printName();
cat.makeNoise();

dog.printName();
dog.makeNoise();
