import React, { useState } from 'react'
//const reducer 
const Qsone = () => {
    const [input,setInput]=useState("");
    const [update,setUpdate]=useState([]);
    const [edit,setEdit]=useState(null);
    //const [state,dispatch] =useReducer(reducer,"Sunday");
     const handleSubmit=(e)=>{
        e.preventDefault();

        if(edit!==null){
            setUpdate(update.map((amount)=>(amount===edit?input:amount)));
            setEdit[null];
        }else{
            setUpdate([...update,input]);
        } 
        setInput("");
     }

     const Delete=(value)=>{
        setUpdate(update.filter((amount)=>amount!==value))
     }
     const Update=(value)=>{
        setInput(value);
        setEdit(value);
     }
     const totalAmount = update.reduce((sum, amount) => sum + amount, 0);
//const totalAmount = update.reduce((sum, amount) => sum + amount, 0);

// const totalAmount = questions.reduce((sum, q) => sum + q.amount, 0);
     
  return (
    <>
    <div>
      <form onSubmit={handleSubmit}>
         <input type="text" placeholder='Enter the amount' 
         value={input} onChange={(e)=>setInput(e.target.value)}/>
         <button onClick={handleSubmit}>Add the amount</button>
      </form>
    </div>
    <div>
        <ol>{
        update.map((value,index)=>(
        <li key={index}>{value}
        <button onClick={()=>Update(value)}>Edit</button>
        <button onClick={()=>Delete(value)}>Delete</button>
            </li>
        ))
    }
    </ol>
    </div>
     // <h3>Total Amount: ₹{totalAmount}</h3>
      </>
  )
}

export default Qsone
