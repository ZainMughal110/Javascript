class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
    static createId(){
        return `123`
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
//Teacher1.createId()// not works

//static methods are NOT inherited by objects (instances)
//Static methods ARE inherited by child CLASSES,
//but NOT by objects made from those classes.
console.log(Teacher.createId()); //works caue teacher is a child class of user

