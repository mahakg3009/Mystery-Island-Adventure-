import React, { useContext, useState } from 'react'
//import '../First/External.css';
import Countercontext from './Countercontext';
const Themecontext = () => {
    const {theme}=useContext(Countercontext);
    const{handleTheme}=useContext(Countercontext);
  return (
    <div style={{
        backgroundColor:theme? "red":"pink",
        color: theme? "black":"white"
    }}
    >
        <h1>{theme ? "Darkmode": "LightMode"}</h1>
        <button onClick={handleTheme}>MODE</button>

      
    </div>
  )
}

export default Themecontext
