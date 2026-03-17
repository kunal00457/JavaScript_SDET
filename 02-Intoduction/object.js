// Object:It is a colllection of kry-value pairs used to store structured data
        // It represent:
        //     page colletors
        //     test Data
        //     Api responses
        //     consiguration setttion

// const { copyFile } = require("node:fs");

// JSON:(Javascript object notation) is a text format use for exchange.
        // json:                       vs           js object:
            // keys must be in quoets                   optional quotes
            // sting format                             Native JS structure
            // no finction                              can contain function

// DEstructuring:Extract values from array or objects into variables easily
            
// 1.object storing test user credentials
// const credentials={
//     userid:6576,
//     age:20,
//     name:"john",
// }
// console.log("User id: ", credentials.userid)
// console.log("Name of the user: ",credentials.name)

// credentials.logintime = 250
// console.log(credentials)
// console.log("User login time: ",credentials.logintime)

// 2.constuct object
// const testuser = new Object();
// testuser.name="employer";
// testuser.role="Tester";
// testuser.id=1241;
// console.log("Test user credentials: ",testuser)
// console.log("User name: ",testuser.name)

// 3.object.create
// obj2={company: "adsvn"}
// ob3=Object.create(obj2)
// console.log(ob3.company)

// 4.convert JSON--object to json 
// const jsonstr=JSON.stringify(testuser)
// console.log("Json from obnject: ",jsonstr)

// 5.convert json to jsonObject
// const parseob=JSON.parse(jsonstr)
// console.log("Jsonobject from json: ",parseob)

const objparse='{"name":"kunal","age":20,"id":78324,"token":"500"}'
const paobj=JSON.parse(objparse)
console.log(paobj.token)
console.log(typeof(paobj))

// 8.Extract values from the array
// const media=["facebook","Instagram"]
// const [m1,m2]= media
// console.log("Media Platform: ",m2)

// 9.Extract values from object
// const user={name:"Kunal",age:22}
// const{name,age}=user
// console.log(`Name:${name}`,`Age:${age}`)

// 10.Default value
// const tester={Name:"Kunal",Id:22}
// const{Id:Age}=tester
// console.log(Age)

// 11.Spread operator
// console.log("----------Spread operator-------")
// function sum(a,b){
//     sum=a+b;
//     return sum;
// }
// console.log(sum(1,2))

// 12.Copy array
// Object.Freeze():value will not change
// Object.seal():update the value but nether delter nor add can happen
// Object.hasOwn():does the key have value or not.Output:true/False
// Reference vs Copy
// Shallow copy
// Deep copy
// differnce betwwen shallow copy vs deep copy
// stucturedClone is method for copy