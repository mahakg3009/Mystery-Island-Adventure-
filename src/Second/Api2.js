import React,{useState} from 'react'
    import axios from 'axios'
const Api2 = () => {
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
    setArr([...arr,{name:inp,email:`${inp}@gmail.com`}])
    setInp("")
    }).catch((failed)=>{
console.log(failed)
  })}
//   const rem =() =>{
// arr.filter(i,i!==1)
//   }
const handlePut = (id,newvalue) =>{
axios.put(`https://jsonplaceholder.typicode.com/users/${id}`),{
    name:newvalue,
        email:`${newvalue}@gmail.com`
    }.then((result)=>{
            setArr(arr.map((item)=>(item.id===id?result.data:item)));
    }).catch((failed)=>{
console.log(failed.message)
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
    <input type="text" defaultValue={value.name}
     onChange={(e)=>value.name=e.target.value}/>
     {value.name}{value.email}
     <button onClick={handlePut}>Update</button>

</li>
    ))
}
        </ul>
         <ul type='square'>
{/* {
    arr.map((value,index)=>(
{/* <li key={index}>
    <input type="text" defaultValue={value.name}
     onChange={(e)=>value.name=e.target.value}/>
     {value.name}{value.email}
     <button onClick={handlePut}>Update</button>

</li> */}
    ))
} */}
        </ul>
        </div>
        
    </div>
  )
}

export default Api2