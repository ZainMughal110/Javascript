const typedTextSpan = document.querySelector('.typed-text');
const cursor = document.querySelector('.cursor');



// let word = "Best"
// let charAt = 0
// console.log(word.length);


// function type() {
//     if(charAt < word.length){
//         typedTextSpan.textContent = typedTextSpan.textContent + word[charAt]
//         charAt++
//     setTimeout(type , 150)

//     }
//  else {
//         setTimeout(erase, 1000);
//     }
// }
// setTimeout(type, 150); 



// function erase() {

//     if(charAt > 0){
//            typedTextSpan.textContent = typedTextSpan.textContent.substring(0 , charAt-1)  
//            charAt--
//     setTimeout(erase , 150)

//     }
    
// }



let words = ['Best' , 'Amazing' ,'Fantastic' , 'Powerful' , 'Difficult'];


let Index = 0
let charAt = 0


function type(){
 if (charAt < words[Index].length){
typedTextSpan.textContent = typedTextSpan.textContent + words[Index].charAt(charAt)
charAt++
setTimeout(type, 150);
 }
else{
 setTimeout(erase, 1000);   
}
    
};  
function erase(){
    if(charAt > 0){
        typedTextSpan.textContent = words[Index].substring(0 , charAt -1)
        charAt--
 setTimeout(erase, 150);   

    }
    else{
        Index++
         if(Index >= words.length) {
            Index = 0;
        }
   setTimeout(type, 150);
  }
       
    
    }

setTimeout(type, 1000);

