let BestScoreDisplay = document.querySelector('.bestscore');
let BestScore = Number(localStorage.getItem('BestScore') ) || Infinity;

if (BestScore !== Infinity){
     BestScoreDisplay.innerHTML = `Best Score is: ${BestScore}`; 
}



  
window.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        console.log("Resetting game...");
                BestScoreDisplay.innerHTML = ''; 
        localStorage.removeItem('BestScore')
        BestScore = Infinity;
        alert("Best Score has been wiped!");
    }
    
 
});


let randomnumber = parseInt(Math.random() * 100 + 1)
console.log(randomnumber)
const sumbit = document.querySelector('#subt');
const newgame = document.getElementById('newgame')
const userInput = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');

const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const startover = document.querySelector('.resultParas');

const p = document.createElement('p')
let prevguess = []

let numguess = 0

let playgame = true




if(playgame){

sumbit.addEventListener('click' , function(e){
e.preventDefault()
const guess =  (userInput.value)
validateGuess(guess)
console.log(guess);

})


}
function validateGuess(guess) {
  if (isNaN(guess) || guess > 100 || guess < 1) {
    alert(`Please enter a valid Number`);

  } 
  else if(prevguess.includes(guess)){
    alert(`You have already guessed it before! Pls enter another number`);


  }  
  else {
    prevguess.push(guess);
    displayGuess(guess); 
    checkGuess(guess); 
  }
}



function checkGuess(guess) {
const userGuess = parseInt(guess);
  const distance = Math.abs(userGuess - randomnumber);

  if (userGuess === randomnumber) {
    displaymsg(`Congratulations! You guessed it!`);
     lowOrHi.style.color = 'green'
     newgame.innerText = `Start New Game`
if (numguess < BestScore) {
        BestScore = numguess;
        console.log(BestScore);
        
        localStorage.setItem('BestScore', BestScore); 
        BestScoreDisplay.innerHTML = `Best Score is: ${BestScore}`; 
        alert("New Best Score!");
   
  }

   endgame();
    return; 
}

  if (numguess === 10) {
    displaymsg(`Game Over! The random number was ${randomnumber}`);
     newgame.innerText = `Start New Game`

     lowOrHi.style.color = 'grey'
    endgame();
    return;
  }

  let direction1 = userGuess > randomnumber ? "Too High , Try Again " : "Too Low , Try Again ";
  let direction2 = userGuess > randomnumber ? "Closeee! , Try Again! You Are Slightly Above" : "Closeee! , Try Again! You Are Slightly Below";

if (distance <= 5) {
    displaymsg(` ${direction2}`);
    lowOrHi.style.color = 'red'

  }
  else if (distance >= 21) {

    displaymsg(`${direction1}`);
    lowOrHi.style.color = 'blue'


  }
    else {
    displaymsg(`${direction1}`);
     lowOrHi.style.color = 'black'
  }
}
  



function displayGuess(guess){
userInput.value = ''
guessSlot.innerHTML += `${guess} , `
numguess++;
remaining.innerHTML = `${10 - numguess}`
}
function displaymsg(msg){

    lowOrHi.innerHTML = `<h2>${msg}</h2>`
}








function endgame(){
    userInput.value = ''
    userInput.setAttribute(`disabled` , ``)



playgame = false

}



newgame.addEventListener('click' , function(e){
  if (e.target.id === 'newgame') {

 randomnumber = parseInt(Math.random() * 100 + 1)
 console.log(randomnumber);
 
prevguess = []
numguess = 0
guessSlot.innerHTML = ''
lowOrHi.innerHTML = ''
remaining.innerHTML = `${10 - numguess}`
userInput.removeAttribute('disabled')

newgame.innerText = ''
        playgame = true
  }
})
