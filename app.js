async function getfact(){
    // we can fetch 2 things first the api the second is requestion method 
    let response= await fetch('https://meowfacts.herokuapp.com/'); // it is a method to make a api request 
    // if we donot specify the request method then it default fetches the get method  
    //fetch is not a part of java script. setTimeout is also not the part of javascript
    //await-> it will not move to the next line it will wait untill it gets the response
    //console.log(response)
    let finalresponse=await response.json();
    document.getElementById('box').innerText=finalresponse.data[0]
    console.log(finalresponse.data[0]);
}