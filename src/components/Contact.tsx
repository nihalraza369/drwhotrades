'use client'

import { useState } from 'react'

const contactMethods = [
  { icon: '💬', label: 'WhatsApp', value: '+92 300 0000000', href: 'https://wa.me/923000000000' },
  { icon: '📸', label: 'Instagram', value: '@forexdealskarachi', href: 'https://instagram.com/forexdealskarachi' },
  { icon: '📍', label: 'Location', value: 'Karachi, Pakistan', href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // WhatsApp redirect with prefilled message
    const msg = encodeURIComponent(
      `Assalam o Alaikum! Mera naam ${form.name} hai.\nPhone: ${form.phone}\n\n${form.message}`
    )
    window.open(`https://wa.me/923000000000?text=${msg}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="py-24 px-10 bg-dark">
      <div className="max-w-5xl mx-auto">
        <span className="section-tag">Get In Touch</span>
        <h2 className="section-title">Start Your Trading Journey</h2>
        <p className="section-sub">
          Koi bhi sawal ho — hum yahan hain. WhatsApp ya form ke zariye rabta karein.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          {/* Contact info */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-amber-50 mb-3">Hamse Rabta Karein</h3>
            <p className="text-stone-400 text-sm leading-relaxed mb-8">
              Courses, signals, ya mentorship ke baare mein poochhen. Hamari team jald jawab degi.
            </p>
            <div className="flex flex-col gap-3">
              {contactMethods.map(c => {
                const Inner = (
                  <div className="flex items-center gap-4 bg-dark-3 border border-gold/10
                    rounded-lg px-4 py-3.5 hover:border-gold-dim transition-colors">
                    <div className="w-9 h-9 bg-gold/10 rounded flex items-center justify-center text-base flex-shrink-0">
                      {c.icon}
                    </div>
                    <div>
                      <div className="text-stone-500 text-xs tracking-wide">{c.label}</div>
                      <div className="text-amber-100 text-sm font-medium">{c.value}</div>
                    </div>
                  </div>
                )
                return c.href ? (
                  <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer">
                    {Inner}
                  </a>
                ) : (
                  <div key={c.label}>{Inner}</div>
                )
              })}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}
            className="bg-dark-3 border border-gold/10 rounded-lg p-7 space-y-4">
            <div>
              <label className="block text-stone-500 text-xs mb-1.5 tracking-wide">Aapka Naam</label>
              <input
                type="text"
                required
                placeholder="e.g. Ahmed Khan"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-dark-4 border border-gold/10 rounded px-3.5 py-2.5
                  text-amber-100 text-sm outline-none focus:border-gold-dim
                  placeholder:text-stone-600 transition-colors"
              />
            </div>
            <div>
              <label className="block text-stone-500 text-xs mb-1.5 tracking-wide">WhatsApp Number</label>
              <input
                type="text"
                required
                placeholder="+92 3XX XXXXXXX"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-dark-4 border border-gold/10 rounded px-3.5 py-2.5
                  text-amber-100 text-sm outline-none focus:border-gold-dim
                  placeholder:text-stone-600 transition-colors"
              />
            </div>
            <div>
              <label className="block text-stone-500 text-xs mb-1.5 tracking-wide">Kya Jaanna Chahte Hain?</label>
              <textarea
                required
                rows={4}
                placeholder="Course inquiry, signal subscription, ya koi aur sawal..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full bg-dark-4 border border-gold/10 rounded px-3.5 py-2.5
                  text-amber-100 text-sm outline-none focus:border-gold-dim
                  placeholder:text-stone-600 transition-colors resize-none"
              />
            </div>
            <button type="submit"
              className="w-full bg-gold text-dark font-medium py-3 rounded text-sm
                hover:bg-gold-light transition-colors">
              {sent ? 'WhatsApp par bhej diya! ✓' : 'Send Message via WhatsApp'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
