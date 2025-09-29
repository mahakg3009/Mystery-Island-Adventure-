import React, { useRef, useState } from 'react'

const Timer = () => {
    const [second,setSecond]=useState(0);
    const [minute,setMinute]=useState(0);
    const [hours,setHours]=useState(0);
    const TimeRef=useRef(null); //used for storing the process in browser only

const handleStart=()=>{
   TimeRef.current = setInterval(()=>{ //current will store current data(manage current value)
       setSecond((current)=> current+1); //global function 
    }, 1000); //it will get executed multiple times
     
   TimeRef.current = setInterval(()=>{ //current will store current data(manage current value)
       setMinute((current)=> current+1); //global function 
    }, 60000); //it will get executed multiple times

   TimeRef.current = setInterval(()=>{ //current will store current data(manage current value)
       setHours((current)=> current+1); //global function 
    }, 3600000); //it will get executed multiple times
     
     
}
const handleStop=()=>{
       clearInterval( TimeRef.current ); //this process will stop
       
}
const handleReset=()=>{
       setSecond(0); // to set the time to 0 again
}
  return (
    <div>
        <h1>{hours}:{minute}:{second}</h1>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  )
}

export default Timer
