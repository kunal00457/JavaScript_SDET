const prompt=require("prompt-sync")();
// let n = Number(prompt("Enter a number"));

// let square = n * n;
// let cube = n * n * n;

// console.log("Square:", square);
// console.log("Cube:", cube);
 let value = prompt("Enter a value");
   if (value === undefined) {
     console.log("Undefined");
   } else if (value === null) {
     console.log("Null");
   } else if (isNaN(value)) {
     console.log("NaN");
   } else {
   console.log("Valid value");
   }
