const prompt=require("prompt-sync")();

// 1.count number of charcters in string
// function ct(){
//     let str = "JavaScript";
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         count++;
//     }
//     console.log("Characters:", count);
// }
// console.log(ct())

// 2.Reverse s string
// let str=("abcdef")
// let rev=(str)=>{
//     let sp=str.split("")
//     sp=sp.reverse()
//     sp=sp.join("")
//     return sp;
// }
// console.log(rev(str))

// without reverse function
// let str=prompt("Enter any string: ")
// let r="";
// let rev=(str)=>{
//     for(let i=(str.length-1);i>=0;i--){
//         r=r+str[i];
//     }
//     console.log(r);
// }
// rev(str);

// 3.Program to check a string in palindrome
// let str=prompt("Enter any string: ")
// let r="";
// let rev=(str)=>{
//     for(let i=(str.length-1);i>=0;i--){
//         r+=str[i];
//     }
//     if(str===rev){
//         console.log("pallindrome")
//     }else{
//         console.log("not palindrome")
//     }
// }
// rev(str)

// pallindrome
// let str=prompt("Enter any string: ")
// let start=0;
// let end=str.length-1;
// let pa=(str)=>{
//     while(start<end){
//         if(str.charAt(start)!=str.charAt(end)){
//             return false;
//         }
//         start++;
//         end--;
//     }
//     return true;
// }
// console.log(pa(str))

// 4.countvowels
// let str = prompt("Enter any string: ")
// let vowels = 0;
// let consonant=0;
// let ct=(str)=>{
//     for (let ch of str.toLowerCase()) {
//         if ("aeiou".includes(ch)) {
//             vowels++;
//         } else if (ch >= 'a' && ch <= 'z') {
//             consonant++;
//         }
//     }
//     console.log("Vowels:", vowels);
//     console.log("Consonants:", consonant);
// }
// (ct(str))

// 5. convert all charcters into uppercase lowercase
// let str = prompt("Enter any string: ")
// let lp=(str)=>{
//     console.log("Uppercase:", str.toUpperCase());
// }
// let up=(str)=>{
//     console.log("Lowercase:", str.toLowerCase());
// }
// lp(str)
// up(str)

// 6.To count specific chart
// let str=prompt("Enter any string: ")
// let ch=prompt("Enter any string: ")
// let count=0
// let sp=(str)=>{
//     for(let ar of str){
//         if(ar===ch){
//             count++;
//         }
//     }
//     return count;
// }
// console.log(sp(str));

// 7.To find the duplicate in string
// let str=prompt("Enter any string: ").toLocaleLowerCase()
// let duplicate="";
// let dp=(str)=>{
//     for(let ch of str){
//         if(str.indexOf(ch)!== str.lastIndexOf(ch) && !duplicate.includes(ch)){
//             duplicate+=ch;
//         }
//     }
//     return duplicate;
// }
// console.log(dp(str))

//8.To remove duplicate from string
// let str=prompt("Enter any string: ").toLocaleLowerCase()
// let re=""
// let remove=(str)=>{
//     for(let ch of str){
//         if(!re.includes(ch)){
//             re+=ch;
//         }
//     }
//     return re;
// }
// console.log(remove(str))

// 9. Check whether string starts and ends with same character
// function sameStartEnd() {
//     let str = prompt("Enter a string:");
//     console.log(str[0] === str[str.length - 1]);
// }
// sameStartEnd();

// 10. Replace all spaces with hyphens
// function replaceSpaces() {
//     let str = prompt("Enter a string:");
//     console.log(str.replace(/ /g, "-"));
// }
// replaceSpaces();

// 11. Find longest word in a sentence
// function longestWord() {
//     let sentence = prompt("Enter a sentence:");
//     let words = sentence.split(" ");
//     let longest = words.reduce((a, b) => a.length > b.length ? a : b);
//     console.log(longest);
// }
// longestWord();

// 12. Extract username from email
// function extractUsername() {
//     let email = prompt("Enter email:");
//     console.log(email.split("@")[0]);
// }
// extractUsername();

// 13. Check anagram
// function isAnagram() {
//     let a = prompt("Enter first string:");
//     let b = prompt("Enter second string:");
//     console.log(a.split("").sort().join("") === b.split("").sort().join(""));
// }
// isAnagram();

// 14. Count words in sentence
// function wordCount() {
//     let sentence = prompt("Enter a sentence:");
//     console.log(sentence.trim().split(/\s+/).length);
// }
// wordCount();

// 15. frequency of each word
// let str=prompt("Enter any string: ").split("")
// let fr=(str)=>{
//     let ob=[];
//     for(let ch of str){
//         ob[ch]=(ob[ch]||0)+1;
//     }
//     return ob;
// }
// console.log(fr(str))

// 16.capitalize the first letter of each world
// let str=prompt("Enter any string: ")
// let ans=str.charAt(0).toUpperCase()
// let cp=(str)=>{
//     for(i=1;i<str.lenght;i++){
//         if(str.charAt(i)===" "){
//             ans+=str.charAt(i).toUpperCase();
//         }
//         else{
//             ans+=str.charAt(i)
//         }
//     }
//     console.log(ans)
// }
// console.log(cp(str))

// 17.Remove vowels from the string
// let str=prompt("Enter any string: ")
// let rm=(str)=>{
//     let ans="";
//     for (let ch of str){
//         if(ch >= 'a' && ch <= 'z'){
//             if("aeiou".includes(ch)){
//             }
//             else{
//                 ans+=ch;
//             }
//         }
//     }
//     return ans;
// }
// console.log(rm(str))

// 18. character that appear once in a string
// let str = prompt("Enter a string:");
// let un=(str)=>{
//     let ar = "";
//     for (let ch of str) {
//         if (str.indexOf(ch) === str.lastIndexOf(ch)){
//             ar+=ch;
//         }
//     }
//     return ar;
// }
// console.log(un(str));

// 19.Count digits
// let str=prompt("Enter any string: ")
// let ct=(str)=>{
//     let count=0;
//     for(let i=0;i<=str.length;i++){
//         count++;
//     }
// }
// console.log(ct(str))

// 20.Split a sentence and print in reverse
// let str=prompt("Enter any string: ").toLowerCase()
// let se=(str)=>{
//   let wo = str.split(" ");
//   let re = [];
//   for (let ch of wo) {
//     let sq = "";
//     for (let i = ch.length - 1; i >= 0; i--) {
//       sq += ch[i];
//     }
//     re.push(sq);
//   }

//   return re.join(" ");
// }
// console.log(se(str));

// 21.To truncate after agiven number of charcters and append
// let str=prompt("Enter any string: ")
// let n=Number(prompt("Enter any number: "))
// let tr=(str)=>{
//     console.log(str.slice(0,n)+"...")
// }
// tr(str)

// 22.compare two string ignore case sensitive
// let s1=prompt("Enter any string: ")
// let s2=prompt("ENter any string: ")

// let convert=(ch)=>{
//     if(ch.charCodeAt()>=65 && ch.charCodeAt()<=91){
//         ch=ch.charCodeAt()+32;
//         ch=String.fromCharCode(ch);
//         return ch;
//     }else{
//         return ch;
//     }
// }
// let se=(s1,s2)=>{
//     if(!s1.length === s2.length){
//         return false;
//     }else{
//         for(i=0;i<=i.length;i++){
//             if(convert(s1[i]) !== convert(s2[i])) {
//                 return false;
//             }
//         }
//     }
//     return true;
// }
// console.log(se(s1,s2))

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
