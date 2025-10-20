import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import About from './pages/About'
import Home from './pages/home'
import Contact from './pages/Contact'
import Cart from './pages/Cart'


function App() {
    return (
        <div className='container '>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/cart" element={<Cart />} />
            </Routes>
        </div>
    )
}

export default App
