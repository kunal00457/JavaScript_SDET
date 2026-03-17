// 1. Simple Interest using default parameter
// function simpleInterest(p, r = 5, t) {
//   return (p * r * t) / 100;
// }
// console.log(simpleInterest(1000, undefined, 2));

// 2. Function with unlimited arguments (sum)
// function sum(...nums) {
//   return nums.reduce((a,b)=>a+b,0);
// }
// console.log(sum(1,2,3,4));

// 3. Pass array using spread operator
// let arr = [1,2,3];
// function print(a,b,c){
//   console.log(a,b,c);
// }
// print(...arr);

// 4. Student name and marks using rest parameter
// function student(name, ...marks){
//   console.log(name, marks);
// }
// student("John", 80,90,85);

// 5. Function accepting another function
// function execute(fn){
//   fn();
// }
// execute(()=>console.log("Hello"));

// 6. Callback based calculator
// function operate(a,b,op){
//   return op(a,b);
// }
// console.log(operate(5,3,(x,y)=>x+y));

// 7. Global vs Local Scope
// let x=10;
// function test(){
//   let x=20;
//   console.log(x);
// }
// test();
// console.log(x);

// 8. Block scope using let
// {
//   let a=5;
//   console.log(a);
// }
// // console.log(a);

// 9. Closure counter
// function counter(){
//   let count=0;
//   return function(){
//     count++;
//     return count;
//   }
// }
// let c=counter();
// console.log(c());

// 10. Private variable using closure
// function password(){
//   let pwd="123";
//   return function(input){
//     return input===pwd;
//   }
// }
// let check=password();
// console.log(check("123"));

// 11. GCD of two numbers
// function gcd(a,b){
//   while(b!=0){
//     [a,b]=[b,a%b];
//   }
//   return a;
// }
// console.log(gcd(12,18));

// 12. Fibonacci series
// function fib(n){
//   let a=0,b=1;
//   for(let i=1;i<=n;i++){
//     console.log(a);
//     [a,b]=[b,a+b];
//   }
// }
// fib(5);

// 13. Count vowels
// function countVowels(str){
//   return str.match(/[aeiou]/gi)?.length || 0;
// }
// console.log(countVowels("hello"));

// 14. Anagram check
// function isAnagram(a,b){
//   return a.split('').sort().join('')===b.split('').sort().join('');
// }
// console.log(isAnagram("listen","silent"));

// 15. Recursive power
// function power(x,y){
//   if(y==0) return 1;
//   return x*power(x,y-1);
// }
// console.log(power(2,3));

// 16. Login validation
// function login(u,p){
//   return u==="admin" && p==="123";
// }
// console.log(login("admin","123"));

// 17. Function factory (discount)
// function discount(rate){
//   return price => price - price*rate;
// }
// let d=discount(0.1);
// console.log(d(100));

// 18. setTimeout example
// setTimeout(()=>{
//   console.log("Delayed");
// },2000);

// 19. IIFE
// (function(){
//   console.log("Initialized");
// })();

// 20. Memoized function
// function memo(){
//   let cache={};
//   return function(n){
//     if(cache[n]) return cache[n];
//     return cache[n]=n*n;
//   }
// }
// let m=memo();
// console.log(m(5));

// 21. Function hoisting
// hoist();
// function hoist(){
//   console.log("Hoisted");
// }

// 22. Arrow function arguments issue
// function normal(){
//   console.log(arguments);
// }
// normal(1,2);

// 23. Closure issue with loop
// for(let i=0;i<3;i++){
//   setTimeout(()=>console.log(i),1000);
// }
