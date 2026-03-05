// const response = await fetch("https://jsonplaceholder.typicode.com/posts");
// console.log(response.status); // e.g., 201



console.log(`js connected`);
const sendpost = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",   // header tells server that what type of file is sent , in this case its json
        },
        body: JSON.stringify({
          title: "Hello",
          body: "Learning async fetch", // this is data we are sending
          userId: 1,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);   // when this block runs it creates an Error obj it has an object with {name: Error , message:HTTP error! status: 404} then transfers it to catch
    }

    const data = await response.json();
    console.log(data);
    console.log("post successful");
  } 
  
  
  
  catch (error) {
    console.error("post not successful:", error.message); // gets object from if block and then names it error  and accesses its message key
  }
};

sendpost();






