export default function Hero() {
  return (
    <section id="home" className="relative pt-40 pb-24 px-10 bg-dark overflow-hidden">
      {/* Radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px]
        bg-[radial-gradient(circle,rgba(201,168,76,0.07)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <span className="inline-block border border-gold-dim text-gold text-xs tracking-widest uppercase
          px-4 py-1.5 rounded-sm mb-6">
          Karachi&apos;s #1 Forex Institute
        </span>

        <h1 className="font-serif text-6xl font-bold leading-tight mb-5 text-amber-50">
          Learn • Trade •{' '}
          <span className="text-gold">Grow</span>
          <br />With Confidence
        </h1>

        <p className="text-stone-400 text-base max-w-xl mb-10 leading-relaxed">
          Pakistan ke behtareen forex experts ke saath trading seekhein.
          Professional signals, premium courses, aur daily market setups — sab ek jagah.
        </p>

        <div className="flex gap-4 flex-wrap">
          <a href="#courses" className="btn-gold">Explore Courses</a>
          <a href="#signals" className="btn-outline">Live Signals</a>
        </div>

        {/* Stats */}
        <div className="flex gap-12 mt-16 pt-10 border-t border-gold/10">
          {[
            { num: '305+', label: 'Active Students' },
            { num: '51+', label: 'Trading Setups Posted' },
            { num: '3+', label: 'Years Experience' },
          ].map(s => (
            <div key={s.label}>
              <div className="font-serif text-4xl font-bold text-gold">{s.num}</div>
              <div className="text-xs text-stone-500 tracking-wide mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
