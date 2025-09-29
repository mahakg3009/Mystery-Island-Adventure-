import React from 'react'
import Useinput from './Useinput';

const Useinput2 = () => {
  const user=Useinput(""); //calling the customed useinput 
  const password=Useinput("");

    const handleSubmit=()=>{
        alert(`Registration Successfully`);
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Username:</label>
        <input type='text' placeholder='Enter the name' value={user.data}
        onChange={user.handleSubmit}/>
        <label>Password:</label>
        <input type='password'placeholder='Enter the password' value={password.data} 
        onChange={password.handleSubmit}/>
        <button type='submit'>Submit</button>
      </form>
      <button Onclick={()=>{user.Reset();password.Reset()}}>Reset</button>
    </div>
  )
}

export default Useinput2
 --