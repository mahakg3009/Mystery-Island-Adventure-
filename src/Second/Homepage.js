import React from 'react'

const Homepage = () => {
  return (
    <>
      <style>
        {`
        .container {
          background-color: lightyellow;
          text-align: center;
          padding: 50px;
        }
        .navbar {
          background-color: darkblue;
          color: white;
          padding: 10px;
        }
        .link {
          margin: 0 10px;
          color: white;
          text-decoration: none;
        }
        .hero {
          margin-top: 30px;
        }
        .cta {
          margin-top: 15px;
          padding: 10px 20px;
          background-color: green;
          color: white;
          border: none;
          cursor: pointer;
        }
        .footer {
          margin-top: 40px;
          background-color: darkblue;
          color: white;
          padding: 10px;
        }
        `}
      </style>

      <div className='container'>
        
        <div className='navbar'>
          <h2>🏝️ Mystery Island Adventure</h2>
          <a href="#about" className='link'>About</a>
          <a href="#story" className='link'>Story</a>
          <a href="#contact" className='link'>Contact</a>
        </div>

    
        <div className='hero'>
          <h1>Welcome to the Mystery Island 🌴</h1>
          <p>Explore secrets, solve puzzles, and survive the island!</p>
          <button className='cta'>Start Adventure</button>
        </div>

        <div>
          <h3>Why Play?</h3>
          <p>✔ Fun Story</p>
          <p>✔ Solve Puzzles</p>
          <p>✔ Choose Your Path</p>
        </div>

        <div className='footer'>
          <p>© 2025 Mystery Island Adventure</p>
        </div>
      </div>
    </>
  )
}

export default Homepage
