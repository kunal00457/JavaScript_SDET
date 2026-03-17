// Array: An array is a data structure used to store multiple values in a single variable.
// Each value has an index (position), starting from 0.

// filter
// const even = num.filter(n=>n%===0);
// console.log(even)

// reduce
// let nums = [1, 2, 3, 4];
// let sum = nums.reduce((acc, curr) => acc + curr, 0);
// console.log(sum); // 10

// find
// let index = nums.find(num => num > 7);
// console.log(index); 

function isEqual(a, b) {
  if (a.length !== b.length) return false;

  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}
console.log(isEqual([1,2,3], [1,2,3])); // true
console.log(isEqual([1,2,3], [3,2,1])); // false