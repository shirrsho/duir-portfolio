import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Programs from './pages/Programs'
import Faculty from './pages/Faculty'
import Research from './pages/Research'
import NewsEvents from './pages/NewsEvents'
import Contact from './pages/Contact'

export default function App() {
  const location = useLocation()

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/"          element={<Home />} />
            <Route path="/programs"  element={<Programs />} />
            <Route path="/faculty"   element={<Faculty />} />
            <Route path="/research"  element={<Research />} />
            <Route path="/news"      element={<NewsEvents />} />
            <Route path="/contact"   element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
