import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Outlet } from 'react-router'
import Navbar from './Components/Navabr'
import Footer from './Components/Footer'

function App() {


  return (
    <>
    <Navbar />
    <main className='min-h-screen'>
    <Outlet />
    </main>
    <Footer />
    </>
  )
}

export default App

/* import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './app.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './pages/home/Home.jsx'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<App />}>
        <Route path='/' element={<Home />} />
        <Route path='/services' element={<div>Services</div>} />
        <Route path='/blog' element={<div>Blog</div>} />

      </Route>
    </Routes>
  </BrowserRouter>
) */
