const searchInput = document.getElementById("search");
const resultDiv = document.getElementById("result");
function debounce(func, delay) {
    let timeout;

    return function() {
        clearTimeout(timeout);

        timeout = setTimeout(() => {
            func();
        }, delay);
    };
}

async function fetchuser() {
    try {
        const response = await fetch("https://randomuser.me/api/");

            if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        
        const data = await response.json();
        console.log(data)

        const user = data.results[0]
        console.log(user)
        resultDiv.innerHTML = `
          <h3>${user.name.first} ${user.name.last}</h3>
            <p>${user.email}</p>
            <img src="${user.picture.medium}">
         `;
    } catch (error) {
        console.log(`Error : ${error}`)
    }
}
const debouncedFetch = debounce(fetchuser, 500);
searchInput.addEventListener("input", debouncedFetch);

// const searchInput = document.getElementById("search");
// const resultDiv = document.getElementById("result");

// function debounce(func, delay) {
//     let timeout;

//     return function () {
//         clearTimeout(timeout);
//         timeout = setTimeout(() => {
//             func();
//         }, delay);
//     };
// }

// async function fetchUser() {
//     try {
//         const response = await fetch("https://randomuser.me/api/");

//         if (!response.ok) {
//             throw new Error("Network response was not ok");
//         }

//         const data = await response.json();
//         const user = data.results[0];

//         resultDiv.innerHTML = `
//             <h3>${user.name.first} ${user.name.last}</h3>
//             <p>${user.email}</p>
//             <img src="${user.picture.medium}">
//         `;

//     } catch (error) {
//         resultDiv.innerHTML = `<p style="color:red;">Something went wrong!</p>`;
//         console.log("Error:", error);
//     }
// }

// const debouncedFetch = debounce(fetchUser, 500);

// searchInput.addEventListener("input", debouncedFetch);
