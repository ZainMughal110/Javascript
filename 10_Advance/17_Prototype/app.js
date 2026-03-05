console.log(`js connected`);
const heroes = ['thor' , 'spiderman']


let heropower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spiderman's power is ${this.spiderman}`);
    }
}

Object.prototype.User = function() {
    console.log('User is present in all objects')
}



Array.prototype.sayhello = function(){
    console.log(`User says hello`);
}

heropower.User()

heroes.sayhello()
heroes.User()
// heropower.sayhello() error because sayhello() is in array not in object
const User = {
    name: "zain",
    email: "zain@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
}

Object.setPrototypeOf(TeachingSupport, Teacher)
//TeachingSupport → Teacher → Object → null
console.log(TeachingSupport.makeVideo) // true
console.log(TeachingSupport.isAvailable) // false

/*This line makes Teacher the prototype of TeachingSupport. Object.setPrototypeOf(TeachingSupport, Teacher)

Prototype = the object that another object “borrows” properties from if it doesn’t have them itself.

After this line:

TeachingSupport.isAvailable → comes from itself (false)

TeachingSupport.makeVideo → comes from Teacher because it doesn’t exist on TeachingSupport*/ 


let anotherUsername = "Zain       "
String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is: ${this.trim().length}`);
}
anotherUsername.trueLength()