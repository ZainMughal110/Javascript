console.log("js connected");

        // date and time
        let myDate = new Date() // date is a built in object in javascript
        console.log(myDate);
         console.log(myDate.toString());//When you use console.log(myDate), JavaScript automatically turns the date into a string, just like myDate.toString(). That’s why both show the same result.

         console.log(myDate.toDateString());// gives only date part
         console.log(myDate.toLocaleString());
         console.log(typeof myDate);
let myCreatedDate = new Date(2023, 0, 23)// months start from 0 to 11 and days from 0 to 6 where 0 is sunday and days start from 1
console.log(myCreatedDate)
 let myCreatedDate1 = new Date(2023, 0, 23, 5, 3) // 5 , 3 menas 5:03 AM
 console.log(myCreatedDate1)
let myCreatedDate2 = new Date("2023-01-14") //yyyy/mm/dd
console.log(myCreatedDate2)
let myCreatedDate3 = new Date("01-14-2023")//dd/mm/yyyy
console.log(myCreatedDate3)
    


