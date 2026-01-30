console.log("js connected");





// 1 var
// Think of it as old style variable.

// It doesn’t care about boundaries — if you make it inside {}, it can still be used outside.

// Example:


// if (true) {
//     var x = 10;
// }
// console.log(x); // Works! (x is still available)
// 2. let
// This is modern and safer.

// It stays trapped inside the curly brackets {} where you made it.

// Example:

// if (true) {
//     let y = 20;
// y = 30; //Works too
// let y = 40; // Error (not allowed to redeclare)
// }
// console.log(y); //  Error(y is trapped inside the if)
// 3. const
// Same trapped rule as let.

// BUT — you cannot change its value after making it.

// Example:
// const z = 30;
// z = 40; //  Error (You can’t change a const)



// NOTE : TRY NOT TO USE VAR




const userId = 12345; // stays same for this user
let email = "zain@example.com";  // user might update it later
let password = "abc123";         // can be changed
let state = "logged out";        // changes when they log in
console.table([userId, email, password, state]);
















    


