import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router-dom"
//import AboutPage from './Aboutpage'
import FeaturesPage from './FeaturesPage'
import FeedbackPage from './FeedbackPage'
import About from './About'
//import AboutPage from './AboutPage'
// import Homepage from '../First/Homepage'
// import Logintask from './Logintask'
// import Registrationpage from './Registrationpage'
const Registrationpage=lazy(()=>import("./Registrationpage"))
const Logintask=lazy(()=>import("./Logintask"))
const Homepage=lazy(()=>import("./Homepage"))



const Manage = () => {
  return (
    <>
    <BrowserRouter>
    <Suspense fallback={<h1>Loading....</h1>}>
    <nav>
      <Link to="/resgistration">Registrationpage</Link>
        <Link to="/">Homepage</Link>
        <Link to="/login">Login</Link>
        <Link to="/aboutpage">Aboutpage</Link>
        <Link to="/featurespage">Featurespage</Link>
        <Link to="/feedbackpage">Feedbackpage</Link>
      </nav>
    <Routes>
      <Route
            path='/registration' element={<Registrationpage/>}/>
        <Route
            path='/' element={<Homepage/>}/>
            <Route
            path='/login' element={<Logintask/>}/>
             <Route
            path='/aboutpage' element={<About/>}/>
             <Route
            path='/featurespage' element={<FeaturesPage/>}/>
            <Route
            path='/feedbackpage' element={<FeedbackPage/>}/>
             
             

    </Routes>
    </Suspense>
    </BrowserRouter>
    </>
  )
}

export default Manage

