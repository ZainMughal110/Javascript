function User (email , password){
this._email = email
this._password = password
}

    Object.defineProperty(this, 'email', {
        get: function(){
            return this._email.toUpperCase()
        },
        set: function(value){
            this._email = value
        }
    })
    Object.defineProperty(this, 'password', {
        get: function(){
            return this._password.toUpperCase()
        },
        set: function(value){
            this._password = value
        }
    })


const user1 = new User("user1@email.com", "chai")

console.log(user1.email);



// Concepts & Flow

// Where values are stored

// Real stored values → _email and _password.

// email and password don’t store anything themselves. They are accessor properties created using Object.defineProperty.

// Setter (set)

// Syntax inside defineProperty:

// set: function(value) { this._email = value }


// value = whatever you assign to chai.email:

// user1.email = "user1@email.com"; 


// Stores it in _email.

// Getter (get)

// Syntax inside defineProperty:

// get: function() { return this._email.toUpperCase() }


// Returns a modified version of _email.

// Called automatically when you do chai.email.

// Direct access

// _email is directly accessible:

// console.log(user1_email); // "user1@email.com"

