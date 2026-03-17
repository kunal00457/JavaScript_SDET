const prompt=require("prompt-sync")();

// Check even and odd
// let num=Number(prompt("Enter any number: "))
// let check=(num)=>num%2===0? console.log("Even"): console.log("odd")
// check(num)

// return the square of number
// let num=Number(prompt("Enter any nunber: "))
// let square=(num)=>num*num
// console.log(square(num))

// Lexical Scope
// axccepts two number and return tthe large value
// let num=Number(prompt("Enter any number:"))
// let num1=Number(prompt("Enter any number:"))
// let largest=(num,num1)=>num>=num1? console.log(num): console.log(num1)
// largest(num,num1)

// function that takes a string and reverse it
// let str=("abcdef")
// let rev=(str)=>{
//     let sp=str.split("")
//     sp=sp.reverse()
//     sp=sp.join("")
//     return sp;
// }
// console.log(rev(str))

// Factorial
// let num=Number(prompt("Enter any number: "))
// let fa=(num)=>{
//     let fact=1;
//     for(let i=1;i<=num;i++){
//         fact= fact*i;
//     }
//     return fact;
// }
// console.log(fa(num))

// functio to check the number is prime
// let num=Number(prompt("Enter any number: "))
// let pr=(num)=>{
//     for(let i=2;i<=Math.floor(num/2);i++){
//         if(num%i===0){
//             return false;
//         }
//     }
//    return true;
// }
// pr(num)? console.log("prime"): console.log("not prime")

// function that add two number into function expression
// let num=Number(prompt("Enter any number: "))
// let num1=Number(prompt("Enter any number: "))
// let add=(num,num1)=>console.log(num+num1)
// add(num,num1)

// Functoin to compute the cube of a number
// let num=Number(prompt("Enter any number: "))
// let cube=(num)=>console.log(num*num*num)
// cube(num)

// arrow function that return the an object represent the student details
// let student=()=>({
//     name:"John",
//     id:12,
//     age:22,
// })
// console.log(student())

// Differnce between regular and arrow function
// console.log(regular())
// function regular(){
//     console.log("This a regular function")
// }
// console.log(arrow)
// let arrow=()=>{
//     console.log("This is an arrow function")
// }

// closur based counter that remeber how many times it called.
let num=Number(prompt("Enter any number: "))
function or(){
    let x=10
    function ar(){
        console.log(x)
    }
}
console.log(or)

// Lexical scope =>Lexical scope means that a variable’s scope is determined by where 
// it is written in the code (at compile time), not where the function is called.
// 👉 In simple words:
// Inner functions can access variables of outer functions, but outer functions cannot access inner variables.