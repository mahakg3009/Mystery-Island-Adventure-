import React, {  useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom';

const Logintask = () => {
  // useNavigate=useNavigate();
    const [user,setUser]=useState("");
        const [password,setPassword]=useState("");
        const [Message,setMessage]=useState("");
        const email="maha@gmail.com";
        const pass="123456";

        const handleSubmit=(e)=>{
          e.preventDefault();
          setMessage("Loading....");
          if(email===(user) && pass===(password)){
            setTimeout(()=>{
                setMessage("Login successful");
            } , 3000);
          }else{
            setTimeout(()=>{
                setMessage("Login Failed");
            },3000);
    }}
    // const handleNavigation=()=>{
    //   Navigate("/registration");
    // }
    
  return (
      <>
    <style>
    {`
      .container {
      background-color:darkblue;
      text-align:center;
      padding:200px;
      }
      `}
      {/* internal css */}
    </style>
    <div className='container'>
        <form onSubmit={handleSubmit}>
        <label>Username:</label>
        <input type="type" placeholder='Enter username' value={user}
        onChange={(e)=>setUser(e.target.value)}/><br/>
        <label>Password:</label>
        <input type="text" placeholder='Enter your password' value={password}
        onChange={(e)=>setPassword(e.target.value)}/><br/>
        <button type="submit">Submit</button>
        {Message && <p style={{color:"red"}}>{Message}</p>}
      </form>
      {/* <button onClick={handleNavigation}>Registration page</button> */}
      
    </div>
    </>
  )
}

export default Logintask;
