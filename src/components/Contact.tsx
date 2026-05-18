import { useState } from 'react'
import { business } from '../data/content'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })

  const handleSubmit = (e:any) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const update = (field: string) => (e: any) => setForm({ ...form, [field]: e.target.value })

  return (
    <section id="contact" className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Left — contact info */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-(--color-gold) mb-2">Get In Touch</p>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Request a Free Quote</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            Fill out the form and we'll get back to you within the hour. For emergencies, call us directly.
          </p>
          <div className="flex flex-col gap-5">
            {[
              { icon: '📞', label: 'Phone', value: business.phone },
              { icon: '📍', label: 'Service Area', value: `${business.city} & surrounding areas` },
              { icon: '🕐', label: 'Hours', value: '24/7 including holidays' },
              { icon: '✉️', label: 'Email', value: business.email },
            ].map((item) => (
              <div key={item.label} className="flex gap-4">
                <span className="text-xl">{item.icon}</span>
                <div>
                  <p className="text-sm font-bold text-gray-900">{item.label}</p>
                  <p className="text-sm text-gray-500">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-8">
          <h3 className="font-bold text-gray-900 mb-6">Tell Us About Your Issue</h3>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-5 text-green-700 text-sm text-center">
              ✅ Thanks! We've received your request and will call you within the hour.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Full Name *</label>
                  <input required placeholder="John Smith" value={form.name} onChange={update('name')}
                    className="w-full border border-gray-200 rounded px-3 py-2.5 text-sm outline-none focus:border-[#1a4f8a]" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Phone *</label>
                  <input required placeholder="(512) 000-0000" value={form.phone} onChange={update('phone')}
                    className="w-full border border-gray-200 rounded px-3 py-2.5 text-sm outline-none focus:border-[#1a4f8a]" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Email</label>
                <input type="email" placeholder="you@email.com" value={form.email} onChange={update('email')}
                  className="w-full border border-gray-200 rounded px-3 py-2.5 text-sm outline-none focus:border-[#1a4f8a]" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Service Needed</label>
                <select value={form.service} onChange={update('service')}
                  className="w-full border border-gray-200 rounded px-3 py-2.5 text-sm outline-none focus:border-[#1a4f8a] bg-white">
                  <option value="">Select a service...</option>
                  {business.services.map((s: any) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Describe the Problem</label>
                <textarea placeholder="Tell us what's happening..." value={form.message} onChange={update('message')} rows={4}
                  className="w-full border border-gray-200 rounded px-3 py-2.5 text-sm outline-none focus:border-[#1a4f8a] resize-none" />
              </div>
              <button type="submit"
                className="w-full bg-(--color-brand) hover:bg-(--color-brand-dark) text-white font-bold py-3.5 rounded transition-colors border-none cursor-pointer">
                Send Request — It's Free
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  )
}