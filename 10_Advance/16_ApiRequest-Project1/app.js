const button = document.querySelector('.button1');
const name = document.querySelector('.user-name');
const followers = document.querySelector('.user-data1');
const userlocation = document.querySelector('.user-data2');
const profile = document.querySelector('.user-profile');



button.addEventListener('click' ,  function(){
    const xhr = new XMLHttpRequest();
const requesturl = 'https://api.github.com/users/hiteshchoudhary';
xhr.open("GET" , requesturl)
xhr.onreadystatechange = () => {
        console.log(xhr.readyState)
        if(xhr.readyState === 4){
                
const data = JSON.parse(xhr.responseText)
console.log(typeof data);
name.innerHTML = data.name
followers.innerHTML = `Followers : ${data.followers}`
userlocation.innerHTML = `Location : ${data.location}`
        profile.setAttribute('src' , data.avatar_url)
        }
}
xhr.send()    
})
