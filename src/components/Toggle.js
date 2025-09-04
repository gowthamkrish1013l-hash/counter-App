import React,{useState} from 'react'

function Toggle() {
    const[isDark, setDark] = useState(false);

  return (
    <div style={{
        backgroundColor: isDark? '#222':'#fff',
        color: isDark ? '#fff' : '#000',
        height:'100vh',
        textAlign:'center',
        paddingTop: 50,
         transition: 'all 0.1s ease',
    }}>
        <h3>{isDark?'Dark theme':'Light theme'}</h3>
      <button onClick={()=>setDark(!isDark)}  >TOGGLE THEME</button>
    </div>
  )
}

export default Toggle
