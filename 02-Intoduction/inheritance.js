// Single inheritance
// class student{
//   display(){
//     console.log("I am a student")
//   }
// }
// class teacher extends student{
//     show(){
//         console.log("I am a teacher")
//     }
// }
// console.log(new teacher().display())
// console.log(new teacher().show())

// muuliple level inheritance
// class num{
//     a=20;
//     b=12;
//     add(){
//         console.log(this.a+this.b)
//     }
// }
// class subtract extends num{
//     sub(){
//         console.log(this.a-this.b)
//     }
// }
// class divison extends num{
//     div(){
//         console.log(this.a/this.b)
//     }
// }
// console.log(new subtract().add())   
// console.log(new divison().div()) 
// console.log(new subtract().sub()) 

// hierarchical inheritance
// class mat{
//    add(a,b){
//     this.a=a;
//     this.b=b;
//     let c=this.a+this.b;
//     console.log(c)
//    }
// }
// class multi extends mat{
//     mul(a,b){
//         this.a=a;
//         this.b=b;
//         let d=this.a*this.b;
//         console.log(d)
//     }
// }
// class mod extends mat{
//     mod(a,b){
//         this.a=a;
//         this.b=b;
//         let e=this.a%this.b;
//         console.log(e)
//     }
// }
// let obj1=new multi();
// obj1.mul(20,30);
// obj1.add(30,20);
// let obj2=new mod();
// obj2.mod(9,3);
// obj2.add(20,20);

// Super keyword
// Calling the parent classs constructor
// class Parent {
//     constructor(name) { 
//         this.name = name;
//     }
// }
// class Child extends Parent{
//     constructor(name, age){
//         super(name); 
//         this.age = age;
//     }
// }
// const child1 = new Child("Alice", 10);
// console.log(child1.name); 
// console.log(child1.age);

// Calling the parent class method
class Parent {
    greet() {
        console.log("Hello from Parent!");
    }
}
class Child extends Parent {
    greet() {
        super.greet(); 
        console.log("Hello from Child!");
    }
}  
const child2 = new Child();
child2.greet();

class Animal{
    speak(){
        console.log("Animal speaks")
    }
}
class Dog extends Animal{
    speak(){
        console.log("Dog Barks")
        super.speak()
    }
}
const dog1=new Dog();
dog1.speak()

// Super can be usedd has a object literal
const person={
    student(){
        return "John";
    }
}
const result={
    student(){
       return super.student()+" has passed with A grade";
    }
}
Object.setPrototypeOf(result,person);
console.log(result.student())