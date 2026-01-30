console.log("jsconncted");

const temperature = 0

if(temperature > 40){
 console.log("temperature is greater then 40");
 
}
else if(temperature === 40){
console.log("temperature is 40");
}
else{
console.log("temperature is less then 40");
}



// `<`      Less than                                      
// `>`     Greater than                                   
// `<=`    Less than or equal to                          
// `>=`    Greater than or equal to                       
// `==`    Equal (value only, type ignored)               
//  `!=`    Not equal (value only, type ignored)          
//  `===`   Strict equal (value and type)              
//  `!==`   Strict not equal (value and  type) 

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if(loggedInFromEmail || loggedInFromGoogle){
    console.log(`User logged in`)
}
if(userLoggedIn && debitCard ){
    console.log(`Allowed to do shoping`)

}