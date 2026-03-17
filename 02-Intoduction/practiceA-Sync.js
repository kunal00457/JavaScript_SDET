// Sync-vs-Async 
// console.log("Start");
// function heytask(){
//     for(let i=0;i<100000;i++){
//     }console.log("Heavy task completed");
// }
// heytask();
// console.log("End");

// SetTimeout
// console.log("Start");
// function heavytask(){
//     setTimeout(()=>{
//         console.log("Heavy task done");
//     },0);
// }
// heavytask();
// console.log("End");

// CallBack
// function login(user, callback){
//     setTimeout(()=>{
//         console.log("User logged in");
//         callback();
//     },2000);
// }
// console.log("Start");
// login("John",function(){
//     console.log("Get user profile");
// });
// console.log("End");

// Callback Hell
// setTimeout(() => {
//     console.log("Login");
//     setTimeout(() => {
//         console.log("Get user profile");
//         setTimeout(() => {
//             console.log("Get user settings");
//         }, 1000);
//     }, 5000);
// }, 10000);

// Promises
// function getUser(){
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             resolve("User Data");
//         }, 1000);
//     });
// }
// console.log("Before");

// console.log(getUser())
// console.log("After");

// With .then and .catch
// function getUser(){
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             resolve("User Data");
//         }, 1000);
//     });
// }
// console.log("Before");
// console.log(getUser().then((data) => {
//     console.log(data);
// }).catch((error) => {
//     console.log(error);
// }));
// console.log("After");

// Two Promises
// let promise1 = new Promise((resolve,reject) => {
//     setTimeout(() => {
//         resolve("Promise 1 resolved");
//     }, 5000);
// });
// let promise2 = new Promise((resolve,reject) => {
//     setTimeout(() => {
//         resolve("Promise 2 resolved");
//     }, 2000);
// });
// console.log("Before");
// promise1.then((data) => {console.log(data)}).catch((error) => {console.log(error)});
// promise2.then((data) => {console.log(data)}).catch((error) => {console.log(error)});
// console.log("After");

// rejecting a promise
// let promise3 = new Promise((resolve,reject) => {
//     setTimeout(() => {
//         reject("Promise 3 rejected");
//     }, 5000);
// });
// let promise4 = new Promise((resolve,reject) => {
//     setTimeout(() => {
//         resolve("Promise 4 resolved");
//     }, 10000);
// });
// promise3.then((data) => {console.log(data)}).catch((error) => {console.log(error)}).finally(()=>{console.log("Process3 completed")})
// promise4.then((data) => {console.log(data)}).catch((err) => {console.log(err)}).finally(()=>{console.log("Process4 completed")});

// Async-Function
// async function test(){
//     return "Hello World";
// }
// let result = test();
// console.log(result);

// async function hl(){
            // exception uses await fetchdata() when using then and catch
//     return "Hello World";
// }
// hl().then((data) => {console.log(data)});

// Async/Await
// function getUser(){
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             resolve("User Data");
//         }, 5000);
//     });
// }
// async function main() {
//     console.log("Before");
//     let data = await getUser();
//     console.log(data);
//     console.log("After");
// }
// main();

// Microtask and Macrotask
// console.log("Start");
// setTimeout(() => {
//     console.log("Macrotask");
// }, 0);
// Promise.resolve().then(() => console.log("Microtask"));
// console.log("End");

// exapmle 1:
function getData(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            if(false){
                resolve("Data received");  
            }else{
                reject(new Error("Failed to fetch data"));
            }
        }, 2000);
    });
}
async function main(){
    try{
        let data = await getData();
        console.log(data);
    }catch(error){
        console.log("Error: ",error.message);
    }
}
main();