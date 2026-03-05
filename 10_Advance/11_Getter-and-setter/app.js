class User {
    constructor(email, password){
        this.email = email;
        this.password = password
    }

    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email = value
    }

    get password(){
        return `${this._password}123`
    }

    set password(value){
        this._password = value
    }
}

const user1 = new User("zain@email", "abc")
console.log(user1.email);