console.log("js connected");

        function add (num1 , num2) {
 const result  = num1 + num2
console.log(result)
return result
        }
        add(1 , 3)
        function saymyname (){
            console.log("Z")
             console.log("A")
              console.log("I")
               console.log("N")
        }
        saymyname()
        function loginUserMessage (username = "User"){
    if(!username){
        console.log("PLease enter a username");
        return
    }
   
    return `${username} just logged in`
}
 console.log(loginUserMessage())
/* Function Declaration vs Function Expression
Function Declaration

Defined with function keyword + name.

Hoisted → can be called before it appears in the code.

greet();  // works

function greet() {
  console.log("Hello from declaration!");
}

 Function Expression

Function stored inside a variable.

Not hoisted → must be defined before calling.

// greet();  Error: Cannot access before initialization

const greet = function() {
  console.log("Hello from expression!");
};

greet();  //  works*/
function calculateCartPrice (...num1){
    return num1
}
console.log(calculateCartPrice(200 , 400 , 500 , 600))  // gives array

const user = {
    name: "zain",
    age: 16
}

function handleobject (anyobject){
    console.log(`My name is ${anyobject.name} and my age is ${anyobject.age}`)
}
// handleobject(user)
handleobject({
name : "zain ahmed",
age: 16
})
const mynewarray = [1 , 3,  5 , 7]

function returnsecondvalue(getarray){
return getarray[1]
}
// console.log(returnsecondvalue(mynewarray))
console.log(returnsecondvalue([1, 2 , 3, 4]))
    


