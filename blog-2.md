# The Four Pillars of OOP in TypeScript: Managing Complexity in Large-Scale Projects

## Introduction

As a TypeScript project grows, the question shifts from "does this work?" to "can we maintain and extend this?" Object-Oriented Programming (OOP) provides four foundational principles to answer that: **Encapsulation**, **Abstraction**, **Inheritance**, and **Polymorphism**.

TypeScript supports all four with `class`, `interface`, `abstract`, and access modifiers like `private`, `protected`, and `public`. Let's walk through each one with simple, easy-to-follow examples.

---

## Pillar 1: Encapsulation - Protecting Your Data

**Encapsulation** means keeping your internal data safe inside a class and only allowing access through controlled methods. It prevents other parts of the code from directly changing values in unexpected ways.

### Without Encapsulation

```typescript
const user = {
  name: "Alice",
  age: 25,
};

user.age = -10; // No validation — anything goes!
```

### With Encapsulation

```typescript
class User {
  private age: number;
  public name: string;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  public getAge(): number {
    return this.age;
  }

  public setAge(newAge: number): void {
    if (newAge < 0) {
      console.log("Age cannot be negative!");
      return;
    }
    this.age = newAge;
  }
}

const user = new User("Alice", 25);
user.setAge(-10); // "Age cannot be negative!"
user.setAge(30);  // Works fine
console.log(user.getAge()); // 30

// user.age = -10; TypeScript Error: 'age' is private
```

Now `age` can only be changed through `setAge()`, which validates the value first. No other part of the code can break it.

---

## Pillar 2: Abstraction — Hiding the Complexity

**Abstraction** means showing only what is necessary and hiding the internal details. The user of a class should only need to know *what it does*, not *how it does it*.

In TypeScript, we use `abstract` classes or `interface` to define a contract.

```typescript
abstract class Shape {
  // Every shape must have an area, but each calculates it differently
  abstract getArea(): number;

  // Shared method available to all shapes
  public describe(): void {
    console.log(`This shape has an area of ${this.getArea()}`);
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(private width: number, private height: number) {
    super();
  }

  getArea(): number {
    return this.width * this.height;
  }
}

const circle = new Circle(5);
circle.describe(); // "This shape has an area of 78.53"

const rect = new Rectangle(4, 6);
rect.describe(); // "This shape has an area of 24"
```

The caller just calls `.describe()`. They don't need to worry about the math behind it. That complexity is hidden away.

---

## Pillar 3: Inheritance — Reusing Behavior

**Inheritance** lets a child class reuse properties and methods from a parent class. This avoids repeating the same code across multiple classes.

```typescript
class Animal {
  constructor(public name: string) {}

  public eat(): void {
    console.log(`${this.name} is eating.`);
  }
}

class Dog extends Animal {
  public bark(): void {
    console.log(`${this.name} says: Woof!`);
  }
}

class Cat extends Animal {
  public meow(): void {
    console.log(`${this.name} says: Meow!`);
  }
}

const dog = new Dog("Bruno");
dog.eat();  // Inherited from Animal → "Bruno is eating."
dog.bark(); // Own method → "Bruno says: Woof!"

const cat = new Cat("Luna");
cat.eat();  // Inherited from Animal → "Luna is eating."
cat.meow(); // Own method → "Luna says: Meow!"
```

Both `Dog` and `Cat` get the `eat()` method for free from `Animal`. No need to write it twice. If you later update `eat()`, both classes benefit automatically.

---

## Pillar 4: Polymorphism — One Interface, Many Behaviors

**Polymorphism** means different classes can be used through the same parent type, and each will behave in its own way when the same method is called.

```typescript
class Animal {
  constructor(public name: string) {}

  public makeSound(): void {
    console.log(`${this.name} makes a sound.`);
  }
}

class Dog extends Animal {
  public makeSound(): void {
    console.log(`${this.name} says: Woof!`);
  }
}

class Cat extends Animal {
  public makeSound(): void {
    console.log(`${this.name} says: Meow!`);
  }
}

class Cow extends Animal {
  public makeSound(): void {
    console.log(`${this.name} says: Moo!`);
  }
}

// One loop handles all animal types
const animals: Animal[] = [
  new Dog("Bruno"),
  new Cat("Luna"),
  new Cow("Bessie"),
];

for (const animal of animals) {
  animal.makeSound(); // Each class responds in its own way
}

// Output:
// Bruno says: Woof!
// Luna says: Meow!
// Bessie says: Moo!
```

The loop doesn't care what *type* of animal it is. It just calls `makeSound()` and each animal does the right thing. If you add a new animal like `Bird`, you only create a new class, the loop requires zero changes.

---

## All Four Pillars Together: A Simple Example

Here is a small, clean example showing all four pillars working together:

```typescript
// ABSTRACTION define a contract
abstract class Employee {
  constructor(
    protected name: string,
    private salary: number  // ENCAPSULATION salary is private
  ) {}

  // Controlled access to salary
  public getSalary(): number {
    return this.salary;
  }

  // ABSTRACTION subclasses must define their own role
  abstract getRole(): string;

  // INHERITANCE shared method all employees get
  public introduce(): void {
    console.log(`Hi, I'm ${this.name}. I work as a ${this.getRole()}.`);
  }
}

// INHERITANCE Manager extends Employee
class Manager extends Employee {
  getRole(): string {
    return "Manager";
  }
}

// INHERITANCE Developer extends Employee
class Developer extends Employee {
  getRole(): string {
    return "Developer";
  }
}

// POLYMORPHISM treat all as Employee
const team: Employee[] = [
  new Manager("Alice", 80000),
  new Developer("Bob", 70000),
  new Developer("Carol", 72000),
];

for (const member of team) {
  member.introduce(); // Each responds with their own role
}

// Output:
// Hi, I'm Alice. I work as a Manager.
// Hi, I'm Bob. I work as a Developer.
// Hi, I'm Carol. I work as a Developer.
```

---

## Conclusion

The four pillars of OOP give you a solid foundation for writing TypeScript that stays clean and manageable as your project grows:

- **Encapsulation** keeps your data safe and changes controlled.
- **Abstraction** hides complexity and exposes only what is needed.
- **Inheritance** eliminates repetition by sharing behavior across related classes.
- **Polymorphism** lets one piece of code work with many different types seamlessly.

Start applying these principles even in small projects, and you will build the habits that make large-scale TypeScript development feel natural and organized.