//important (PBA 1)
import React, { useState } from 'react'

const Form = () => {
    const [user,setUser]=useState("");
    const [password,setPassword]=useState("");
    const handleSubmit=()=>{
        alert(`Name:${user}
            Password:${password}`)
    }
  return (
    <>
    <style>
    {`
      .container {
      background-color: red;
      text-align: center;
      padding: 10px;
      }
      `
      }
    </style>
    <form onSubmit={handleSubmit}>
      <div className='container'>
    {/* <div style={{backgroundColor:"brown",textAlign:"center",padding:"100px",borderRadius:"100px"}}>  */}
      {/* inline css */}
        <label htmlFor='name'>UserName:</label>
      <input type="text" placeholder='Enter your name'
      value={user}
      onChange={(e)=>setUser(e.target.value)}/>
      <label htmlFor='pass'>Password:</label>
      <input type="text" placeholder='Enter your password'
      value={password}
      onChange={(e)=>setPassword(e.target.value)}/>
      <button type="submit">Submit</button>
      
    </div>
    </form>
    </>
  )
}

export default Form
