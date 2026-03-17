export function sum(a,b) {
    console.log("sum of two number is:", a+b);
}

export function multiply(a,b){
    return a*b;
}

export default class Person {
  constructor(name) {
    this.name = name;
  }
}

// inheritance extends keyword uses
class student{
  display(){
    console.log("I am a student")
  }
}
class teacher extends student{
    show(){
        console.log("I am a teacher")
    }
}
console.log(teacher().display())
console.log(teacher().show())