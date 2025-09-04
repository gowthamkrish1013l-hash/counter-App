import React, { useState } from 'react'

function Counter() {
    const[count, setCount] = useState(0);

    // const increment= () =>{
    //     setCount (count + 1);
    // };
    //   const decrement= () =>{
    //     if(count > 0){
    //     setCount (count - 1);
    //     }
    // }

  return (
    <div display='flex'>
      <from>
      <h1> COUNT:{count} </h1>
      <button onClick={() =>setCount (count + 1)}>INCREMENT</button>
      <button onClick={() =>{if(count > 0){    setCount (count - 1); }}}>decrement</button>
      </from>
    </div>
  )
}

export default Counter;
