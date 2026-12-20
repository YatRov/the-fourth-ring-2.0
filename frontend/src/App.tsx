import './App.css'
import { Routes, Route } from 'react-router-dom'

import Footer from './components/Footer'
import Header from './components/Header'

import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {

  return (
    <div className='app'>
      <Header/>

      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/about' element={<About />} />
          <Route path='/Contact' element={<Contact />} />

        </Routes>
      </main>

      <Footer/>
    </div>
  )
}

export default App
