const { getCallSites } = require("node:util");

const prompt=require("prompt-sync")();
// Q.Error Handling: It allow program to continue execution even when there is an error. It helps to handle the error gracefully and
//  provide a better user experience.
    // try
    // Catch block
    // finally
    // throwing custom error
// Q.When  use to try-catch?
    // use when:
            // Parsing JSON data
            // API calls
            // Database cells


// try{
//     a=10;
//     b=20;
//     console.log(a+b);
// }catch(error){
//     console.log("Error is ",error)
// }finally{
//     console.log("This block will always execute")
// }

// catch block
// try{
//     console.log(x);
// }catch(error){
//     console.log("Error is ",error)
//     console.log(error.message)
// }

// finnaly block
// try{
//     console.log("Inside try");
// }finally{
//     console.log("Inside finally block");
// }
// function checkBalance(balance){
//     if(balance<500){
//         throw new Error("Insufficient balance");
//     }
//     return "Balance is sufficient";
// }
// try{
//     let balance=400;
//     let result=checkBalance(balance);
//     console.log(result);
// }catch(error){
//     console.log("Error: ",error.message);
// }
// class InsufficientBalanceError extends Error{
//     constructor(message){
//         super(message);
//     }
// }
// class InvalidAmountError extends Error{
//     constructor(message){
//         super(message);
//     }
// }
// function withdraw(amount,balance){
//     if(amount<=0){
//         throw new InvalidAmountError("Please enter valid amount");
//     }
//     if(balance-amount<500){
//         throw new InsufficientBalanceError("Please maintain sufficient amount in account");
//     }
//     return balance-amount;
// }
// try{
//     let balance=1000;
//     let amount=600;
//     let result=withdraw(amount,balance);
//     console.log("Withdrawal successful. Remaining balance: ",result);
// }catch(error){
//     if(error instanceof InsufficientBalanceError){
//         console.log("Insufficient Balance Error: ",error.message);
//     }else if(error instanceof InvalidAmountError){
//         console.log("Invalid Amount Error: ",error.message);
//     }else{
//         console.log("Unknown Error: ",error.message);
//     }
// }

// basic-try-catch.js
console.log("Before try-catch");

try{
    console.log("Inside try block");
    console.log(x);
    console.log("This line will not execute");
}
catch(error){
    if (error instanceof ReferenceError){
        console.log("Reference Error occurred");
    }else if (error instanceof TypeError){
        console.log("Type Error occurred");
    }else{
        console.log("An unexpected error occurred");
    }
    console.log("An error occurred");
    console.log("Error details: ", error);
    console.log("Error Message: ",error.message);
}
finally{
    console.log("We have completed the error handling process");
} 

console.log("After try-catch");

// finally behaviur
function testFinally(){
    try{
        console.log("Inside Try Block")
        return "Returning from try";
    }
    catch(error){
        console.log("Inside Catch Block");
    }
    finally{
        return "Inside Finally Block(always executed";
    }
}
let result=testFinally();
console.log(result)

// Throwing custom error
function validateAge(age){
    if(age<18){
        throw new Error("Age must be at least 18");
    }
    return "Valid age";
}
try{
    let age=15;
    let result=validateAge(age);
    console.log(result);
}
catch(error){
    console.log("Custom error caught");
    console.log("Error: ",error.message);
}   

// Custom error class
class ValidationError extends Error{
    constructor(message){
        super(message);
    }
}
function validateEmail(email){
    if(!email.includes("@")){
        throw new ValidationError("Invalid email address");
    }
    return "Vallid Email";
}

try{
    let email="abcgmail.com"
    let result = validateEmail(email);
    console.log(result);
}
catch(error){
    if(error instanceof ValidationError){
        console.log("Validation Error: ",error.message);
    }else{
        console.log("Unkown Error Occured: ",error.message);
    }
}

// user name must be mached and password must be 123
class AuthenticationUsername extends Error{
    constructor(username){
        super(username);
        this.username=username;
    }   
}
class AuthenticationPassword extends Error{
    constructor(password){
        super(password);
        this.password=password;
    }
}
function authenticate(username,password){
    if(username!="David"){
        throw new AuthenticationUsername("Invalid username ")
    }
    if(password!=123){
        throw new AuthenticationPassword("Invalid password")
    }
    return "Authentication successful";
}
try{
    let username="David";
    let password=24;
    let result=authenticate(username,password);
    console.log(result);
}
catch(error){
    if(error instanceof AuthenticationPassword){
        console.log("Authentication Error: ",error.password);
    }
    else if(error instanceof AuthenticationUsername){
        console.log("Authentication Error: ",error.username);
    } else{
        console.log("Unknown Error Occurred: ",error.message);
    }
}

// Range Error
function checkRange(num){
    if(num<1 || num>100){
        throw new RangeError("Number must be between 1 and 100");
    }
    return "Number is in range";
} 
try{
    let num=150;
    let result=checkRange(num);
    console.log(result);
}  catch(error){
    if(error instanceof RangeError){
        console.log("Range Error: ",error.message);
    }else{
        console.log("Unknown Error Occurred: ",error.message);
    }
}

// Nested try-catch
try{
    try{
        let num=10;
        let result=num.toUpperCase();
    }catch(error){
        console.log("Inner Catch: ",error.message);
    }
}catch(error){
    console.log("Outer Catch: ",error.message);
}

// user withdraw amount and if the balance is less than 500 then throw custom error "Please maintain sufficient amount in account
//  and deposit if user is adding zero throe message "Please enter valid amount"
class InsufficientBalanceError extends Error{
    constructor(message){
        super(message);
    }
}
class InvalidAmountError extends Error{
    constructor(message){
        super(message);
    }
}
function withdraw(amount,balance){
    if(amount<=0){
        throw new InvalidAmountError("Please enter valid amount");
    }
    if(balance-amount<500){
        throw new InsufficientBalanceError("Please maintain sufficient amount in account");
    }
    return balance-amount;
}
try{
    let balance=1000;
    let amount=400;
    let result=withdraw(amount,balance);
    console.log("Withdrawal successful. Remaining balance: ",result);
}
catch(error){
    if(error instanceof InsufficientBalanceError){
        console.log("Insufficient Balance Error: ",error.message);
    }else if(error instanceof InvalidAmountError){
        console.log("Invalid Amount Error: ",error.message);
    }else{
        console.log("Unknown Error: ",error.message);
    }
}
// Breakpoint
// Debugging