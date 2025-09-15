import { Routes, Route, NavLink } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetails from './pages/ProjectDetails.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import Footer from './components/Footer.jsx'
import SearchBar from './components/SearchBar.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Engineer & Contractor | Projects & Services</title>
      </Helmet>

      <header className="bg-white border-b sticky top-0 z-50">
        <nav className="container flex items-center gap-6 h-16">
          <div className="flex items-center gap-2 font-semibold">
            <span className="w-3 h-6 bg-brand-accent rounded-sm"></span>
            <span className="text-brand-primary">ENG/CONTRACTOR</span>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <NavLink className={({isActive}) => `px-3 py-2 rounded-xl ${isActive ? 'bg-brand-light text-brand-primary' : 'hover:bg-gray-100'}`} to="/">Home</NavLink>
            <NavLink className={({isActive}) => `px-3 py-2 rounded-xl ${isActive ? 'bg-brand-light text-brand-primary' : 'hover:bg-gray-100'}`} to="/about">About</NavLink>
            <NavLink className={({isActive}) => `px-3 py-2 rounded-xl ${isActive ? 'bg-brand-light text-brand-primary' : 'hover:bg-gray-100'}`} to="/services">Services</NavLink>
            <NavLink className={({isActive}) => `px-3 py-2 rounded-xl ${isActive ? 'bg-brand-light text-brand-primary' : 'hover:bg-gray-100'}`} to="/projects">Projects</NavLink>
            <NavLink className={({isActive}) => `px-3 py-2 rounded-xl ${isActive ? 'bg-brand-light text-brand-primary' : 'hover:bg-gray-100'}`} to="/contact">Contact</NavLink>
          </div>
        </nav>
        <div className="container pb-3">
          <SearchBar />
        </div>
      </header>

      <main className="flex-1 container py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
