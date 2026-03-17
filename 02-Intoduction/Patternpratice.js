const prompt=require("prompt-sync")();

// Square pattern
// let num=Number(prompt("Enter any number"))
// for(i=1;i<=num;i++){
//     for(j=1;j<=num;j++){
//         process.stdout.write(" * ");
//     }
//     console.log()
// }

// Right triangle angle
// let num=Number(prompt("Enter any number"))
// for(let i=1;i<=num;i++){
//     for(let j=1;j<=i;j++){
//         process.stdout.write(" * ");
//     }
//     console.log()
// }

// Inverted Right angle
// let num=Number(prompt("Enter any number"))
// for(let i=1;i<=num;i++){
//     for(let j=num;j>=i;j--){
//         process.stdout.write("*");
//     }
//     process.stdout.write("\n");
// }

// number triangle
// let num=Number(prompt("Enter any number"))
// for(let i=1;i<=num;i++){
//     for(let j=1;j<=i;j++){
//         process.stdout.write(j+" ");
//     }
//     console.log()
// }

// Repeated number triangle
// let num=Number(prompt("Enter any number"))
// for(let i=1;i<=num;i++){
//     for(let j=1;j<=i;j++){
//         process.stdout.write(i+" ");
//     }
//     console.log()
// }

// flyods triangle
// let num=Number(prompt("Enter any number"))
// let a=1
// for(let i=1;i<=num;i++){
//     for(let j=1;j<=i;j++){
//         process.stdout.write(a+" ");
//         a+=1
//     }
//     console.log()
// }

// 7)10101
// let num=Number(prompt("Enter any number"))
// for(let i=1;i<=num;i++){
//     for(let j=1;j<=num;j++){
//         if(j%2 !=0){
//             process.stdout.write(" 1 ");
//         }else{
//             process.stdout.write(" 0 ")
//         }
//     }
//     console.log("")
// }

// Inverted numbeer triangle
// let num=Number(prompt("Enter any number"))
// for(let i=num;i>=1;i--){
//     for(let j=1;j<=i;j++){
//         process.stdout.write(j+" ");
//     }
//     process.stdout.write("\n");
// }

// Pyramid triangle.
// let num=Number(prompt("Enter any number"))
// for(let i=1;i<=num;i++){
//     for(let j=(num-i);j>=1;j--){
//         process.stdout.write(" ");
//     }
//     for(let k=1;k<=i;k++){
//         process.stdout.write(" *");
//     }
//     process.stdout.write("\n");    
// }

// inverted Pyramid triangle.
// let num=Number(prompt("Enter any number"))
// for(let i=1;i<=num;i++){
//     for(let j=0;j<=i;j++){
//         process.stdout.write(" ");
//     }
//     for(let k=num;k>=i;k--){
//         process.stdout.write("* ");
//     }
//     process.stdout.write("\n");    
// }

// Diamond Pyramid
// let num=Number(prompt("Enter any number"))
// for(let i=1;i<=num;i++){
//     for(let j=(num-i);j>=1;j--){
//         process.stdout.write(" ");
//     }
//     for(let k=1;k<=i;k++){
//         process.stdout.write(" *");
//     }
//     process.stdout.write("\n");
// }
// for(let a=1;a<=num;a++){
//     for(let e=0;e<a;e++){
//         process.stdout.write(" ");
//     }
//     for(let g=num-a;g>=1;g--){
//         process.stdout.write(" *");
//     }
//     process.stdout.write("\n");    
// }

// Hollow Square
// let num=Number(prompt("Enter any number"))
// for(let i=1;i<=num;i++){
//     for(let j=1;j<=num;j++){
//         if(i==1 || j==1 || j==num || i==num){
//             process.stdout.write(" *");
//         }else{
//             process.stdout.write("  ");
//         }
//     }
//     console.log()
// }

// Hollow diamond
// let num=Number(prompt("Enter any number"))
// for(let i=1;i<=num;i++){
//     for(let j=(num-i);j>=1;j--){
//         process.stdout.write(" ");
//     }
//     for(let k=1;k<=i;k++){
//         if(k==1||k==i){
//             process.stdout.write(" *");
//         }else{
//             process.stdout.write("  ");
//         }
//     }
//     process.stdout.write("\n");
// }
// for(let a=num-1;a>=1;a--){
//     for(let e=num-a;e>=1;e--){
//         process.stdout.write(" ");
//     }
//     for(let g=1;g<=a;g++){
//          if(g==1||g==a){
//             process.stdout.write(" *");
//         }else{
//             process.stdout.write("  ");
//         }
//     }
//     process.stdout.write("\n");    
// }

// Hollow Triangle
// let num = Number(prompt("Enter number of rows"));
// for(let i = 1; i <= num; i++){
//     for(let j = num - i; j > 0; j--){
//         process.stdout.write(" ");
//     }
//     if (i === num){
//         for(let a = 1; a <= num; a++){
//             process.stdout.write("* ");
//         }
//     }
//     else {
//         for(let k = 1; k <= i; k++){
//             if(k === 1 || k === i){
//                 process.stdout.write("* ");
//             } else {
//                 process.stdout.write("  ");
//             }
//         }
//     }
//     process.stdout.write("\n");
// }

// Binary Triangle
let num=Number(prompt("Enter any number"))
for(let i=1;i<=num;i++){
    for(let j=1;j<=i;j++){
        if((i+j)%2 ===0 ){
            process.stdout.write(" 1 ");
        }else{
            process.stdout.write(" 0 ")
        }
    }
    console.log("")
}