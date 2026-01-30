const useremail = []
if (useremail){
  console.log(`got user email`)
}
else{
    console.log(` no user email`)
}

// falsy values

// false, 0, -0, BigInt 0n, "", null, undefined, NaN

//truthy values
// "0", 'false', " "(string with space), [], {}, function(){}

const empty = {}
// console.log(Object.keys(empty).length)

if(Object.keys(empty).length === 0){
console.log(`Object is empty`);

}else{
  console.log(`Object is not empty`);
}

/*Nullish Coalescing Operator (??)

The ?? sign is used to set a backup value when something is missing.
If the value on the left is null or undefined, it will use the value on the right.
If the left value is anything else  it will keep that value.*/ 

let a = null ?? 10;      // gives 10
let b = undefined ?? 15; // gives 15
let c = 5 ?? 10;         // gives 5
let d = 0 ?? 10;         // gives 0


const age = 18
// Terniary operator (?:)
age >= 18 ? console.log(`you can vote`) : console.log(`you cannot vote`)

// its short form of if and else 

//   if (age >= 18 ){
// console.log(`you can vote`)
//   }

//   else{
//     console.log(`you cannot vote`)
//   }