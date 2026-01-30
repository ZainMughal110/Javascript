console.log(`js connected`);

const insert = document.getElementById('insert');
const heading = document.querySelector('h3');
window.addEventListener('keyup' , (e) => {
    heading.remove()
        insert.innerHTML = `
               <table border="2">
 
  <thead>
    <tr>
      <th>Key</th>
      <th>Key Code</th>
      <th>Code</th>

    </tr>
  </thead>
  <tbody>
    <tr>
   
      <td> ${e.key === ' ' ? 'Space' : e.key}</td>
      <td>${e.keyCode}</td>
      <td>${e.code}</td>

    </tr>

    
  </tbody>
</table> `
    }

)