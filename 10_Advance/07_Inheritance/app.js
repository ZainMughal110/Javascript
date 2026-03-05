class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}





class Teacher extends User{
    constructor(username, email, password){
        super(username)
        this.email = email
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}

const Teacher1 = new Teacher("Teacher1", "teacher1@teacher.com", "123")
Teacher1.addCourse()

Teacher1.logMe()
const User1 = new User("User1")

User1.logMe()

console.log(User1 instanceof User);