import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import data from '../data/project.js'
import ProgressBar from '../components/ProgressBar.jsx'

export default function ProjectDetails() {
  const { slug } = useParams()
  const project = data.find(p => p.slug === slug)

  if (!project) return <div className="space-y-4"><h1 className="text-2xl font-bold">Project not found</h1><Link className="btn btn-ghost" to="/projects">Back to Projects</Link></div>

  return (
    <div className="space-y-6">
      <Helmet><title>{project.title} | Projects</title></Helmet>
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className="flex gap-2">
          <li><Link className="hover:underline" to="/projects">Projects</Link></li>
          <li>/</li>
          <li aria-current="page" className="text-gray-600">{project.title}</li>
        </ol>
      </nav>
      <div className="grid md:grid-cols-2 gap-6">
        <img src={project.cover} alt={project.title + ' cover image'} className="rounded-2xl shadow-md" />
        <div className="space-y-3">
          <h1 className="text-2xl font-bold">{project.title}</h1>
          <p className="text-gray-700">{project.description}</p>
          <p className="text-sm text-gray-600">Location: {project.location}</p>
          <p className="text-sm text-gray-600">Category: {project.category}</p>
          <div>
            <p className="mb-1 text-sm">Progress</p>
            <ProgressBar value={project.progress} />
            <p className="text-xs text-gray-600 mt-1">{project.progress}%</p>
          </div>
          <div className="flex gap-2">
            {project.gallery.map((g, i) => (
              <img key={i} src={g} alt={`${project.title} photo ${i+1}`} className="w-24 h-24 object-cover rounded-xl" loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
