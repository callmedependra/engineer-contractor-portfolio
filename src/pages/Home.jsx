
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import data from '../data/project.js'
import ProjectCard from '../components/ProjectCard.jsx'
import hero from '../assets/hero.jpg' // ✅ import the image

export default function Home() {
  const featured = data.slice(0, 3)
  return (
    <div className="space-y-10">
      <Helmet>
        <title>Home | Engineer & Contractor</title>
      </Helmet>

      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-brand-primary">
            Engineering & Construction Services
          </h1>
          <p className="text-gray-700">
            We design, build, and deliver quality infrastructure and housing projects. Explore our services and track ongoing work.
          </p>
          <div className="flex gap-3">
            <Link className="btn btn-primary" to="/projects">View Projects</Link>
            <Link className="btn btn-ghost" to="/services">Our Services</Link>
          </div>
        </div>

        {/* Use the imported image variable */}
        <img src={hero} alt="Construction site hero" className="rounded-2xl shadow-md" loading="lazy"/>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Featured Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map(p => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>
    </div>
  )
}
