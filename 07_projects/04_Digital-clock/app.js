const time = document.querySelector('#time')

setInterval(function(){
    let date = new Date();
  time.innerHTML = (date.toLocaleTimeString())

} , 1000)

const button = document.querySelector('.btn');

button.addEventListener('click' , function(e2){
  
               window.location.href = '../01_Projects-home-page/index.html';

  
})