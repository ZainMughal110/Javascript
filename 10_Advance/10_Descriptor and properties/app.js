const descripter = Object.getOwnPropertyDescriptor(Math, "PI")

// console.log(descripter);

// console.log(Math.PI);
// Math.PI = 5
// console.log(Math.PI);

const User1 = {
    name: 'Zain',
    age: 16,
 

    Deleteuser: function(){
        console.log("UserDeleted");
    }
}

console.log(Object.getOwnPropertyDescriptor(User1, "name"));

Object.defineProperty(User1, 'name', {
    //writable: false,
    enumerable: true,
    
})

console.log(Object.getOwnPropertyDescriptor(User1, "name"));

for (let [key, value] of Object.entries(User1)) {
    if (typeof value !== 'function') {
        
        console.log(`${key} : ${value}`);
    }
}