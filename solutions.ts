/// Problem 1
const filterEvenNumbers = (nums: number[]): number[] => {
    return nums.filter(num => num % 2 === 0);
};

/// Problem 2
const reverseString = (str: string): string => {
    return str.split('').reverse().join('');
};

/// Problem 3
type StringOrNumber = string | number;

const checkType = (value: StringOrNumber): string => {
    return typeof value === "string" ? "String" : "Number";
};

/// Problem 4
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

/// Problem 5 
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

interface BookWithReadStatus extends Book {
    isRead: boolean;
}

const toggleReadStatus = (book: Book): BookWithReadStatus => {
    return { ...book, isRead: true };
};

/// Problem 6
class Person {
    constructor(public name: string, public age: number) {}
}

class Student extends Person {
    constructor(name: string, age: number, public grade: string) {
        super(name, age);
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}

/// Problem 7 
function getIntersection(arr1: number[], arr2: number[]): number[] {
    const set1 = new Set(arr1);
    const set2 = new Set(arr2);
    return [...set2].filter(num => set1.has(num));
}