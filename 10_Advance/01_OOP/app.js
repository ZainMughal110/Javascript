console.log(`js connected`);






function User(username , logincount , isLoggedIn) {
  this.username = username
  this.logincount = logincount

  this.isLoggedIn = isLoggedIn


   this.greeting = function(){ 
        console.log(`Welcome ${this.username}`);

    }

}




const userone = new User('zain' , 12 , true)
console.log(userone.constructor);
// console.log(userone);
//explanation for above code 


/*When new User("zain", 12, true) runs:

JavaScript creates a new empty object internally.

Let’s call it tempObj.

this inside the function now points to tempObj.

Line: this.username = username

this = tempObj (new object)

Adds a property username to tempObj

Value comes from the argument ("zain")

Line: this.loginCount = loginCount

this still = tempObj

Adds property loginCount with value 12

Line: this.isLoggedIn = isLoggedIn

this still = tempObj

Adds property isLoggedIn with value true

Line: this.greeting = function(){ ... }

this still = tempObj

Adds a method greeting to the object

Inside greeting(), this will point to the object that calls the method

Constructor finishes:

this = tempObj

new automatically returns tempObj

userOne now points to tempObj

Later, when you call a method:
userOne.greeting()


this inside greeting() = userOne (the object that called it)

this.username → "zain"
*/

// const user = {
//     username: "zain",
//     loginCount: 8,
//     signedIn: true,

//     getUserDetails: function(){
//         console.log("Got user details from database");
//          console.log(`Username: ${this.username}`);
//         console.log(this);
//     }

// }
// console.log(user.getUserDetails());

