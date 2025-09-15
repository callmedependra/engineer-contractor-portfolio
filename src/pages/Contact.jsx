import { Helmet } from 'react-helmet-async'
import ContactForm from '../components/ContactForm.jsx'

export default function Contact() {
  return (
    <div className="space-y-6">
      <Helmet><title>Contact | Engineer & Contractor</title></Helmet>
      <h1 className="text-2xl font-bold">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <ContactForm />
        <div className="card">
          <h2 className="font-semibold mb-2">Reach us</h2>
          <p>Phone: +977-98XXXXXXXX</p>
          <p>Email: hello@example.com</p>
          <p>Address: Budhanilkantha, Kathmandu</p>
          <iframe
            title="Location map"
            className="w-full h-64 rounded-xl mt-3"
            src="https://maps.google.com/maps?q=Budhanilkantha%20Kathmandu&t=&z=13&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  )
}
