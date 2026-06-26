import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Landing from './pages/Landing'
import Heroes from './pages/Heroes'
import HeroProfile from './pages/HeroProfile'

function App() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/heroes" element={<Heroes />} />
        <Route path="/hero/:name" element={<HeroProfile />} />
      </Routes>
    </AnimatePresence>
  )
}

export default App