//switch syntax
// switch(key){
//     case value:
//     break;
//     default:
//         break;
// }

const month = "mar";

switch(month){
    case "jan":
        console.log(`Month is January`)
          break;
    case "feb":
        console.log(`Month is February`)
          break;
    case "mar":
        console.log(`Month is March`)
        break; // if we dont use break then code will run till end except default
        default : console.log(`Month is unknown`)
        break;
}

