import React from 'react'

const AboutPage = () => {
  return (
    <>
      <style>
        {`
        .container {
          background-color: lightblue;
          text-align: center;
          padding: 50px;
        }
        `}
      </style>

      <div className='container'>
        <h1>About Mystery Island Adventure 🏝️</h1>
        <p>
          Mystery Island Adventure is an interactive survival game where players 
          explore an unknown island, solve puzzles, and uncover hidden secrets. 
        </p>
        <p>
          The goal is to test your survival skills, decision-making, and curiosity 
          while enjoying a fun and adventurous story.
        </p>
      </div>
    </>
  )
}

export default AboutPage
