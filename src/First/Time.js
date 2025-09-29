// //important
// import React, { useState } from 'react'

// const Time = () => {

//    // const handleotp=()=>{
//      //   clearTimeout(time);
//        // alert(`OTP is verified!`);
//     //}
//     //const time=setTimeout(() => {
//       //  console.log("OTP experied!");
//     //}, 8000);
//     const [data,setData]=useState("")
//   return (
//     <div>
//       <input type="text" placeholder='Enter the Name' 
//       onBlur={()=>{console.log("This is not Focus input")}}
//       onFocus={()=>{console.log("Focus the Input")}}  
//       value={data}
//       onChange={(e)=>setData(e.target.value)}>
//       </input>
//      {/* <button onClick={handleotp}>Click</button> */}
//      <p>{data}</p>
//     </div>
//   )
// }

// export default Time


import React, { useState } from 'react'

const Time = () => {

  const handleotp=()=>{
    clearTimeout(time);
    alert(`OTP is verified`);
  }

  const time=setTimeout(()=>{
    console.log("Otp verification  failed");
  } , 80000);
  // const [data,setData]=useState("")
  return (
    <div>
      <input type="text" placeholder='Enter your name' >
      </input>
      <button onClick={handleotp}>Button</button>
  {/* //     <input type="text" placeholder='Enter your name'
  //     onBlur={()=>{console.log("This is blur")}}
  //     onFocus={()=>{console.log("This is focus")}}
  //     value={data}
  //     onChange={(e)=>setData(e.target.value)}>
  //       </input>
  //       <p>{data}</p> */}

    </div>
  )
}

export default Time
