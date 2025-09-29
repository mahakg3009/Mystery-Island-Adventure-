import React, { useState } from 'react'

const Registrationpage = () => {
      const[nickname,setNickname]=useState("");
      const [nicknameerror,setNicknameerror]=useState("");
      const[dob,setDob]=useState("");
      const [doberror,setDoberror]=useState("");
      const[gender,setGender]=useState("");
      const [gendererror,setGendererror]=useState("");
      const [email,setEmail]=useState("");
      const [emailerror,setEmailerror]=useState("");
      const [password,setPassword]=useState("");
      const [passworderror,setPassworderror]=useState("");
      const [confirmpassword,setConfirmpassword]=useState("");
      const [confirmpassworderror,setConfirmpassworderror]=useState("");
      const [message,setMessage]=useState("");

       const emailcheck=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

      const handleSubmit=(e)=>{
         e.preventDefault();
         setNicknameerror("");
         setNickname("");
         setDoberror("");
         setGendererror("");
         setEmailerror("");
         setPassworderror("");
         setConfirmpassworderror("");
         setMessage("");
         if (!nickname.trim()) {
         setNicknameerror("Nickname is required");
  }
         if(!email.trim()){
          setEmailerror("Email is required");
         }else if(!emailcheck.test(email)){ 
             setEmailerror("Enter valid email");
      }
      if(!dob){
          setDoberror("Date of Birth is required");
      }
      if(!gender){
          setGendererror("Gender is required");
      }
          if(!email.trim()){
          setEmailerror("Email is required");
         }else if(!emailcheck.test(email)){ 
             setEmailerror("Enter valid email");
      }
      if(!password){
          setPassworderror("Password is required");
      }else if(passworderror.length<=8){ 
            setPassworderror("Password must be more than 8 characters");
        }
       if(!confirmpassword){
          setConfirmpassworderror("Confirm Password is required");
      }else if(confirmpassword !== password){
            setConfirmpassworderror("Enter the correct password");
        }else{
          alert(`Registration is successful:${email} and ${password}`);
        } 
      }
  return (
       <>
    <style>
    {`
      .container {
      background-color:lightpink;
      text-align:center;
      padding:200px;
      }
      `}
      {/* internal css */}
    </style>
    <div className='container'>
        <h1>Registration Form</h1>
        <form onSubmit={handleSubmit}>
          <label>NickName:</label>
          {nicknameerror && <p style={{color:"red"}}>{nicknameerror}</p>}
          <input type="text" placeholder='Enter your nickname' value={nickname}
          onChange={(e)=>setNickname(e.target.value)}/><br/>
          <label>Date of Bith:</label>
          {doberror && <p style={{color:"red"}}>{doberror}</p>}
          <input type="date" placeholder='Enter your DOB' value={dob}
          onChange={(e)=>setDob(e.target.value)}/><br/>
          <label>Gender</label>
          {gendererror && <p style={{color:"red"}}>{gendererror}</p>}
  <select  value={gender} placeholder="ESelect your gender" onChange={(e) => setGender(e.target.value)}>
  <option value="">Select Gender</option>
  <option value="male">Male</option>
  <option value="female">Female</option>
  <option value="other">Other</option>
</select><br/>
      <label>Email:</label>
      {emailerror && <p style={{color:"red"}}>{emailerror}</p>}
      <input type="text" placeholder='Enter your Email' value={email}
      onChange={(e)=>setEmail(e.target.value)}/><br/>
      <label>Password:</label>
      {passworderror && <p style={{color:"red"}}>{passworderror}</p>}
      <input type="text" placeholder='Enter your password' value={password}
      onChange={(e)=>setPassword(e.target.value)}/><br/>
      <label> Confirm Password:</label>
      {confirmpassworderror && <p style={{color:"red"}}>{confirmpassworderror}</p>}
      <input type="text" placeholder='Enter your password' value={confirmpassword}
      onChange={(e)=>setConfirmpassword(e.target.value)}/><br/>
      
      {message && <p style={{color:"red"}}>{message}</p>}
      <button type="submit">Submit</button>
      </form>
    </div>
    </>
  )
}

export default Registrationpage
