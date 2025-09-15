import { useMemo } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import data from '../data/project.js'
import ProjectCard from '../components/ProjectCard.jsx'

function useQuery() {
  return new URLSearchParams(useLocation().search)
}

export default function Projects() {
  const query = useQuery()
  const search = query.get('search') || ''
  const status = query.get('status') || 'all'

  const list = useMemo(() => {
    return data.filter(p => {
      const okSearch = p.title.toLowerCase().includes(search.toLowerCase())
      const okStatus = status === 'all' ? true : p.status.toLowerCase() === status.toLowerCase()
      return okSearch && okStatus
    })
  }, [search, status])

  return (
    <div className="space-y-6">
      <Helmet><title>Projects | Engineer & Contractor</title></Helmet>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Projects</h1>
        <div className="flex gap-2">
          <Link className="btn btn-ghost" to="/projects?status=ongoing">Ongoing</Link>
          <Link className="btn btn-ghost" to="/projects?status=completed">Completed</Link>
          <Link className="btn btn-ghost" to="/projects?status=upcoming">Upcoming</Link>
        </div>
      </div>
      {search && <p className="text-sm">Search results for: <b>{search}</b></p>}
      <div className="grid md:grid-cols-3 gap-6">
        {list.map(p => <ProjectCard key={p.slug} project={p} />)}
      </div>
      {!list.length && <p className="text-gray-600">No projects found.</p>}
    </div>
  )
}
