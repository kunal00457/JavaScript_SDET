const prompt=require("prompt-sync")();

// Filter
// const num=[1,2,3,4,5,6,7]
// const even=num.filter(num=> num%2===0)
// console.log(even)

// map
// const doubled= num.map(num=>num*2)
// console.log(doubled)

// const divide=num.map(num=>num/2)
// console.log(divide)

// Reduce
// const red=num.reduce((acce,n)=> acce+n,1)
// console.log("reduce sum:",red)

// some
// console.log("some>4:", num.some(num=>num>4))
// console.log("sum<4:",num.some(num=>num>10))

// every
// console.log("every>0:", num.every(num=>num>0))

// flat
// const nested=[1,[2,3],[4,[5]]];
// console.log("flat:",nested.flat())

// sort and unsorted
// const unsorted=[10,5,8]
// const arr=unsorted.sort()
// console.log(arr)
// unsorted.sort((a,b)=>a-b)
// console.log("sorted:",unsorted)

//         // descending
//         unsorted.sort((a,b)=>b-a)
//         console.log("sorted:",unsorted)

// Destucturing
// const ar=[10,20,30]
// const [a,b,c]=ar
// console.log([a,b,c])

// default value
// const [x=1,y=2,z=3]=[100]
// console.log([x,y,z])

// skipping
// const re=[10,20,30]
// const [first,,third]=re
// console.log([first,,third])

// swap
// let p=5,q=10;
// [p,q]=[q,p];
// console.log("swap:", p,q)

// spread operator
// const num=[1,2,3,4,5,6,7]
// const copy=[...num]
// console.log(copy)

    // push
    // copy.push(8)
    // console.log(copy)
    // console.log(num)

    // merge
    // const ab=[1,2,3]
    // const bc=[4,5,6]
    // const ed=[...ab,...bc]
    // console.log(ed)

    // update
    // const update=[...num,95];
    // console.log("Updated:",update)
    // console.log("Originals:",num)

    // function arguments
    // let nums = [5, 10, 15];
    // function sum(a, b, c) {
    //     return a + b + c;
    // }
    // console.log(sum(...nums)); // 30

// Rest roperator
// Array creation 
console.log(Array.of(1,2,3,4,5))
console.log(Array.from("QA"))
console.log(new Array(3))
console.log(new Array(3).fill(0))
console.log(new Array(3).fill(null).map((_,i)=>i+1))

// Sequnece genration

// reverse
let arr=[1,2,2,3,3,3,4,4,4,4,5,5]
console.log("Revrese:",arr.reverse())

// remove duplicate
const we=[1,2,2,3,4,4,5]
let rd=[...new Set(we)]
console.log(rd)

// max value

// Frequency count
const dup=[1,2,2,2,3,3]
const freq={}
dup.forEach(v=>{
    freq[v]=(freq[v]||0)+1
})
console.log("frequency:",freq)

// caching length
const num=[1,2,3,4,5,6,7]
for(let i=0;i<num.length;i++){
    console.log(num[i])
}

//find vs filter