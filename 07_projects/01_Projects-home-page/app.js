console.log(`js connected`);
const projects = document.querySelectorAll('.projects')


projects.forEach(function(e){
    e.addEventListener('click' , function(e1){
        console.log(`hi`)
        if(e1.target.classList.contains('project-title')){
            console.log(`worked`);
               window.location.href = '../02_color%20switcher/index.html';

            
        }
        if(e1.target.classList.contains('project-title1')){
            console.log(`worked1`);
            window.location.href = '../03_BMI-calculator/index.html';
            
        }
        if(e1.target.classList.contains('project-title2')){
            console.log(`worked2`);
              window.location.href = '../04_Digital-clock/index.html';
            
        }
        if(e1.target.classList.contains('project-title3')){
            console.log(`worked3`);
            
        }
    })
})