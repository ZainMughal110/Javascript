const url = 'https://picsum.photos/'
const container = document.querySelector('.content')

const rows = 7


for (let index = 1; index <= rows*3; index++) {
    const img = document.createElement('img')
   img.src = `${url}${randomsize()}`
   container.appendChild(img)
   console.log(img.src)
    
   
}



function randomnumber() {
    return Math.floor(Math.random() * 10 + 300) 
}
function randomsize() {
    return `${randomnumber()}/${randomnumber()}`
} 