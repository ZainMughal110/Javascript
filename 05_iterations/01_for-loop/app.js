console.log(`js connected`)

// for (let index = 0; index <= 10; index++) {
//     const element = index
//     console.log(`Value of i is ${index}`)
// }

// for (let i = 1; i <= 10; i++) {
    
//  console.log(`Value of i is ${i}`)  
// for (let j = 1; j <= 10; j++) {
    
//  console.log(`Value of j is ${j}`)  
 
// }

// }

// for (let i = 1; i <= 10; i++) {
    
//  console.log(`${i}  ---------------------------`)  
// for (let j = 1; j <= 10; j++) {
    
//  console.log(`Value of j is ${j}`)  
 
// }

// }

// for (let i = 1; i <= 5; i++) {
    
//  let row = "" 
// for (let j = 1; j <= 5; j++) {
//     row = row + "*"
 
 
// }
// console.log(row)

// }


// for (let i = 1; i <= 10; i++) {
//     let row = ""
//     for (let j = 1; j <= 10-i; j++) {
//      row = row + " "
    
    
// }
//     for (let k = 1; k  <= 2*i-1; k++) {
    
//     row = row + "*"
    
// }
// console.log(row)
// }
// for (let i = 9; i >= 1; i--) {
//     let row = ""
//     for (let j = 1; j <= 10-i; j++) {
//      row = row + " "
    
    
// }
//    for (let k = 1; k  <= 2*i-1; k++) {
    
//     row = row + "*"
    
// }
// console.log(row)
// }

// let n = 10

// for (let i = 1; i <=10; i++){
//     let row = ""
// for (let j = 1; j <= 20; j++){
//     if(i == 1 || i == 10 || j == 1 || j == 20){
//         row = row + "*"
//     }
//     else{
//         row = row + " "
//     }
    
    
// }
// console.log(row)
    
// }

 for (let i = 1; i <= 10; i++) {
    let row = ""
    for (let j = 1; j <= 10-i; j++) {
     row = row + " "
    
    
}
    for (let k = 1; k  <= 2*i-1; k++) {
    
    if(i == 1 || i == 10 || k == 1 || k == 10){
        row = row + "*"
    }
    else{
        row = row + " "
    }
    
}
console.log(row)
}
for (let i = 9; i >= 1; i--) {
    let row = ""
    for (let j = 1; j <= 10-i; j++) {
     row = row + " "
    
    
}
   for (let k = 1; k  <= 2*i-1; k++) {
    
    row = row + "*"
    
}
console.log(row)
}
// for (let i = 1; i <= 7; i++) {
//    let row = "";
//    for (let j = 1; j <= 20; j++) {
//     if(i == 1 || i == 7 || j == 1 || j == 20){
//         row = row + "*"
//     }    
//     else{
//         row = row + " "
//     }
//    } 
//    console.log(row);
   
// }
// hollow square

// for (let i = 1; i <= 10; i++) {
//   let row = "";

// for (let j = 1; j <= 10  - i ; j++) {
//    row = row + " ";
// }

//    for (let k = 1; k <= 2*i-1; k++) {
//      if( k == 1 || k == 2*i-1 ){
//        row = row + "*"  
//     }
//     else{
//         row = row + " "
//     }
    
//    }


// console.log(row)
// }
// for (let i = 9; i >= 1; i--) {
//   let row = "";

// for (let j = 1; j <= 10  - i ; j++) {
//    row = row + " ";
// }

//    for (let k = 1; k <= 2*i-1; k++) {
//     if( k == 1 || k == 2*i-1 ){
//        row = row + "*"  
//     }
//     else{
//         row = row + " "
//     }
   
//    }
   


// console.log(row)
// }
// hollow diamond

// for (let i = 1; i <= 5; i++) {
//     let row = ""
//   for (let j = 1; j <= 10 - i ; j++) {
 //      row = row + " "
    
    
// } 
// for (let k = 1; k <= 12; k++) {
//      if( k == 1 || k == 12 || i == 1 || i == 5 ){
//      row = row + "*"  
//      }
//      else{
//          row = row + " "
//      }
    
    
// } 
// console.log(row);

    
// }
// hollow rhombus



// break and continue

// for (let index = 1; index <= 20; index++) {
//     if (index == 5) {
//         console.log(`Detected 5`);
//         break
//     }
//    console.log(`Value of i is ${index}`);
    
// }

for (let index = 1; index <= 20; index++) {
    if (index == 5) {
        console.log(`Detected 5`);
        continue
    }
   console.log(`Value of i is ${index}`);
    
}




