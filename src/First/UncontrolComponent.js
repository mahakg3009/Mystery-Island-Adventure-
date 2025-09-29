//important (PBA 1)
import React, { useRef } from 'react'

const UncontrolComponent = () => {
    const UserRef=useRef(null);
    const PassRef=useRef(null);
    const handleSubmit=()=>{
        alert(`${UserRef.current.value} and ${PassRef.current.value}`)
    }
  return (
    <form onSubmit={handleSubmit}>
    <div>
        <input type="text" ref={UserRef} id='email' placeholder='Enter your Name'></input>
         <input type="text" ref={PassRef} id='pass' placeholder='Enter your Password'></input>
         <button type="submit">Submit</button>

      
    </div> 
    </form>
  )
}

export default UncontrolComponent
