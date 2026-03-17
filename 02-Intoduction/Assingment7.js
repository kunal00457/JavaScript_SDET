// Create a base class Person with properties name and age and a method displayInfo(). Create a subclass Student that extends 
// Person and adds a property rollNo. Use super to call the base class constructor.Add a static method greet() in Person that 
// prints a welcome message.Add another subclass Teacher that extends Person and adds subject property. Use
// super.displayInfo() to show base info.Create 3 students and 2 teachers, and call their methods. Call the static method 
// from the class without creating an object.

class Person{
    name;
    Age;
    constructor(name,Age){
        this.name=name;
        this.Age=Age;
    }
    static greet(){
        console.log("Welcome!")
    }
    displayInfo(){
        console.log(`Name:${this.name}, age:${this.Age}`)
    }
}
class Student extends Person{
    rollno;
    constructor(name,Age,rollno){
        super(name,Age)
        this.rollno=rollno;
    }
    displayStudent(){
        super.displayInfo();
        console.log(`Rollno: ${this.rollno}`);
    }
}
class Teacher extends Person{
    subject;
    constructor(name,Age,subject){
        super(name,Age)
        this.subject=subject
    }
    displayTeacher(){
        super.displayInfo();
        console.log(`Subject: ${this.subject}`)
    }
}
Person.greet()
let s1 = new Student("Kunal", 20, 101);
let s2 = new Student("Rahul", 21, 102);
let t1 = new Teacher("Mr. Sharma", 40, "Math");
let t2 = new Teacher("Mrs. Gupta", 38, "Science");
s1.displayStudent();
t1.displayTeacher();
s2.displayStudent();
t2.displayTeacher();