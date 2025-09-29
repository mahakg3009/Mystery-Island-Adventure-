// import React from 'react'

// const Child = ({greet,name,age,mobile}) => {
//   return (
//     <div>
//       <h1>This is Child Component</h1>
//       <h1>Name:{name}</h1>
//       <h1>Age:{age}</h1>
//       <h1>Mobile:{mobile}</h1>
//       <button onClick={greet}>Child Button</button>
//     </div>
//   )
// }

// export default Child

import React from 'react'

const Child = ({greet,name,age}) => {
  return (
    <div>
      <h1>This is child</h1>
      <h1>Name:{name}</h1>
      <h1>Age:{age}</h1>
      <button onClick={greet}>Child Button</button>
    </div>
  )
}

export default Child

