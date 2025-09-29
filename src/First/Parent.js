//  import React from 'react'
// import Child from './Child';
 
//  const Parent = () => {
//     const handleParent=()=>{
//         alert(`This is Parent`);
//     }
//     const handleChild=()=>{
//         alert(`This is Child`)
//     }
//    return (
//      <div>
//        <h1>This is Parent Component</h1>
//        <button onClick={handleParent}>Parent Button</button>
//        <Child greet={handleChild} name="Maha" age="19" mobile="1234567890"></Child>
//      </div>
//    )
//  }
 
//  export default Parent
 
import React from 'react'
import Child from './Child';

const Parent = () => {
  const handleParent=()=>{
    alert(`This is parent`);
  }
  const handleChild=()=>{
    alert(`This is Child`);
  }
  return (
    <div>
      <h1>This is parent component</h1>
      <button onClick={handleParent}>This is PARENT</button> 
      {/* no button */}
      <Child greet={handleChild} name="Maha" age="19"></Child>
      {/* no child component */}
    </div>
  )
}

export default Parent
