
//closure
// function outer() {
//     let x = 10;
//     return function() {
//         console.log(x);
//     };
// }

// let fn = outer();
// fn(); // 10

/*Step 1: Where is x normally stored?

When outer() runs:

function outer() {
    let x = 10;
    function inner() {
        console.log(x);
    }
    return inner;
}


JS creates something called a Lexical Environment (think: storage box).

outer Lexical Environment:
{
   x: 10
}

Step 2: How is inner created?

When JS creates inner, it secretly does this:

inner function:
{
   code: console.log(x)
   hidden link → outer's Lexical Environment
}


⚠️ This hidden link is automatic.
You never write it.
You can’t see it.

Step 3: return inner happens

return gives the function object back.

But that function object already has:

inner → link → { x: 10 }


So when outer() ends:

JS tries to clean memory

Sees: “This environment is still linked”

❌ Does NOT delete it

Step 4: Where is x NOW?

Not in the stack.
Not in outer() anymore.

It lives in heap memory like this:

HEAP
┌─────────────────────┐
│ inner function      │
│  └── link ──► { x } │
└─────────────────────┘


This pair:

function + remembered variables


is called a closure.

Step 5: When fn() runs
fn();


JS looks for x:

Inside inner → ❌

Follows the hidden link → ✅ finds x*/
//lexical scoping 
function outer(){
        let username = "zain"
        // console.log("OUTER", secret);
         function inner(){
           let secret = "my123"
            console.log("inner", username);
         }
         function innerTwo(){
             console.log("innerTwo", username);
            //  console.log(secret);
         }
         inner()
         innerTwo()

     }
     outer()

//implementation of lexical scoping and closure






function clickHandler(color){
    function passColor(){
        document.body.style.backgroundColor = color
    }
    return passColor
}

        document.getElementById('orange').onclick = clickHandler("orange")
        document.getElementById('green').onclick = clickHandler("green")
