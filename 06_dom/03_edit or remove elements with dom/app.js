function addlang (langname){ 

    const createli = document.createElement('li')
    createli.innerHTML = `${langname}`
document.querySelector('.language').appendChild(createli)



}
addlang("python")
addlang("typescript")

function addoptilang (langname){ 

    const createli = document.createElement('li')
    createli.appendChild(document.createTextNode(langname))
document.querySelector('.language').appendChild(createli)



}
addoptilang("swift")

//                                ^
//                                | 
// both functions are correct but | this one is more optimized

const secondlang = document.querySelector("li:nth-child(2)")
const createli = document.createElement('li')

createli.appendChild((document.createTextNode("mojo")))
secondlang.replaceWith(createli)

const firstlang = document.querySelector("li:first-child")

firstlang.outerHTML = ('<li>C++</li>')

const lastlang = document.querySelector("li:last-child")

lastlang.remove()