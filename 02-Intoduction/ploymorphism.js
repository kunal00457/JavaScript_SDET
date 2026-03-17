// method overriding 
class Bank{
    rateOfInterest(){
       throw new Error("MUst Implement")
    }
}
class SBI extends Bank{
     Basic=4000;
    rateOfInterest(){

        let inter=(this.Basic)*10/100
        let basic=this.Basic - inter;
        return basic
    }
}
let sbi=new SBI();
console.log(sbi.rateOfInterest())

// method overloading using array
class overload{
    sum(...arg){
        if(arg.length==3){
            return arg[0]+arg[1]+arg[2];
        }
        else if(arg.length==4){
            return arg[0]+arg[1]+arg[2]+arg[3];
        }
        else{
            return 0;
        }
    }
}
let obj=new overload();
console.log(obj.sum(1,2,3));
console.log(obj.sum(5,6,7,8));


class InsufficientBalanceError extends Error{
    constructor(message){
        super(message);
    }
}
class InvalidAmountError extends Error{
    constructor(message){
        super(message);
    }
}
function withdraw(amount,balance){
    if(amount<=0){
        throw new InvalidAmountError("Please enter valid amount");
    }
    if(balance-amount<500){
        throw new InsufficientBalanceError("Please maintain sufficient amount in account");
    }
    return balance-amount;
}
try{
    let balance=1000;
    let amount=600;
    let result=withdraw(amount,balance);
    console.log("Withdrawal successful. Remaining balance: ",result);
}catch(error){
    if(error instanceof InsufficientBalanceError){
        console.log("Insufficient Balance Error: ",error.message);
    }else if(error instanceof InvalidAmountError){
        console.log("Invalid Amount Error: ",error.message);
    }else{
        console.log("Unknown Error: ",error.message);
    }
}

// 7.Create a vehicle bas class with subclass Cras, abd bikes ,and implement polymorphism with the