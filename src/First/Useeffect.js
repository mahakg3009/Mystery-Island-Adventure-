import React, { useEffect, useState } from 'react'

const Useeffect = () => {
    const [count,setCount]=useState(0);

     useEffect(() => { //INTITALIZATION(didmount)
      console.log("Initialization successful");
     }, []) //only once the process will get executed

     useEffect(() => { //update (didupadte)
       if(count>0){     //only after 0 is updased then this will get executed
               console.log("Value updated successfully",count)
          }      
     }, [count]) //with dependency 

     useEffect(() => { //remove (willunmount)
       return () => {
        console.log("Element is removed");
       }
     }, []) //without dependency 
     
     
     
  return (
    <div>
      <h1>{count}
      </h1>
      <button onClick={()=>{setCount(count+1)}}>Increment</button>
    </div>
  )
}

export default Useeffect







