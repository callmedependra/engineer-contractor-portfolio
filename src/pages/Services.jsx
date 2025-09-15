import { Helmet } from 'react-helmet-async'

const services = [
  { title: 'House Construction', desc: 'Turn-key residential projects from design to handover.', icon: '🏠' },
  { title: 'Renovation & Retrofit', desc: 'Structural strengthening and interior upgrades.', icon: '🛠️' },
  { title: 'Road & Drainage', desc: 'Local road works, pavements, and stormwater systems.', icon: '🛣️' },
  { title: 'Project Management', desc: 'Planning, scheduling, site supervision, and QA/QC.', icon: '📋' },
]

export default function Services() {
  return (
    <div className="space-y-6">
      <Helmet><title>Services | Engineer & Contractor</title></Helmet>
      <h1 className="text-2xl font-bold">Our Services</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map(s => (
          <div key={s.title} className="card">
            <div className="text-3xl">{s.icon}</div>
            <h3 className="font-semibold mt-2">{s.title}</h3>
            <p className="text-gray-700">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
