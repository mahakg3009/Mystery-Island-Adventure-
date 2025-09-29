import React from 'react'

const Lifecycle = () => {
    const text="Hi I am Mahalakshmi";
    const Speak=()=>{
        const voice=new SpeechSynthesisUtterance(text); //converts text to speech 
        speechSynthesis.speak(voice); //to speak
    }
  return (
    <div>
      <button onClick={Speak}>Speak</button>
    </div>
  )
}

export default Lifecycle