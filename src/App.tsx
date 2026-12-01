import { Routes, Route } from 'react-router-dom'
import './App.css'
import AppNavbar from './Component/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import NotFound from './pages/NotFound'
import Jobs from './pages/Jobs'
import Saved from './pages/Saved'
import JobDetails from './pages/JobDetails'
import Footer from './Component/Footer'

function App() {
  return (
    <>
      <AppNavbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:guid" element={<JobDetails />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
