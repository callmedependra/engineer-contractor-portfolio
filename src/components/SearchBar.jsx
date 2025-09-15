import { useState } from 'react'
import data from '../data/project.js'
import { useNavigate } from 'react-router-dom'

export default function SearchBar() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const onSubmit = (e) => {
    e.preventDefault()
    const hit = data.find(p => p.title.toLowerCase().includes(q.toLowerCase()))
    if (hit) navigate(`/projects/${hit.slug}`)
    else navigate(`/projects?search=${encodeURIComponent(q)}`)
  }

  return (
    <form onSubmit={onSubmit} className="flex gap-2" role="search" aria-label="Project search">
      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        type="search"
        placeholder="Search projects..."
        className="flex-1 border rounded-xl px-3 py-2"
        aria-label="Search projects"
      />
      <button className="btn btn-primary" type="submit">Search</button>
    </form>
  )
}
