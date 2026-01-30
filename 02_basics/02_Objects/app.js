console.log("js connected");

        const mySym = Symbol("key 1");
        const JsUser = {
    name: "Zain",
    "full name": "Zain Ahmed",
    [mySym]: "mykey1",
    age: 16,
    location: "Karachi",
    email: "Zain@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}
// name: zain , name is key zain is value
// name, age, location, email … are normal keys.

// "full name" → because it has a space, you must use quotes.

// [mySym] → special way to use a Symbol as a key
console.log(JsUser.email)       // dot notation
console.log(JsUser[email])    // bracket notation
console.log(JsUser["full name"])// works only with quotes if spaces
console.log(JsUser[mySym])      // must use [] for symbols
JsUser.email = "zain@google1.com" //changing values in an object
console.log(JsUser.email) 
// Object.freeze(JsUser) // now we cant change anything in JsUser
JsUser.greeting = function(){
console.log("hello user")

}
console.log(JsUser.greeting());
JsUser.greetingtwo = function(){
    console.log(`Hello , ${this.name}`)
}
console.log(JsUser.greetingtwo())
const chatgptuser = {}//creates empty object
chatgptuser.email = "email.com"
chatgptuser.isLoggedIn = false
chatgptuser.name = "zain"
// Nested object
const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "zain",
            lastname: "mughal"
        }
    }
};
 console.log(regularUser.fullname.userfullname.firstname);
 const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj4 = {5: "a", 6: "b"}
const obj3 = Object.assign({}, obj1, obj2, obj4)//merging objects
console.log(obj3)
const obj5 = {...obj1, ...obj2} //merging objects
console.log(obj5); //merging objects
const users = [
    {
        id: 1,
        email: "hzgmail.com"
    },
    {
        id: 1,
        email: "z@gmail.com"
    },
    {
        id: 1,
        email: "z@gmail.com"
    },
]// creating objects in arrays

console.log(users[1].email)
 console.log(chatgptuser);

 console.log(Object.keys(chatgptuser));
console.log(Object.values(chatgptuser));
 console.log(Object.entries(chatgptuser));

 console.log(chatgptuser.hasOwnProperty('isLoggedIn'));//checks if object has following keys
//  Object de-structure and JSON API intro 
const course = {
    coursename: "js",
    price: "999",
    courseInstructor: "zain"
}

// course.courseInstructor

const {courseInstructor: instructor} = course

// console.log(courseInstructor);
console.log(instructor);

// {
//     "name": "zain",
//     "coursename": "js",
//     "price": "free"
// }

[
    {},
    {},
    {}
]

/* NOTES object destructure and api
1️⃣ Objects Basics
const obj = {
  key: "value",
  age: 16,
  "full name": "Zain Ahmed",
};


Access properties: obj.key or obj["full name"]

Add property: obj.newProp = "hello"

Delete property: delete obj.key

Check property: obj.hasOwnProperty("key")

2️⃣ Symbols in Objects
const mySym = Symbol("id");
const user = { [mySym]: "secret" };

// Access
const symbols = Object.getOwnPropertySymbols(user);
const secret = user[symbols[0]];


Symbols are unique keys, cannot access with dot notation.

3️⃣ Object Destructuring
const user = { name: "Zain", age: 16 };

// Basic
const { name, age } = user;

// Renaming
const { name: username } = user;

// Default values
const { email = "default@gmail.com" } = user;

4️⃣ Nested Object Destructuring
const student = { profile: { firstName: "Zain", lastName: "Mughal" } };
const { profile: { firstName: fname, lastName: lname } } = student;

5️⃣ Array Destructuring
const arr = [10, 20, 30];
const [a, b, c] = arr;

// Skip values
const [first,,third] = arr;

// Default value
const [x, y = 100] = [10];

6️⃣ Arrays inside Objects
const obj = { books: [ {title:"JS"}, {title:"CSS"} ] };
const { books } = obj;
const [ { title: firstBook }, { title: secondBook } ] = books;

7️⃣ Nested + Array + Renaming + Default 
const event = {
  title: "JS Workshop",
  attendees: [
    { name: "Ali", role: "Speaker" },
    { name: "Sara", role: "Participant" },
    { name: "Zain" }
  ],
  location: { city: "Karachi", country: "Pakistan" }
};

const { 
  title, 
  attendees: [
    { name: speakerName }, 
    { role: participantRole }, 
    { role: thirdRole = "Guest" }
  ], 
  location: { city: town, country } 
} = event;

8️⃣ Object Methods

Object.keys(obj) → array of keys

Object.values(obj) → array of values

Object.entries(obj) → array of [key, value] pairs

Object.assign(target, source1, source2) → merge objects

{ ...obj1, ...obj2 } → spread operator to merge objects

✅ Tips:

Use : for renaming, = for default values.

Symbols need bracket notation or Object.getOwnPropertySymbols.

Nested destructuring follows the exact object/array structure.

Array destructuring is positional — order matters.
*/
    


