export default function Footer() {
  return (
    <footer className="bg-white border-t mt-8">
      <div className="container py-6 text-sm flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p>&copy; <span aria-label="year">{new Date().getFullYear()}</span> Engineer & Contractor. All rights reserved.</p>
        <nav className="flex gap-4">
          <a href="https://facebook.com" aria-label="Facebook" className="hover:underline">Facebook</a>
          <a href="https://instagram.com" aria-label="Instagram" className="hover:underline">Instagram</a>
          <a href="https://linkedin.com" aria-label="LinkedIn" className="hover:underline">LinkedIn</a>
        </nav>
      </div>
    </footer>
  )
}
