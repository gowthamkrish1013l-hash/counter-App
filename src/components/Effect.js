import  {useEffect, useState} from 'react'

function Effect() {
    const[name, setName]= useState(' ');

    useEffect(()=>{
        const saved = localStorage.getItem('name');
        if(saved) setName(saved)
    },[]


)
    const handleChange = (e) =>{
        setName(e.target.value);
       localStorage.setItem('name', e.target.value);
    }

  return (
    <div>
      <input type='text' placeholder='Enter your name' value={name} onChange={handleChange} />
      <p>Hello,{name ||'Stranger'}</p>
    </div>
  )
}

export default Effect
