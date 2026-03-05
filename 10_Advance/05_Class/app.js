class User {
  constructor(username , email , password){
     this.username = username;
        this.email = email;
        this.password = password
  }

     encryptPassword(){
        return `${this.password}abc`
    }
    changeUsername(){
        return `${this.username.toUpperCase()}`
    }
}

const User1 = new User("user1", "user1@gmail.com", "123")
console.log(User1.encryptPassword());
console.log(User1.changeUsername());

//behind the scene the above method did this
/*function User(username, email, password){
    this.username = username;
    this.email = email;
    this.password = password
}

User.prototype.encryptPassword = function(){
    return `${this.password}abc`
}
User.prototype.changeUsername = function(){
    return `${this.username.toUpperCase()}`
}


consconst User1 = new User("user1", "user1@gmail.com", "123")
console.log(User1.encryptPassword());
console.log(User1.changeUsername());*/