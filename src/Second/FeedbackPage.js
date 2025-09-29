import React, { useState } from 'react'

const FeedbackPage = () => {
  const [name, setName] = useState("")
  const [feedback, setFeedback] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !feedback.trim()) {
      setMessage("Please fill all fields")
    } else {
      setMessage(" Thank you for your feedback!")
      setName("")
      setFeedback("")
    }
  }

  return (
    <>
      <style>
        {`
        .container {
          background-color:lightblue ;
          text-align: center;
          padding: 50px;
        }
        textarea {
          width: 250px;
          height: 80px;
        }
        `}
      </style>

      <div className='container'>
        <h1>Feedback 📝</h1>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Enter your name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          /><br /><br />

          <textarea 
            placeholder="Enter your feedback" 
            value={feedback} 
            onChange={(e) => setFeedback(e.target.value)} 
          /><br /><br />

          <button type="submit">Submit</button>
        </form>

        {message && <p>{message}</p>}
      </div>
    </>
  )
}

export default FeedbackPage
