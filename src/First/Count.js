// //important (PBA 1)
// import React, { useState } from 'react'

// const Count = () => {
//    const [state,setState]=useState(0);
//    const [maha,setMaha]=useState("Maha KG")
//    const [mahakg,setMahakg]=useState(false)

//    const handleIncrement=()=>{
//         setState(state+1);
//    }
//    const handleDecrement=()=>{
//         setState(state-1);
//    }
//    const handleName=()=>{
//        setMaha("Mahalakshmi Krishnan");
//    }
//   return (
//     <div>
//       <h1>{state}</h1>
//       <h1>{maha}</h1>
//       <h1>{mahakg}</h1>
//       <button onClick={handleIncrement}>Increment</button>
//       <button onClick={handleDecrement}>Decrement</button>
//       <button onClick={handleName}>Change Name</button>
//       <button onClick={()=>setMahakg((!mahakg)?"ON":"OFF")}>button</button>
//     </div>
//   )
// }

// export default Count


import React, { useState } from 'react'

const Count = () => {
    const [state,setState]=useState(0);
    const [maha,setMaha]=useState("Maha")
    const [on,setOn]=useState(false)

    const handleIncrement=()=>{
      setState(state+1);
    }
    const handleDecrement=()=>{
      setState(state-1);
    }
    const handleName=()=>{
      setMaha("Lakshmi");
    }

  return (
    <div>
      <h1>{state}</h1>
      <h1>{maha}</h1>
      <h1>{on}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleName}>Change Name</button>
      <button onClick={()=>setOn((!on)?"ON":"OFF")}>Button</button>
    </div>
  )
}

export default Count
