import { Link } from 'react-router-dom'
import ProgressBar from './ProgressBar.jsx'

export default function ProjectCard({ project }) {
  return (
    <article className="card" aria-labelledby={`proj-${project.slug}`}>
      <img
        src={project.cover}
        alt={project.title + ' cover image'}
        className="w-full h-48 object-cover rounded-xl"
        loading="lazy"
      />
      <div className="mt-3 space-y-2">
        <h3 id={`proj-${project.slug}`} className="text-lg font-semibold">{project.title}</h3>
        <p className="text-sm text-gray-600">{project.location} • {project.category}</p>
        <ProgressBar value={project.progress} />
        <div className="flex items-center justify-between pt-2">
          <span className={`text-xs px-2 py-1 rounded-xl ${project.status === 'Completed' ? 'bg-green-100 text-green-700' : project.status === 'Ongoing' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>
            {project.status}
          </span>
          <Link to={`/projects/${project.slug}`} className="btn btn-ghost text-sm">Details</Link>
        </div>
      </div>
    </article>
  )
}
