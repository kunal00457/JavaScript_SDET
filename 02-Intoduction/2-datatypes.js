let age=18;
let Pname="John";
let isCool=true;
console.log(typeof(age));
console.log(typeof(Pname));
console.log(typeof(isCool));
var e;
console.log(typeof(e));

// let a;
// console.log((a));
// console.log(typeof(a));

// let a= null;        
// console.log(typeof(a)); 

// reference variables : Array,Object,Function

// let a=[10,20,30];   
// console.log(typeof(a));

// let student={
//     name:"John",
//     age:18,
// };
// console.log(typeof(student));

// function test(){
//    let b=20;   
// }
// console.log(typeof(test));

// Types of coercion:
        // Implicit
        // Explicit

// Implicit corecion:
console.log("10"+20);
console.log(10+20); 
console.log("10"-5);
console.log("John"-5);
console.log(5=="5");
console.log(5==="5");

// Explicit coercion:
let sf=10;
se=sf.toString();
console.log(typeof(se));

let sn="20";
ns=parseInt(sn);
console.log(typeof(ns));

let sd="34.5";
sb=parseFloat();
console.log(typeof(sb));   

let sw="True";
sa=Boolean(sw);
console.log(typeof(sa));

// Object:
let student={
    name:"John",
    age:18,
};
console.log(student);

// Array:
let a=["john","null","true",10];
console.log(typeof(a));

let g=("john"+6+"true"+10);
console.log(g);

function test(){
    let g=("john"+6+"true"+10);
    console.log(g);
}
test();

//Not defined
// console.log(f); 

const user={
    name:"Alice",
    age:25,
};
console.log(user);
user.age=26;
console.log(user);
const updateUser=()=>{
    user.age=27;  
}
console.log(updateUser);

