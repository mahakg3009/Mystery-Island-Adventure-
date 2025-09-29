import React, { useState } from 'react'
import Countercontext from './Countercontext';
import Display from './Display';
import Increment from './Increment';
import Themecontext from './Themecontext';

const Provider = () => {
    const [count,setCount]=useState(0);
    const [theme,setTheme]=useState(false);
    const personname="Mahalakshmi";

    const handleIncrement=()=>{
        setCount(count+1);
    }
    const handleTheme=()=>{
        setTheme(!theme)
    }
  return (
    <Countercontext.Provider value={{count,handleIncrement,personname,theme,handleTheme}}>
     <Display/>
     <Increment/>
     <Themecontext/>
    </Countercontext.Provider>
  )
}

export default Provider
