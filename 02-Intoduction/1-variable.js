// var.let.const
let a=10; 
a=20;
console.log(a); 
const b=30;
console.log(b); 
var c=40;
console.log(c); 
function test(){
    if(true){
    let d=50;
    }
    console.log(d);
}

function test2(){
    if(true){
    var e=60;   
    }
    console.log(e);
}