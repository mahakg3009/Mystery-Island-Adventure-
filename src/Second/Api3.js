import React,{useState} from 'react'
    import axios from 'axios'
const Api = () => {
    const [inp,setInp] = useState("")
    const [arr,setArr] = useState([])
  const  handleget = () =>{
 axios.get("https://jsonplaceholder.typicode.com/users").then((result)=>{
    // console.log(result.data)
    setArr([...result.data])

    // console.log(result.data[0].name)
 }).catch((failed)=>{
console.log(failed)
 })
  }
  const handlepost = () =>{
axios.post("https://jsonplaceholder.typicode.com/users").then((result)=>{
    setArr([...arr,{name:inp,email:${inp}@gmail.com}])
    setInp("")
    }).catch((failed)=>{
console.log(failed)
  })}
  const rem =(v) =>{
setArr(arr.filter((i)=>(i!==v)))
  }
   const handlePut = (d,v) =>{
  axios.put(https://jsonplaceholder.typicode.com/users/${d},{
  }).then((result)=>{
 setArr(arr.map((i)=>(i.id===d?{name:v,
email:${v}@gmail.com}:i)))
  }).catch((failed)=>{
    console.log(failed)
  })}
  return (
    <div>
        <button onClick={handleget}>GET</button>
        <input  type='text' value = {inp} onChange={(e)=>setInp(e.target.value)}/>
        <button onClick={handlepost}>POST</button>
       
        <div  style={{display:'flex',justifyContent:'space-around'}}>
     <ul type='square'>
{
    arr.map((value,index)=>(
<li key={index}>{value.name}
     <input type='text' defaultValue={value.name} onChange={(e)=>value.name=e.target.value}/>
     <button onClick={() => handlePut(value.id,value.name)}>PUT</button>
<button type='button' onClick={()=>rem(value)}>REMOVE</button>
</li>
    ))
}
        </ul>
         <ul type='square'>
{
    arr.map((value,index)=>(
<li key={index}>{value.email}
    <input type='text' defaultValue={value.email} onChange={(e)=>value.email=e.target.value}/>
     <button onClick={()=>handlePut(value.id,value.email)}>PUT</button>
    <button type='button' onClick={()=>rem(value)}>REMOVE</button>
</li>
    ))
}
        </ul>
        </div>
        
    </div>
  )
}

export default Api