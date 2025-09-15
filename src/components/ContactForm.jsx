import { useForm } from 'react-hook-form'

export default function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (vals) => {
    // Placeholder: integrate with your backend or Formspree
    alert(`Thank you, ${vals.name}. We received your message!`)
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card space-y-3" aria-label="Contact form">
      <div>
        <label className="block text-sm mb-1" htmlFor="name">Name</label>
        <input id="name" className="w-full border rounded-xl px-3 py-2" {...register('name', { required: true })} aria-invalid={!!errors.name} />
        {errors.name && <span className="text-red-600 text-sm">Name is required</span>}
      </div>
      <div>
        <label className="block text-sm mb-1" htmlFor="email">Email</label>
        <input id="email" type="email" className="w-full border rounded-xl px-3 py-2" {...register('email', { required: true })} aria-invalid={!!errors.email} />
        {errors.email && <span className="text-red-600 text-sm">Email is required</span>}
      </div>
      <div>
        <label className="block text-sm mb-1" htmlFor="message">Message</label>
        <textarea id="message" className="w-full border rounded-xl px-3 py-2" rows="4" {...register('message', { required: true })} aria-invalid={!!errors.message}></textarea>
        {errors.message && <span className="text-red-600 text-sm">Message is required</span>}
      </div>
      <button disabled={isSubmitting} className="btn btn-primary w-full" type="submit">
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}
