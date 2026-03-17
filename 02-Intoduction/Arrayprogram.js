const prompt=require("prompt-sync")();

// 1.Find the second largest number in array
// const arr = [1,2,3,4,5,50,50];
// const bc=0
// let largest = bc;
// let secondLargest = bc;
// for (let num of arr) {
//   if (num > largest) {
//     secondLargest = largest;
//     largest = num;
//   } else if (num > secondLargest && num !== largest) {
//     secondLargest = num;
//   }
// }
// console.log(secondLargest); 

// 2.Remove duplicate elements from array without using set
// const arr=[1,2,2,3,3,3,4,4,4,4,5,5]
// let unique = [];
// for (let i = 0; i < arr.length; i++) {
//   if (!unique.includes(arr[i])) {
//     unique.push(arr[i]);
//   }
// }
// console.log(unique);

// 3.Count frequnecy of each element
// const dup=[1,2,2,2,3,3,4,4,4,5,5,6,6]
// const freq={}
// dup.forEach(v=>{
//     freq[v]=(freq[v]||0)+1
// })
// console.log("frequency:",freq)

// 4.Find all the pairs whose sum = target value
// const arr = [1,2,3,4,5]
// const target = 7;
// for (let i = 0; i < arr.length; i++) {
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[i] + arr[j] === target) {
//       console.log(arr[i], arr[j]);
//     }
//   }
// }

// 5.Rotate array to the right by k positions
// const arr = [1, 2, 3, 4, 5];
// let k = 2;
// k = k % arr.length;
// const result = arr.slice(-k).concat(arr.slice(0, arr.length - k));
// console.log(result);

// 6.Reverse an array without reverse function
// const arr = [1, 2, 3, 4, 5];
// let rev = [];
// for (let i = arr.length - 1; i >= 0; i--) {
//   rev.push(arr[i]);
// }
// console.log(rev)

// 7.check if two array are equal
// const a=[1,2,3]
// const b=[1,2,3]
// function equal(a,b){
//     for(let i=0;i<a.length;i++){
//         if(a[i] !== b[i]){
//             return false;
//         }
//         else{
//             return true;
//         }
//     }
// }
// console.log(equal(a,b))

// 8.Find the number from soerted sequence
// let arr=[1,2,3,4,5]
// for (let i=0;i<arr.length;i++){
//     if(arr[i]!==arr[0]+1){
//         console.log(arr[0]+1)
//         break;
//     }
// }

// 9.mergfe two sorted array into one sorted array
// let arr1=[1,2,8,4,5]
// let arr2=[2,3,5,6,7]
// arr3=[...arr1,...arr2]
// arr3.sort((a,b)=>a-b)
// console.log(arr3)

// 10.Find the longest word in the array
// let arr=["abcd","asdfw","efafaewwwaefd","programing"]
// let a=arr[0]
// let q=arr[0].length
// for(let i=1;i<arr.length;i++){
//     if(arr[i].length>q){
//         a=arr[i];
//         q=arr[i].length;
//     }
// }
// console.log(a)

// 11.Covert array of number to their sqaure using map
// let arr=[1,2,3,4,5]
// let square= arr.map(arr=>arr*arr)
// console.log(square)

// 12.Filter out even number from array
// let arr=[12,35,45,76,34]
// let even=arr.filter(even=>even%2===0)
// console.log(even)

// 13.find sum of array by using reduce
// let arr=[1,2,3,4,5]
// let sum=arr.reduce((acce,n)=> acce+n,1)
// console.log("Sum of array by using reduce:",sum)

// 14.Group number into even and odd by using reduce
// let arr=[1,2,3,4,5,6,7,8]
// let group=arr.reduce((acc,num)=>{
//     if(num%2===0){
//         acc.even.push(num)
//     }else{
//         acc.odd.push(num)
//     }   
//     return acc;
// },
// {even:[],odd:[]})
// console.log(group)

// 15.Convert array of names into upppercase
// let na=["kunal","harsh","nikhil"]
// for(let i=0;i<na.length;i++){
//     na[i]=na[i].toUpperCase()
// }
// console.log(na)

// 16.Create an object from array:["a","b","c"] to {0:"a",1:"b",2:"c"}
// let arr=["a","b","c"]
// let obj={}
// for(let i=0;i<arr.length;i++){
//     obj[i]=arr[i]
// }
// console.log(obj)

// 17.Sort array in desecending order
// let arr=[1,2,3,4,5]
// arr.sort((a,b)=>b-a)
// console.log(arr)

// 18.sort array of objects by age
// let arr=[
//     {name:"kunal",age:23},
//     {name:"harsh",age:22},]
// arr.sort((a,b)=>a.age-b.age)
// console.log(arr)

// 19.Find first elemnet greater than 50
// const arr = [10, 25, 50, 60, 80, 30];
// const result = arr.find(num => num > 50);
// console.log(result); 

// 20.find the index of first negative number
// const arr = [10, -5, 20, -3, 15];
// const index = arr.findIndex(num => num < 0);
// console.log(index);

// 21.Binary search implementation (without includes)
// function binarySearch(arr, target){
//     let left=0;
//     let right=arr.length-1; 
//     while(left<=right){
//         let mid=Math.floor((left+right)/2);
//         if(arr[mid]===target){
//             return mid;
//         }
//         else if(arr[mid]<target){
//             left=mid+1;
//         }
//         else{
//             right=mid-1;
//         }
//     }
//     return -1;
// }
// let arr=[1,2,3,4,5,6,7,8,9]
// let target=5;
// console.log(binarySearch(arr,target))

