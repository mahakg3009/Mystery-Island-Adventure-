//important
import React, { useState } from 'react'
//import Reactlifecycle from './Reactlifecycle';
//import Useeffect from './Useeffect';
//import Themecontext from './Themecontext';
import Useeffect from './Useeffect';

const ControlComponent = () => {
    const [taggle,setTaggle]=useState(false);
  return (
    <div>
      <button onClick={()=>setTaggle(!taggle)}>
        {taggle ? "ON":"OFF"} 
      </button>
          {taggle && <Useeffect/>}  
          {/* if taggle is true then dom is created then reactlifecycle is executed , if false then reactlifecycle willunmount will get executed   */}
          {/* //will show if the data is in dom or not  */} 
    </div>
  )
}

export default ControlComponent
      