let s="java"
console.log(`Hello ${name}`)

// Acces char
str.charAt(1)
str[0]

// Serach
str.includes("Script")
str.indexof("a")
str.startsWith("Java")
str.endsWith("ipt")

// Extracting
str="welcome"
str.slice(0,4)
str.substring(0,4)

// Replace
str.replace("Java","Type")

// Splitting
str.split("")

// Trimming
str.trim()

// Concatenation
"a"+"b"
"a".concat("b")

// Pereffered modern way
// ${a}.${b}

// Api
response.includes("sucecss")

// Dynamic logs
console.log(`User ${id} created`)

// Data parsing

// 15. Frequency of each character
// function charFrequency() {
//     let str = prompt("Enter a string:");
//     let freq = {};
//     for (let ch of str) {
//         freq[ch] = (freq[ch] || 0) + 1;
//     }
//     console.log(freq);
// }
// charFrequency();

// Frequency of each character
// function charFrequency() {
//     let str = prompt("Enter a string:");
//     let chars = [];
//     let counts = [];
//     let result = "";
//     for (let ch of str) {
//         if (chars.includes(ch)) {
//             let index = chars.indexOf(ch);
//             counts[index]++;
//         } else {
//             chars.push(ch);
//             counts.push(1);
//         }
//     }
//     for (let i = 0; i < chars.length; i++) {
//         result += chars[i] + " : " + counts[i] + ", ";
//     }
//     result = result.slice(0, -2);
//     console.log(result);
// }
// charFrequency();


// 16. Capitalize first letter of each word
// function capitalizeWords() {
//     let sentence = prompt("Enter a sentence:");
//     console.log(sentence.split(" ").map(w => w[0].toUpperCase() + w.slice(1)).join(" "));
// }
// capitalizeWords();

// 17. Remove all vowels
// function removeVowels() {
//     let str = prompt("Enter a string:");
//     console.log(str.replace(/[aeiouAEIOU]/g, ""));
// }
// removeVowels();

// 18. Check only digits
// function onlyDigits() {
//     let str = prompt("Enter a string:");
//     console.log(/^\d+$/.test(str));
// }
// onlyDigits();

// 19. Unique characters
// function uniqueChars() {
//     let str = prompt("Enter a string:");
//     let result = "";
//     for (let ch of str) {
//         if (str.indexOf(ch) === str.lastIndexOf(ch)) result += ch;
//     }
//     console.log(result);
// }
// uniqueChars();

// 20. Reverse words
// function reverseWords() {
//     let sentence = prompt("Enter sentence:");
//     console.log(sentence.split(" ").reverse().join(" "));
// }
// reverseWords();

// 21. Truncate string
// function truncateString() {
//     let str = prompt("Enter string:");
//     let n = Number(prompt("Enter limit:"));
//     console.log(str.slice(0, n) + "...");
// }
// truncateString();

// 22. Compare strings ignoring case
// function compareIgnoreCase() {
//     let a = prompt("Enter first string:");
//     let b = prompt("Enter second string:");
//     console.log(a.toLowerCase() === b.toLowerCase());
// }
// compareIgnoreCase();

// 23. Insert word at position
// function insertWord() {
//     let sentence = prompt("Enter sentence:");
//     let word = prompt("Enter word:");
//     let pos = Number(prompt("Enter position:"));
//     let arr = sentence.split(" ");
//     arr.splice(pos, 0, word);
//     console.log(arr.join(" "));
// }
// insertWord();

// 24. Remove extra spaces
// function removeExtraSpaces() {
//     let str = prompt("Enter string:");
//     console.log(str.replace(/\s+/g, " ").trim());
// }
// removeExtraSpaces();

// 25. Find duplicate characters
// function findDuplicates() {
//     let str = prompt("Enter string:");
//     let dup = "";
//     for (let ch of str) {
//         if (str.indexOf(ch) !== str.lastIndexOf(ch) && !dup.includes(ch)) dup += ch;
//     }
//     console.log(dup);
// }
// findDuplicates();