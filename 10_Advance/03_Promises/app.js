console.log(`js connected`);
// const promiseOne = new Promise(function (resolve , reject){

//     setTimeout(() => {
//         console.log('Async task is compelete');
//         resolve()

//     }, 1000);
// }) 


// promiseOne.then(() => {
//       console.log("Promise consumed");
// })

// new Promise(function(resolve, reject){
//     setTimeout(function(){
//         console.log("Async task 2");
//         resolve()
//     }, 1000)

// }).then(function(){
//     console.log("Async 2 resolved");
// })



// const promisethree = new Promise((resolve , reject) => {
//     setTimeout(() => {
//         resolve({user : "zain" , password : 123})
//     }, 1000);
// }) 



// promisethree.then((user) => {
// console.log(user);

// })




// const promisefour = new Promise((resolve , reject) => {
//     setTimeout(() => {
//         let error = true

//         if(!error){
//               resolve({name : "zain" , password : 123})
//         }
//         else{
//             reject(`Something went wrong , Pls try again`) ;
//         }
      
//     }, 1000);
// }) 

// promisefour
// .then((user) =>{
// console.log(user);
// return user.name

// })
// .then((username) => {
// console.log(username)
// })
// .catch((error) => {
// console.log(error);

// })
// .finally(() => console.log("The promise is either resolved or rejected"))


// const promisefive = new Promise((resolve , reject) => {
//     setTimeout(() => {
//         let error = false

//         if(!error){
//               resolve({name : "zain" , password : 123})
//         }
//         else{
//             reject(`Something went wrong , Pls try again`) ;
//         }
      
//     }, 1000);
// }) 

// promisefive
// .then((user) =>{
// console.log(user);
// return  { username: user.name, password: user.password }

// })
// .then((data) => {
// console.log(data.username , data.password)
// })
// .catch((error) => {
// console.log(error);

// })
// .finally(() => console.log("The promise is either resolved or rejected"))
  
// const promisesix = new Promise((resolve , reject) => {
//     setTimeout(() => {
//         let error = false

//         if(!error){
//               resolve({name : "javascript" , password : 123})
//         }
//         else{
//             reject(`Something went wrong , Pls try again`) ;
//         }
      
//     }, 1000);
// }) 





// async function consumepromisesix () {
//        try {
//         const response = await promisesix
//         console.log(response);
//     } catch (error) {
//         console.log(error);
//     }
// }

// consumepromisesix()



// async in iffe

// (async function() {
// try{
//     const response = await fetch('https://jsonplaceholder.typicode.com/users')
//     const data = await response.json()
//     for (const username of data) {
//   console.log(username.name);
// }
// }
// catch(error){
//     console.log('Coundnt get data');
    

// }
// })();



fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))





