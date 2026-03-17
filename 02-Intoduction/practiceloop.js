const prompt=require("prompt-sync")();
// For of
// let arr=[10,20,30]
// for (let x of arr){
//     console.log(x)
// }

// For in is for keys
// const student={
//     name:"John",
//     age:35
// }
// for (let x of Object.entries(student)){
//     console.log(x)
// }

// print even number between 1 and 50
// for (let i=2;i<=50;i+=2){
//     console.log(i)
// }

// sum of natural numbers
// let n=Number(prompt("Enter any number: "))
// sum = 0;
// for(let i=1;i<=n;i++){
//     sum+=i;
// }
// console.log(sum)

// // Factorial Calculator
// fact=1 
// let n=Number(prompt("Enter any number: "))
// for(let i=1;i<=n;i++){
//     fact*=i
// }
// console.log(fact)

// Fibonacci Series (first n numbers)
// let n = Number(prompt("Enter number of terms"));
// let a = 0, b = 1;
// console.log(a);
// console.log(b);
// for (let i = 3; i <= n; i++) {
//   let c = a + b;
//   console.log(c);
//   a = b;
//   b = c;
// }

// revrse number
// let num = 1234;
// let reverse = 0;
// while (num > 0) {
//   let r = num % 10;          
//   reverse = reverse * 10 + r;
//   num = Math.floor(num / 10);    
// }
// console.log(reverse);

// Multiplication Table
// let num = Number(prompt("Enter a number"));

// for (let i = 1; i <= 10; i++) {
//   console.log(num + " x " + i + " = " + (num * i));
// }

// Check prime number
// let n=Number(prompt("Enter any number"))
// let prime = true;
//   for(let i=2;i<Math.floor(n/2);i++){
//     if(n%i===0){
//       prime=false;
//       break;
//     }
//   }

// if(prime){
//   console.log(`${n} is a Prime number`)
// }else{
//   console.log(`${n} is not a Prime number`)
// }

// print 1 to 20 and stop when 13
// for(let i=1;i<=20;i++){
//   if(i==13){
//     break;
//   }else{
//     console.log(i)
//   }
// }

// skip multiple number of 3 from 1 to 15
// for(let i=1;i<=15;i++){
//   if(i%3==0){
//     continue;
//   }else{
//     console.log(i)
//   }
// }

// print sum of only even number from 1 to n
// let n=Number(prompt("Enter any number: "))
// sum=0;
// for(i=2;i<=n;i+=2){
//   sum+=i;
// }
// console.log(sum)

// Check the armstrong number
// let count=(num)=>{
//   let r=0;
//   let n=num;
//   while(n>0){
//     n=Math.floor(n/10)
//     r++;
//   }
//   return r;
// }
// let armstrong=(num,countdigit)=>{
//   let org=num
//   let s=0;
//   let r;
//   while(num>0){
//      r = num % 10;   
//     s=s+(r**countdigit)       
//     num = Math.floor(num / 10);
//   }
//   if(org===s){
//     return true;
//   }else{
//     return false;
//   }
// }
// let num=Number(prompt("Enter any number: "))
// let countdigit=count(num)
// console.log("count",countdigit)
// let ans=armstrong(num,countdigit)
// console.log(ans)

// print all odd number from 50 to 1 in reverse
// for(let i=50;i>=1;i--){
//   if(i%2!==0){
//     console.log(i)
//   }
// }

// count digits in number- input it and check howm many it contains
// let num=Number(prompt("Enter any number: "))
// let count=(num)=>{
//   let r=0;
//   let n=num;
//   while(n>0){
//     n=Math.floor(n/10)
//     r++;
//   }
//   return r;
// }
// let countdigit=count(num)
// console.log(countdigit)

// GCD of two number and input it and find its Greatest Common Fcator
// let num1=Number(prompt("Enter any number: "))
// let num2=Number(prompt("Enter any number: "))
// let num3=Math.max(num1,num2)
// let sd=0;
// for(i=1;i<=Math.floor(num3/2);i++){
//   if(num1%i===0 && num2%i===0){
//     sd=i;
//   }else{
//     continue;
//   }
// }
// console.log(sd)

// Fatorial of a number
// let num=Number(prompt("Enter any number: "))
// for(i=1;i<=Math.floor(num/2);i++){
//     if(num%1==0){
//       console.log(i)
//     }else{
//       continue;
//     }
// }

// LCM
// let num1=Number(prompt("Enter any number: "))
// let num2=Number(prompt("Enter any number: "))
// let num3=Math.max(num1,num2)
// while(true){
//   if(num3 % num1===0 && num3 % num2===0){
//     console.log(num3);
//     break;
//   }
//   num3++;
// }


// Swap two number
// let a = 12
// let b = 10

// a = a+b
// b=a-b
// a=a-b

// console.log(a)
// console.log(b)

