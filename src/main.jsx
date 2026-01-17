import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import NotFound from './pages/Blog/NotFound.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route path='/' element={<Home />} />
          {/* <Route path='/ticket' element={<div>Ticket</div>} />
          <Route path='/explore' element={<div>Explore</div>} />
          <Route path='/activity' element={<div>Activity</div>} /> */}
          <Route path='*' element={< NotFound/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
