console.log("js connected");

    //   const user = {
    //     name : "zain",
    //     age : 16,
    //     welcomemessage : function (){
    //         console.log(`${this.name} , welcome to the website`)
    //         console.log(this)
    //     }
        
    //   }
    //   user.welcomemessage()

    //   user.name = "sam"
    //    user.welcomemessage()
    //    console.log(this)

    //    function one () {
    //     let user =  "zain"
    //     console.log(this.user)
    //    }
    //    one()
       const arrow = () => {
        name = "zain"
        age = 16
        console.log(this)
       }
       arrow()

    //    const addition =  (num1 , num2) =>{
    //     return num1 + num2
    //     
    //    }
    //   console.log( addition(2 , 54))
    //   const addition =  (num1 , num2) => num1 + num2 (implicit return)
    //    console.log( addition(2 , 54))
     const addition =  (num1 , num2) => (num1 + num2)
       console.log( addition(2 , 54))
    


