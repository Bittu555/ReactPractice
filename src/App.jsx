import React, { useState } from 'react'

function App() {
  var [value,setValue]=useState(0);
  const add =()=>{
    setValue(value  +1)
  }
   const sub =()=>{
    setValue(value -1)
  }

  return (
    <div>
   <h1>{value}</h1>
   <button class="text-white bg-blue-500 m-2 px-2 py-2 rounded"onClick={add}>increment</button> 
<button class="text-white bg-red-500 m-2 px-2 py-2 "onClick={sub}>decrement</button>
</div>  

  )
}
export default App

