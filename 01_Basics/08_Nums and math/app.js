console.log("js connected");

// //         const score = 400
// // // console.log(score);

// // const balance = new Number(100)
// // // console.log(balance);

// // // console.log(balance.toString().length);
// // // console.log(balance.toFixed(1));

// // const otherNumber = 123.8966

// // // console.log(otherNumber.toPrecision(4));

// // const hundreds = 1000000
// // console.log(hundreds.toLocaleString('en-IN'));

// // +++++++++++++ Maths +++++++++++++++++++++++++++++

// // console.log(Math);
// // console.log(Math.abs(-4));
// // console.log(Math.round(4.6));
// // console.log(Math.ceil(4.2));
// // console.log(Math.floor(4.9));
// // console.log(Math.min(4, 3, 6, 8));
// // console.log(Math.max(4, 3, 6, 8));

// // console.log(Math.random());
// // console.log((Math.random()*10) + 1);
// // console.log(Math.floor(Math.random()*10) + 1);

// // const min = 10
// // const max = 20

// // console.log(Math.floor(Math.random() * (max - min + 1)) + min)
// //-------------------------------------------------------------------------------------------------------------------- practice
// //practice
// const score = new Number(100.2132)
// console.log(score);
// console.log(score.toString().length)
//  console.log(score.toFixed(3));
//  const otherNumber = 123.8966
//  console.log(otherNumber.toPrecision(5));
//   const hundreds = 1000000
//  console.log(hundreds.toLocaleString());
//  console.log(hundreds.toLocaleString('en-IN'));//for getting indian number system
//  // +++++++++++++ Maths +++++++++++++++++++++++++++++

//  console.log(Math);
//  console.log(Math.abs(-4)); // coverts any negative value to positive 
// console.log(Math.round(4.6)); //rounds the number
// console.log(Math.ceil(4.2));// rounds of to top number
//  console.log(Math.floor(4.9)); // rounds of to bottom number
// console.log(Math.min(4, 3, 6, 8));// gives min number
// console.log(Math.max(4, 3, 6, 8)); // gives max number
let user = +prompt("Enter a number between 1 and 10");
let number = Math.floor(Math.random() * 10) + 1;
console.log(number);

if (Number.isNaN(user) || user < 1 || user > 10) {
  alert("Please enter a valid number between 1 and 10");
}
else if (user === number) {
  alert("You guessed the correct number!");
}
else if (Math.abs(user - number) <= 2 ) {
  alert("You were close! The correct number was " + number);
}
else {
  alert("You guessed wrong. The correct number was " + number);
}    


