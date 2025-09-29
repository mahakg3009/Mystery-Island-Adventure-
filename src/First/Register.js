//important
import React, { useState } from 'react'

const Register = () => {
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [emailerror,setEmailerror]=useState("");
    const [passerror,setPasserror]=useState("");
    const [message,setMessage]=useState("");

    const emailcheck=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const handleSubmit=(e)=>{
        e.preventDefault();
        setMessage("");
            setEmailerror("");
            setPasserror("");
        if(!email && !password){
            setMessage("Form is Empty");
        }else if(!emailcheck.test(email)){ //to test the emailcheck like @gmail.com
             setEmailerror("Enter valid email");
        }else if(passerror.length<=8){ //password char is eq or more than 8
            setPasserror("Password must be more than 8 characters");
        }else{
            
            alert(`Registration is successful:${email} and ${password}`);
        } 
    }

  return (
    <>
    <style>
    {`
      .container {
      background-color:red;
      text-align:center;
      padding:10px;
      }
      `}
      {/* internal css */}
    </style>
    <div className='container'>
        <h1>Registration Form</h1>
        <form onSubmit={handleSubmit}>
      <label>Email:</label>
      {emailerror && <p style={{color:"red"}}>{emailerror}</p>}
      <input type="text" placeholder='Enter your Email' value={email}
      onChange={(e)=>setEmail(e.target.value)}/><br/>
      {passerror && <p style={{color:"red"}}>{passerror}</p>}
      <input type="text" placeholder='Enter your password' value={password}
      onChange={(e)=>setPassword(e.target.value)}/>
      
      {message && <p style={{color:"red"}}>{message}</p>}
      <button type="submit">Submit</button>
      </form>
    </div>
    </>
  )
}

export default Register
