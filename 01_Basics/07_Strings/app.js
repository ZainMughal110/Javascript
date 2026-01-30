console.log("js connected");

        const name = "zain"
const repoCount = 50

// console.log(name + repoCount + " Value"); Not recommmended

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`); // recommended

const gameName = new String('zain-zm-com') // although string is primitive data type meaning its not an object but this is object it is stored in heap memory but behaves like stack memory changing refrence does NOT change orignal value

// console.log(gameName[0]);
// console.log(gameName.__proto__); //__proto__ gives us list of methods we can use like slice splice split etc


// console.log(gameName.length);
// console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('t'));

// const newString = gameName.substring(0, 4)
// console.log(newString);
 game = "Minecraft";
const newgame = game.slice(-8, 4);
console.log(newgame)
console.log(game)
/*const
Step 1: Original string

game = "Minecraft" → primitive string (immutable, stored in stack).


Step 2: .slice(start, end)

slice(start, end) → extracts part of the string without modifying the original.

start = -8 → negative index means: length + (-8).

"Minecraft".length = 9.

9 + (-8) = 1.

So start = index 1 (which is "i").


end = 4 → stops before index 4.


Step 3: Extracted substring

"Minecraft" indices:

M i n e c r a f t
0 1 2 3 4 5 6 7 8

Start at index 1 ("i") → stop before index 4 ("e").

That gives → "ine"


Step 4: Final result

newgame = "ine"
*/


// const newStringOne = "   zain   "
// console.log(newStringOne);
// console.log(newStringOne.trim()); //removes the spaces rom start and end in a value

 const url = "https://zain.com/zain%20mughal"

 console.log(url.replace('%20', '-')) // it will replace %20 in url with -

// console.log(url.includes('zain'))
let sentence = "My-name-is-Zain-Ahmed";
console.log(sentence.split('-'));
let country = "Pakistan";
let citizen = new String ('Zain');
console.log(`${citizen} lives in ${country}`);
console.log(citizen.__proto__);
console.log(citizen.bold());


    


