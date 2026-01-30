console.log("js connected");

       // Stack → Stores primitives. When you assign, it creates a copy of the value.

//Heap → Stores non-primitives. When you assign, it gives a reference to the original.


//Easy rule:

//Stack = copy.

//Heap = reference
//example stack
// let myname = "zain";
// let othername = myname;
// othername = "zain2";
// console.log(othername) ;
// console.log(myname);
// example heap
let userone = {
    name : "zain",
    age : 16,
    email : "xyz.com"
    
     

}
let usertwo = userone;
     
usertwo.email = "xy.com"
console.log(userone.email);
    


