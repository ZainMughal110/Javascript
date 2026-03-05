const title = document.getElementById('title');
const author = document.getElementById('author');
const year = document.getElementById('year');
const bookList = document.getElementById('book-list');
const btn = document.querySelector('.btn');


btn.addEventListener('click', function (e) {
  e.preventDefault();
  if(title.value === ''){
alert('Enter a valid title')
  }
  else if(author.value === ''){
    alert('Enter a valid author name')

  }
  else if(year.value === '' || isNaN(year.value) || year.value <= 0){
    alert('Enter a valid Year')

  }
  else{
   const row = document.createElement('section');

const titleDiv = document.createElement('div');
titleDiv.textContent = title.value;

const authorDiv = document.createElement('div');
authorDiv.textContent = author.value;

const yearDiv = document.createElement('div');
yearDiv.textContent = year.value;

const editBtn = document.createElement('button');
editBtn.textContent = 'Edit';

const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Delete';
bookList.appendChild(row);
row.appendChild(titleDiv);
row.appendChild(authorDiv);
row.appendChild(yearDiv);
row.appendChild(editBtn);
row.appendChild(deleteBtn);
deleteBtn.addEventListener('click' , function () {
    row.remove()
})
editBtn.addEventListener('click' , function () {
 title.value = titleDiv.textContent
  author.value = authorDiv.textContent
   year.value = yearDiv.textContent
       row.remove();

})



    
    title.value = ''
    author.value = ''
    year.value = ''   
  }


});
