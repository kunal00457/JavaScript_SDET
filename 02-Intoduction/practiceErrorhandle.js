// 1.Create a division calculator that handles arithmeticexception for divided by zero and invalid input.
// function divide(a,b){
//     try{
//         if(b===0){
//             throw new Error("Division by zero is not allowed.");
//         }
//         if(isNaN(a) || isNaN(b)){
//             throw new Error("Invalid input. Please enter valid numbers.");
//         }
//         return a / b;
//     } catch (error) {
//         console.error(error.message);
//         return null;
//     }
// }
// let a = 10;
// let b = 0;
// let result = divide(a,b);


// 2. Access Array Safely 
function accessArray(arr, index){
    try{
        if(index < 0 || index >= arr.length){
            throw new Error("Array index out of bounds");
        }
        console.log(arr[index]);
    }catch(error){
        console.log(error.message);
    }
}
let arr=[10,20,30];
accessArray(arr,1);
accessArray(arr,5);

// 3. Convert String to Number :
function convertToNumber(str){
    try{
        let num = Number(str);
        if(isNaN(num)){
            throw new Error("Invalid number format");
        }
        console.log(num);
    }catch(error){
        console.log(error.message);
    }
}
convertToNumber("123");
convertToNumber("abc");

// 4. Custom InvalidAgeException:
class InvalidAgeError extends Error{
    constructor(message){
        super(message);
    }
}

class Person{
    constructor(name,age){
        if(age < 18){
            throw new InvalidAgeError("Age must be 18 or above");
        }
        this.name=name;
        this.age=age;
    }
}
try{
    let p1=new Person("Kunal",20);
    let p2=new Person("Rahul",15);
}catch(error){
    console.log(error.message);
}

// 5. Student Marks and Grade System: 
class InvalidMarksError extends Error{
    constructor(message){
        super(message);
    }
}
function calculateGrade(marks){
    try{
        if(marks<0 || marks>100){
            throw new InvalidMarksError("Marks must be between 0 and 100");
        }

        if(marks>=90) console.log("Grade A");
        else if(marks>=75) console.log("Grade B");
        else if(marks>=50) console.log("Grade C");
        else console.log("Grade D");

    }catch(error){
        console.log(error.message);
    }
}
calculateGrade(85);
calculateGrade(120);

// 6. Bank Withdrawal System: 
class InsufficientBalanceError extends Error{
    constructor(message){
        super(message);
    }
}
class BankAccount{
    constructor(balance){
        this.balance=balance;
    }

    withdraw(amount){
        if(amount>this.balance){
            throw new InsufficientBalanceError("Insufficient Balance");
        }
        this.balance -= amount;
        console.log("Remaining Balance:",this.balance);
    }
}
try{
    let acc=new BankAccount(5000);
    acc.withdraw(2000);
    acc.withdraw(4000);
}catch(error){
    console.log(error.message);
}

// 7. Course Enrollment System: 
class CourseFullError extends Error{
    constructor(message){
        super(message);
    }
}
class Course{
    constructor(limit){
        this.limit=limit;
        this.students=[];
    }
    enroll(name){
        if(this.students.includes(name)){
            throw new Error("Student already enrolled");
        }
        if(this.students.length >= this.limit){
            throw new CourseFullError("Course is full");
        }
        this.students.push(name);
        console.log(name,"enrolled successfully");
    }
}
try{
    let course=new Course(2);
    course.enroll("Kunal");
    course.enroll("Rahul");
    course.enroll("Aman");
}catch(error){
    console.log(error.message);
}

