const courses = [
  {
    icon: '📘',
    name: 'Starter Pack',
    desc: 'Forex ki basics, chart reading, aur first trade karna — bilkul scratch se.',
    price: 'PKR 5,000',
    period: 'one time',
    featured: false,
    features: [
      'Forex Basics & Terminology',
      'Chart Reading (Candlesticks)',
      'Risk Management Intro',
      '1-on-1 Session Included',
    ],
  },
  {
    icon: '📈',
    name: 'Pro Trader Course',
    desc: 'Advanced strategies, live trade room access, aur daily signal alerts.',
    price: 'PKR 15,000',
    period: 'one time',
    featured: true,
    features: [
      'Advanced Technical Analysis',
      'Live Trading Room Access',
      'Daily Premium Signals',
      'WhatsApp Mentorship Group',
      'Lifetime Course Access',
    ],
  },
  {
    icon: '💎',
    name: 'VIP Mentorship',
    desc: 'Personal 1-on-1 mentorship, portfolio review, aur weekly strategy sessions.',
    price: 'PKR 30,000',
    period: 'per month',
    featured: false,
    features: [
      'Private Weekly Sessions',
      'Custom Trading Plan',
      'Portfolio Management',
      'Priority Signal Access',
    ],
  },
]

export default function Courses() {
  return (
    <section id="courses" className="py-24 px-10 bg-dark">
      <div className="max-w-5xl mx-auto">
        <span className="section-tag">Premium Courses</span>
        <h2 className="section-title">Choose Your Learning Path</h2>
        <p className="section-sub">Beginner se pro tak — har level ke liye expert-designed courses.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {courses.map(c => (
            <div key={c.name}
              className={`bg-dark-3 border rounded-lg overflow-hidden flex flex-col transition-all hover:-translate-y-1 relative
                ${c.featured ? 'border-gold-dim' : 'border-gold/10 hover:border-gold-dim'}`}>

              {c.featured && (
                <span className="absolute top-4 right-4 bg-gold text-dark text-[10px] font-semibold
                  px-3 py-1 rounded-sm tracking-widest">
                  POPULAR
                </span>
              )}

              <div className="p-7 border-b border-gold/10">
                <div className="text-3xl mb-4">{c.icon}</div>
                <h3 className="font-serif text-xl font-bold text-amber-50 mb-2">{c.name}</h3>
                <p className="text-stone-500 text-xs leading-relaxed">{c.desc}</p>
              </div>

              <div className="p-7 flex flex-col flex-1">
                <ul className="space-y-2 mb-6 flex-1">
                  {c.features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-xs text-stone-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mb-4">
                  <span className="font-serif text-3xl font-bold text-gold">{c.price}</span>
                  <span className="text-stone-500 text-xs ml-2">/ {c.period}</span>
                </div>

                <a href="#contact"
                  className={`block text-center py-3 rounded text-sm transition-all
                    ${c.featured
                      ? 'bg-gold text-dark hover:bg-gold-light font-medium'
                      : 'border border-gold-dim text-gold hover:bg-gold hover:text-dark'}`}>
                  Enroll Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
