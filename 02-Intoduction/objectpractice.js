// 1.student object and all property dynamically
// const student={
//     name:"Kunal",
//     age:22,
//     id:23313,
// }
// for(let key in student){
//     console.log(`${key}:${student[key]}`)
// }

const { json } = require("node:stream/consumers")

// // 2.add property and display update object
// student.board="CBSE"
// console.log(student)

// // 3.delete property and remove verify
// delete student.board;
// console.log(student)

// // 4.count the number of keys in object
// let count=Object.keys(student).length
// console.log(count)

// // 5.Check given key exist in object
// let exist=Object.hasOwn(student,"name")
// console.log(exist)

// // 6.Clone an object using spread operator
// let newstudent={...student}
// console.log(newstudent)

// 7.Clone an object using assign()
// let nest=Object.assign(student)
// console.log("copy object:",nest)
// nest.age=23
// console.log(nest)

// 8.Demopnstrate reference vs copy behaviour
// copy
// let copyst=(student)
//     console.log(copyst)
// // reference
//     let nest=Object.assign(student) 
//     console.log("copy object:",nest)
//     nest.age=23
//     console.log(nest)

// 9.Shallow copy and modified nested value
// const student={
//     name:"Kunal",
//     age:22,
//     id:23313,
//     subjectmarks:{
//         math:77,
//         geo:92,
//     }
// }
// let sl={...student}
// console.log(sl)
// sl.subjectmarks.math=95;
// console.log(student)

// 10.deep copy and prove original unchanged
// const student={
//     name:"Kunal",
//     age:22,
//     id:23313,
// }
// let dp=JSON.parse(JSON.stringify(student))
// student.age=21;
// console.log(dp)

// let dps=structuredClone(student)
// console.log("New copy:",dps)
// dps.id=3241;
// console.log(dps)
// console.log(student)

// 11.All keys using object.keys()
// const student={
//     name:"Kunal",
//     age:22,
//     id:23313,
// }
// console.log(Object.keys(student))

// 12.All using object.values()
// const student={
//     name:"Kunal",
//     age:22,
//     id:23313,
// }
// console.log(Object.values(student))

// 13.Key-pairs using object.entries()
// const student={
//     name:"Kunal",
//     age:22,
//     id:23313,
// }
// console.log(Object.entries(student))

// 14.Convert Object into array
// const student={
//     name:"Kunal",
//     age:22,
//     id:23313,
// }
// let arr=Object.entries(student)
// console.log(arr)

// 15.Convert Array to Object
// let obj=Object.fromEntries(arr)
// console.log(obj)

// 16.,17. Merge two object using overlapps keys and reverse object and compare result
// const student={
//     name:"Kunal",
//     age:22,
//     id:23313,
// }
// const marks={
//     geo:62,
//     math:76,
//     sci:56,
// }
// let mg=Object.assign({},student,marks)
// console.log(mg)
// let mgr=Object.assign({},marks,student)
// console.log(mgr)

// 19.Override specific property while merge
// const student={
//     name:"Kunal",
//     age:22,
//     id:23313,
// }
// const marks={
//     geo:62,
//     math:76,
//     sci:56,
// }
// let mg=Object.assign({},student,marks.math=43)
// console.log(mg)
// let mgr=Object.assign({},marks,student)
// console.log(mgr)

// 