// function Paragraph(){
//                 document.getElementById("output").innerText = 
//                 document.getElementById("name").value;
                
//             }

// function Paragraph(){
//                 document.getElementById("para").innerText = "Paragraph is added"
//                 document.getElementById("class").value;
                
//             }

// function AddList(){
//                 const li = document.createElement("li");
//                 li.innerText = "New List";
//                 document.getElementById("list").appendChild(li);
                
//             }

let isblue = false;
function showcolor(){
                const el = document.getElementById("demo");
                el.style.color = isblue ? "red" : "blue";
                isblue = !isblue;
            }