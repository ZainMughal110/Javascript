console.log(`js connected`);

const requesturl = 'https://api.github.com/users/hiteshchoudhary'
const xhr = new XMLHttpRequest();
xhr.open('GET' , requesturl)
xhr.onreadystatechange = () => {
        console.log(xhr.readyState);
        if (xhr.readyState === 4) {
 const data = JSON.parse(xhr.responseText);

            console.log(typeof data);
            console.log(data.followers);
        }


}

xhr.send()