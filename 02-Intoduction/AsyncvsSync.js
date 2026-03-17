// 1.sync vs Async 
        // Sync : It is a blocking code. It will execute one by one. It will wait for the previous code to execute before executing the next code.
        // Async : It is a non-blocking code. It will execute the code without waiting for the previous code to execute. 
        // It will not wait for the previous code to execute before executing the next code.
// 2.Call Stack 
    // Call Stack is a data structure that stores the information about the active subroutines of a computer program. 
    // It is used to keep track of the function calls in a program. It is a LIFO (Last In First Out) data structure. 
    // When a function is called, it is added to the top of the call stack. When a function returns, it is removed 
    // from the top of the call stack. If there is an error in the function, it will be thrown and the call stack 
    // will be unwound until it finds a catch block that can handle the error.
// 3.Event loop 
    // Event loop is a mechanism that allows JavaScript to perform non-blocking I/O operations. 
    // It is responsible for executing the code, collecting and processing events, and executing the queued sub-tasks. 
    // It is a single-threaded environment that uses an event-driven architecture. The event loop continuously checks 
    // the call stack and the task queue. If the call stack is empty, it will take the first task from the task queue 
    // and push it to the call stack for execution. This allows JavaScript to perform asynchronous operations without blocking the main thread.
// 4.Callback patern
    // Older ways or used in previous versions of JavaScript to handle asynchronous operations. 
    // A callback is a function that is passed as an argument to another function and is executed after the completion of that function. 
    // It is a way to handle asynchronous operations in JavaScript. The callback function is called after the completion of the asynchronous 
    // operation, allowing the program to continue executing other code while waiting for the asynchronous operation to complete. 
    // This pattern is commonly used in JavaScript for handling events, making API calls, and performing other asynchronous tasks.When callbacks are nested many times, code becomes difficult to read.
    // CallBack Hell
    // login(user, function(){
    //     getProfile(function(){
    //         getPosts(function(){
    //             getComments(function(){
    //                 console.log("Done");
    //             });
    //         });
    //     });
    // });
// 5.Promises
    // Promises are a modern way to handle asynchronous operations in JavaScript. 
    // A promise is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
    // let promise = new Promise(function(resolve, reject){
    // let success = true;
    // if(success){
    //     resolve("Operation Successful");
    // }else{
    //     reject("Operation Failed");
    //     }
    // });
    // promise
    // .then(function(result){
    //     console.log(result);
    // })
    // .catch(function(error){
    //     console.log(error);
    // });
// 6.Async/Await
    // Async/Await is a modern way to handle asynchronous operations in JavaScript. 
    // It is built on top of promises and provides a more elegant syntax for handling asynchronous operations.
    // function fetchData(){
    //     return new Promise((resolve)=>{
    //         setTimeout(()=>{
    //             resolve("Data received");
    //         },2000);
    //     });
    // }
    // async function getData(){
    //     let data = await fetchData();
    //     console.log(data);
    // }
    // getData();
// 7.Microtask and Macrotask
    // Microtask and Macrotask are two types of tasks in JavaScript. 
    // Microtasks are tasks that are executed after the current task is completed and before the next task is executed.
    // console.log("Start");
    // setTimeout(()=>{
    //     console.log("Macrotask");
    // },0);
    // Promise.resolve().then(()=>{
    //     console.log("Microtask");
    // });
    // console.log("End");
// 8.How Async Affects Test Exwcution
    // When we are testing asynchronous code, we need to make sure that the test is waiting for the 
    // asynchronous code to complete before making assertions. 
    // This can be done using async/await or by returning a promise from the test function. 
    // If we do not handle asynchronous code properly in our tests, it can lead to false positives or false negatives, 
    // as the test may complete before the asynchronous code has finished executing. 
    // It is important to ensure that our tests are properly handling asynchronous code to ensure accurate and reliable test results.