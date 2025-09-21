//props
//state
// Events
//[Conditional rendering]
// Api:url:https://jsonplaceholder.typicode.com/photos
//just write a simple fetch with json conversion
//wrap the data loading component under suspence

fetch("https://jsonplaceholder.typicode.com/photos")
.then(res=>res.json())
.then(data=console.log(data));


const loadData =async()=>{
    const res=await fetch('https://jsonplaceholder.typicode.com/photos');
    const data= res.json();
    return data;
}