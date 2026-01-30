console.log(`js connected`)

const body = document.querySelector("body")

const button = document.querySelectorAll(".button")
const home = document.querySelector('.home-icon');

const text = document.querySelectorAll('.text')
button.forEach(function (e){
    console.log(e);
    e.addEventListener('click', function(e1){
            console.log(e1.target);
            if(e1.target.id === 'grey'){
                body.style.backgroundColor = e1.target.id
              text.forEach(function (z){
                z.style.color = 'white'
              })
            }
            if(e1.target.id === 'red'){
                body.style.backgroundColor = e1.target.id
                text.forEach(function (z){
                z.style.color = 'black'
              })
            }
            if(e1.target.id === 'blue'){
                body.style.backgroundColor = e1.target.id
                text.forEach(function (z){
                z.style.color = 'white'
              })
            }
            if(e1.target.id === 'green'){
                body.style.backgroundColor = e1.target.id
                text.forEach(function (z){
                z.style.color = 'blue'
              })
            }
            

        })
    }
    
)
home.addEventListener('click' , function(e2){
  const clicked = e2.target.closest('.home-icon');
  if(clicked){
               window.location.href = '../01_Projects-home-page/index.html';

  }
})