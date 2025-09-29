import React, { useState } from 'react'
import axios from 'axios';
const Api = () => {
    const [update,setUpdate]=useState([]);
    const [input,setInput]=useState("");
    
    

    const handleGet=()=>{
        axios.get("https://jsonplaceholder.typicode.com/users").then((result)=>{ //result and error can be changed
        // console.log(result.data[1].name);
        console.log(result.data);
        setUpdate([...result.data])
    }).catch((error)=>{
        console.log(error);
        
    })
}

const handlePost=(e)=>{
  axios.post("https://jsonplaceholder.typicode.com/users",{
  name:input,
  email:`${input}@gmail.com`
}).then((result)=>{ //result and error can be changed
        // console.log(result.data[1].name);
        console.log(...state , result.data);
        setInput("");
    }).catch((error)=>{
        console.log(error);
        
    })
}


       
// const Update=()=>{
//     if(array!==null){
//            setArray(update.map((data)=>(data===edit?array:data)));
           
//  }else{
//            setUpdate([...update,array]) 
//         }--
//         setArray("");
//     }
// const Remove=(value)=>{
//           setUpdate(update.filter((item)=>item!==value))
//     }
//     const Update=(value)=>{
//         setArray(value);
//         setEdit(value);
        

//     }

  return (
    <div>
      <button onClick={handleGet}>Get</button>
       <input  type='text' value = {inp} onChange={(e)=>setInp(e.target.value)}/>
      <button onClick={handlePost}>Post</button>
        <div  style={{display:'flex',justifyContent:'space-around'}}>

         <ul type='square'>
{
    update.map((value,index)=>(
<li key={index}>{value.email}
  
</li>
    ))
}
        </ul>
        </div>
        
    </div>
)
}

export default Api
