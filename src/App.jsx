import Api from './Api';
import Batsman from './Batsman';
import Counter from'./Counter';
import Friends from'./Friends'
import './App.css'
import { Suspense } from 'react';

const fetchusers=fetch('https://jsonplaceholder.typicode.com/users').then(res=>res.json())
const fetchFriends=async()=>{
  const res= await fetch("https://jsonplaceholder.typicode.com/users")
    return res.json();
}




function App() {
  const friendsPromise=fetchFriends();

function handleclick(){
  alert(' Tip dau a sara ki ballage na🫦')
}
//nicher line er const diya j korlam ata arrow function
      const handleclick3=() =>{
       alert('Guta dili k 🤬')
           }
//handleAdd5 er jai ga te ekta peramitter pathano lagbe
           const handleAdd5=(num)=> {
            const newNum =num+5;
            alert(newNum)
           }

  return (
    <>
  
      <h1>Vite + React</h1>
      <Suspense fallback={<h3>Loading....</h3>}><Api fetchusers ={fetchusers}></Api>   </Suspense>
      <Suspense fallback={<h3>Friends are not real</h3>}>
<Friends friendsPromise={friendsPromise}></Friends>
      </Suspense>
     
<Batsman/>
<Counter/>

     {/* <button onClick="handleclick()" >click Me</button> */}
     <button onClick={handleclick}>Tip De 🫦</button><br />
    <button onClick={handleclick3}>Guta de😒</button>
    <button onClick={() => alert ('ki re vhai mana korlam na 🤨')}>Uff dont click😓</button><br />
    <button onClick={()=> handleAdd5(10)}> click me</button>
    </>
  )
}

export default App
