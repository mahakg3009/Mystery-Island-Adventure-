import React, { useState } from 'react'

const Useinput = (name="") => {
    
    const [custome,setCustome]=useState(name);

    const handleChange=(e)=>{
      setCustome(e.target.custome)
    }
    const Reset=()=>{
        setCustome(name)
    }  
    return (
    <div>
       data,
        handleChange,
        Reset
    </div>
  )
}

export default Useinput
