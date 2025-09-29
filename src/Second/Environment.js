import React, { useState } from 'react'

const Environment = () => {
    const api=process.env.REACT_APP_API_KEY;
    const authApi=process.env.REACT_APP_AUTH_API_KEY;
    const dark=process.env.REACT_APP_THEME;
    const [col,setCol]=useState(false);
    const handleCol=()=>{
        setCol(!col)
    }
  return (
    <div
    style={{backgroundColor:col? "red":"yellow",
        color:col? "yellow":"red"
    }}>
      <h1>Environmental Variable</h1>
      <p>API URL:{api}</p>
      <p>Auth API URL:{authApi}</p>
      <p>Theme:</p>
      <button onClick={handleCol}>THEME CHANGE</button>
    </div>

  )
}

export default Environment
