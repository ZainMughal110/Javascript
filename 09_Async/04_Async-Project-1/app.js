console.log(`js connected`);
// setTimeout(function(){
//     console.log(`Zain`);
    
// }, 2000)

// const saymyname = function(){
//     console.log(`Zain`);
// }


// setTimeout(saymyname , 2000);

const stop =  document.querySelector('#stop')
const changeMe = function(){
           document.querySelector('h1').innerHTML = "best JS series"
}


const timer = setTimeout(changeMe , 2000);

stop.addEventListener('click', function(){
        clearTimeout(timer)
        console.log("STOPPED")
    })

