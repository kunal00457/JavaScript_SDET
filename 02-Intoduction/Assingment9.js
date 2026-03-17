// 1. Promise resolving after 2 seconds",
function helloPromise(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("Hello World");
        },2000);
    });
}
async function run(){
    const msg = await helloPromise();
    console.log(msg);
}
run();

// 2. Fetch data from public API
async function fetchPosts(){
    try{
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        console.log(data);
    }catch(err){
        console.log("Error:",err);
    }
}
fetchPosts();

// 3. Random resolve or reject Promise
function randomPromise(){
    return new Promise((resolve,reject)=>{
        if(Math.random()>0.5){
            resolve("Success");
        }else{
            reject("Failed");
        }
    });
}
async function test(){
    try{
        const result = await randomPromise();
        console.log(result);
    }catch(err){
        console.log(err);
    }
}
test();

// 4. Delayed addition
function delayedAdd(a,b){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(a+b);
        },3000);
    });
}
async function calculate(){
    const sum = await delayedAdd(5,10);
    console.log("Sum:",sum);
}
calculate();

// 5. Sequential API calls
async function sequentialCalls(){
    const r1 = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const d1 = await r1.json();
    console.log(d1);
    const r2 = await fetch("https://jsonplaceholder.typicode.com/posts/2");
    const d2 = await r2.json();
    console.log(d2);
}
sequentialCalls();

// 6. Parallel API calls using Promise.all
async function parallelCalls(){
    const [r1,r2] = await Promise.all([
        fetch("https://jsonplaceholder.typicode.com/posts/1"),
        fetch("https://jsonplaceholder.typicode.com/posts/2")
    ]);
    const d1 = await r1.json();
    const d2 = await r2.json();
    console.log(d1,d2);
}
parallelCalls();

// 7. Multiple URLs with individual error handling
async function fetchMultiple(urls){
    for(const url of urls){
        try{
            const res = await fetch(url);
            const data = await res.json();
            console.log(data);
        }catch(e){
            console.log("Error fetching:",url);
        }
    }
}
fetchMultiple([
    "https://jsonplaceholder.typicode.com/posts/1",
    "https://jsonplaceholder.typicode.com/posts/2"
]);

// 8. Countdown timer
function wait(ms){
    return new Promise(resolve=>setTimeout(resolve,ms));
}
async function countdown(n){
    while(n>0){
        console.log(n);
        await wait(1000);
        n--;
    }
    console.log("Time's up");
}
countdown(5);

// 9. User login simulation
function login(username,password){
    return new Promise((resolve,reject)=>{
        if(username==="admin" && password==="1234"){
            resolve("Login successful");
        }else{
            reject("Invalid credentials");
        }
    });
}
async function checkLogin(){
    try{
        const msg = await login("admin","1234");
        console.log(msg);
    }catch(e){
        console.log(e);
    }
}
checkLogin();

// 10. Chain async functions
async function getUser(){
    return {id:1,name:"John"};
}
async function getPosts(userId){
    return {id:101,userId:userId};
}
async function getComments(postId){
    return ["Nice","Great"];
}
async function run(){
    const user = await getUser();
    const post = await getPosts(user.id);
    const comments = await getComments(post.id);
    console.log(user,post,comments);
}
run();

// 11. Retry mechanism
async function retry(fn,retries=3){
    try{
        return await fn();
    }catch(err){
        if(retries>0){
            return retry(fn,retries-1);
        }
        throw err;
    }
};

// 12. Promise.race example
async function raceExample(){
    const p1 = new Promise(res=>setTimeout(()=>res("Resolved"),1000));
    const p2 = new Promise((_,rej)=>setTimeout(()=>rej("Rejected"),500));
    try{
        const result = await Promise.race([p1,p2]);
        console.log(result);
    }catch(e){
        console.log(e);
    }
}
raceExample();

// 13. Simulated async file reading
function readFile(name){
  return new Promise(resolve=>{
    setTimeout(()=>{
      resolve("Content of "+name);
    },1000);
  });
}
async function readFiles(){
  const files=["file1.txt","file2.txt","file3.txt"];

  for(const file of files){
    const content = await readFile(file);
    console.log(content);
  }
}
readFiles();

