import React, { useState } from 'react'

const Todolist = () => {
    const [input,setInput]=useState("");
    const [update,setUpdate]=useState([]);
    const [edit,setEdit]=useState(null);

    const handleSubmit=(e)=>{
        e.preventDefault();
    
        // if(input !== ""){
        //     setUpdate([...update,input]) //to copy the existing data + updated elements (pick and update)
        //     setInput("");
        // }
        if(edit!==null){
           setUpdate(update.map((item)=>(item===edit?input:item)));
           setEdit(null);
        }else{
           setUpdate([...update,input]) 
        }
        setInput("");
    }
        const Remove=(value)=>{
          setUpdate(update.filter((item)=>item!==value))
    }
    const Update=(value)=>{
        setInput(value);
        setEdit(value);
        

    }
  return (
    <>
    <div>
        <form onSubmit={handleSubmit}> 
            {/* to store the data */}
      <input type="text" placeholder='Enter the input' value={input}
      onChange={(e)=>setInput(e.target.value)}/> 
      {/* to store data */}
      <button type="submit">Add</button>
    
      </form>
    </div>
    <div>
        <ol>
            {
    update.map((value,index)=>( //to show dada one by one
                <li key={index}>{value}
                <button onClick={()=>Remove(value)}>Remove</button>
                <button onClick={()=>Update(value)}>Update</button></li>
))
        }
            </ol>
            </div>
            </>
  )
}

export default Todolist
