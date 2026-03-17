// use cases:
class employee{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
}
employee.prototype.sal=50000
emp1obj=new employee("David",30);
console.log(emp1obj.name,emp1obj.age,emp1obj.sal);
emp2obj=new employee("John",25);
console.log(emp2obj.name,emp2obj.age,emp2obj.sal);

// Example
class employee{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
}
employee.prototype.sal=50000
employee.prototype.display=function(){
    console.log(`Name: ${this.name}, Age: ${this.age}, Salary: ${this.sal}`);
}
emp1obj=new employee("David",30);
emp1obj.display();
emp2obj=new employee("John",25);
emp2obj.display();
emp3obj=new employee("Kunal",22);
emp3obj.display();