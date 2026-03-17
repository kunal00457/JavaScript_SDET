// 1.Create a bankaccount class with deposit(), withdraw(), and displayBalance().Use multiple object for different account
// class bankaccount{
//     deposit(amount)
// {
//     if(amount<=0){
//         console.log("Please enter valid amount");
//         return;
//     }
//     this.amount=amount;
//     console.log(`Amount ${amount} deposited successfully.`);
//     }
//     withdraw(amount2)
//     {
//         if(amount2<=0){
//             console.log("Please enter valid amount");
//             return;
//         }
//         this.amount2=amount2;
//         console.log(`Amount ${amount2} withdrawn successfully.`);
//     }
//     displaybalance(amount3)
//     {
//         if(amount3<=0){
//             console.log("Please enter valid amount");
//             return;
//         }
//         this.amount3=amount3;
//         console.log(`Balance: ${this.amount3}`);
//     }
// }
// let obj1=new bankaccount();
// let amount=1000;
// obj1.deposit(amount);
// let obj2=new bankaccount();
// let amount2=500;
// obj2.withdraw(amount2);
// let obj3=new bankaccount();
// let amount3=amount-amount2;
// obj3.displaybalance(amount3);

// 2.Create a book class with title,author,and ISBN,and a library class to add/remove books and display the catalog
class book{
    constructor(title,author,ISBN){
        this.title=title;
        this.author=author;
        this.ISBN=ISBN;  
    }
}
class library{
    constructor(){
        this.catalog=[

        ];       
    }
}

// 3.Create a student class with name,roll number,and marks[] with methods calculateTotal(),calcultateAverage(),and displayGrade()
class student{
    studentdetails(name,rollnumber,marks){
        this.name=name;
        this.rollnumber=rollnumber;
        this.marks=marks;  
        console.log(`Student Name: ${this.name}`);
        console.log(`Roll Number: ${this.rollnumber}`);
    }
    calculateTotal(){
        return this.marks.reduce((total,mark)=>total+mark,0);
    }
    calculateAverage(){
        return this.calculateTotal()/this.marks.length;
    }
    displayGrade(){
        const average=this.calculateAverage();
        if(average>=90){
            return "A";
        }
        else if(average>=80){
            return "B";
        }
        else if(average>=70){
            return "C";
        }
        else if(average>=60){
            return "D";
        }
        else{
            return "F";
        }
    }
}
let student1=new student(); 
let name="kunal";
let rollnumber=101;
let marks=[85,90,78];
student1.studentdetails(name,rollnumber,marks);
console.log(`Total Marks: ${student1.calculateTotal()}`);
console.log(`Average Marks: ${student1.calculateAverage()}`);
console.log(`Grade: ${student1.displayGrade()}`);  

// 4.Create an employee with name,ID,basicSalary and calculate HRA,DA and net Salary
class employee{
    constructor(name,ID,basicSalary){
        this.name=name; 
        this.ID=ID;
        this.basicSalary=basicSalary;
    }
    calculateHRA(){
        return this.basicSalary*0.10;
    }
    calculateDA(){
        return this.basicSalary*0.12;
    }
    calculateNetSalary(){
        return this.basicSalary + this.calculateHRA() + this.calculateDA();
    }
}
let emp1=new employee("kunal",101,50000);
console.log(`Employee Name: ${emp1.name}`);
console.log(`Employee ID: ${emp1.ID}`);
console.log(`Basic Salary: ${emp1.basicSalary}`);
console.log(`HRA: ${emp1.calculateHRA()}`);
console.log(`DA: ${emp1.calculateDA()}`);
console.log(`Net Salary: ${emp1.calculateNetSalary()}`);

// 5.create a Car class with model and rentPerDay, and RentalClass to calculate total rent for given days
class car{
    constructor(model,rentPerDay){
        this.model=model;
        this.rentPerDay=rentPerDay;
    }
}
class rental{
    TotalRent(car,days){
        return car.rentPerDay*days;
    }
}
let car1=new car("Toyota",1000);
let rental1=new rental();
let days=5;
console.log(`Car Model: ${car1.model}`);
console.log(`Rent Per Day: ${car1.rentPerDay}`);
console.log(`Total rent for ${days} days: ${rental1.TotalRent(car1,days)}`);

// 6.Create a Shape base class and subclass circle, Rectangle, and Triangle, overriding calculateArea() in each subclass
class Shape{
    calculateArea(){
        console.log("Area of the object")
    }
}
class circle extends Shape{
    calculateArea(r){
        let ans=3.14*r*r;
        return ans;
    }
}
class triangle extends Shape{
    calculateArea(b,h){
        let ans2=0.5*b*h;
        return ans2;
    }
}
class rectangle extends Shape{
    calculateArea(l,w){
        let ans3=l*w;
        return ans3;
    }
}
let obj1=new circle()
let obj2=new triangle()
let obj3=new rectangle()
let ans1=obj1.calculateArea(3)
console.log(`Area of Circle: ${ans1} cm`)
let ans2=obj2.calculateArea(5,7)
console.log(`Area of Triangle: ${ans2} cm`)
let ans3=obj3.calculateArea(7,6)
console.log(`Area of Rectangle: ${ans3} cm`)


// 7.Create a Vehiclebase class with subclass Cars, and bikes, and implement polymorphism
class Vehicle{
    start(){
        console.log("Vehicle is starting");
    }
}
class Car extends Vehicle{
    start(){
        console.log("Car starts with key");
    }
}
class Bike extends Vehicle{
    start(){
        console.log("Bike starts with kick");
    }
}
let v1 = new Car();
let v2 = new Bike();
v1.start();
v2.start();

// 8.Create an Employee base class with subclasses PermanentEmployee and ContractEmployee.
class Employee{
    constructor(name,salary){
        this.name=name;
        this.salary=salary;
    }
}
class PermanentEmployee extends Employee{
    totalSalary(){
        return this.salary + 2000; 
    }
}
class ContractEmployee extends Employee{
    totalSalary(){
        return this.salary - 500;
    }
}
let emp2 = new ContractEmployee("Rahul",25000);
console.log(`Contract Employee: ${emp2.name}`);
console.log(`Total Salary: ${emp2.totalSalary()}`);

// 9.Create a Student class with private marks and a public setter that validates marks are 0–100.
class Student{
    marks;
    constructor(name){
        this.name = name;
    }
    setMarks(marks){
        if(marks >= 0 && marks <= 100){
            this.marks = marks;
        }else{
            console.log("Marks should be between 0 and 100");
        }
    }
    display(){
        console.log(`Student Name: ${this.name}`);
        console.log(`Marks: ${this.marks}`);
    }
}
let s1 = new Student("Kunal");
s1.setMarks(85);
s1.display();
s1.setMarks(120);

// 10.Create a BankAccount class with a private balance field and methods deposit() and withdraw() with validation.
class BankAccount{
    balance;
    constructor(balance){
        this.balance = balance;
    }
    deposit(amount){
        this.balance += amount;
    }
    withdraw(amount){
        if(amount > this.balance){
            console.log("Insufficient Balance");
        }else{
            this.balance -= amount;
        }
    }
    displayBalance(){
        console.log(`Current Balance: ${this.balance}`);
    }
}
let acc1 = new BankAccount(5000);
acc1.deposit(1000);
acc1.withdraw(2000);
acc1.displayBalance();





