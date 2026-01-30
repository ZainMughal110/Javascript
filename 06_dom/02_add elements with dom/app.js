const div = document.createElement('div');
// console.log(div);
// div.className = "main"
// div.id = Math.round(Math.random() * 10) + 1
div.setAttribute("title" , "generated title")
// div.innerText = "Zain"
const addtext = document.createTextNode("Zain")
div.appendChild(addtext)
document.body.appendChild(div)