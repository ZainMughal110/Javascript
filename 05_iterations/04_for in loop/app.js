// const myObject = {
//     js: 'javascript',
//     cpp: 'C++',
//     rb: "ruby",
//     swift: "swift by apple"
// }

// for (const key in myObject) {
//    console.log(`${key} short cut is used for ${myObject[key]}`)
    
// }

const programming = ["js", "rb", "py", "java", "cpp"]

for (const key in programming) {
    console.log(key);
} // arays have keys as numbers starting from 0 ( also the reason why object were made because we can set keys in object )

// const map = new Map()
// map.set('IN', "India")
// map.set('USA', "United States of America")
// map.set('Fr', "France")
// map.set('IN', "India")

// for (const key in map) {
//     console.log(key);
// } this loop not works on map