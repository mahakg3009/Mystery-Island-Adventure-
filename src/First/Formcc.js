//IMPORTANT (PBA 1)
import React, { useState } from 'react'

const Formcc = () => {
    const [user,setUser]=useState("");
    const [error,setError]=useState("");
    
    const handleSubmit=(e)=>{
       // alert(user); //for popup message , in console it is backend
       e.preventDefault(); //to prevent refreshing of page
       if(!user){
        setError("UserName is Required") //frontend

       }
       else{
        setError(""); //updated the error as the input is given
        console.log(user)  
    }
  return (
    <form onSubmit={handleSubmit}> 
    <div>
      <label>UserName:</label>
      <input type="text" placeholder='Enter your name' value={user}
      onChange={(e)=>setUser(e.target.value)}/>
      {error && <p style={{color:"red"}}>{error}</p>} 
      <button type="submit">Submit</button>
    </div>
    </form>

  )
}

export default Formcc
