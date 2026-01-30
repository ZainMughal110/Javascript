const form = document.querySelector('form')

form.addEventListener('submit' , function(e){
    e.preventDefault()
   const height = parseInt(document.querySelector('#height').value)
   const weight =    parseInt(document.querySelector('#weight').value)
   const result = (document.querySelector('.result'))
   if(height === '' || height < 0 || isNaN(height)){
    
    result.innerHTML = 'Please give a valid height!'

   }
   else if(weight === '' || weight < 0 || isNaN(weight)){
    
    result.innerHTML = 'Please give a valid weight!'

   }
 else{
    const bmi = (weight/((height*height)/10000));
    document.querySelector('.result').innerHTML = "";
    if (bmi < 18.6){
          const createp = document.createElement('p')
         createp.appendChild(document.createTextNode(`You are underweight`))
    document.querySelector('.result').appendChild(createp)
     const createp2 = document.createElement('p')
      createp2.appendChild(document.createTextNode(bmi.toFixed(2)))
       document.querySelector('.result').appendChild(createp2)


    }

    else if (bmi > 18.6 && bmi < 24.9){
          const createp = document.createElement('p')
         createp.appendChild(document.createTextNode(`You are in normal range`))
    document.querySelector('.result').appendChild(createp)
     const createp2 = document.createElement('p')
      createp2.appendChild(document.createTextNode(bmi.toFixed(2)))
       document.querySelector('.result').appendChild(createp2)


    }
    else if (bmi > 24.9){
          const createp = document.createElement('p')
         createp.appendChild(document.createTextNode(`You are overweight`))
    document.querySelector('.result').appendChild(createp)
     const createp2 = document.createElement('p')
      createp2.appendChild(document.createTextNode(bmi.toFixed(2)))
       document.querySelector('.result').appendChild(createp2)


    }
   
 }
})

const home = document.querySelector('.home');
home.addEventListener('click' , function(h){
    window.location.href = '../01_Projects-home-page/index.html';
})