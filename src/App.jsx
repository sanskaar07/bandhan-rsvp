import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Wedding from './pages/Wedding'
import RSVP from './pages/RSVP'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wedding" element={<Wedding />} />
          <Route path="/rsvp" element={<RSVP />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </BrowserRouter>
  )
}

export default App
