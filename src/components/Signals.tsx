const signals = [
  {
    pair: 'EUR/USD',
    type: 'BUY',
    entry: '1.0842',
    sl: '1.0800',
    tp: '1.0920',
    pips: '+78 pips',
  },
  {
    pair: 'GBP/USD',
    type: 'SELL',
    entry: '1.2710',
    sl: '1.2760',
    tp: '1.2620',
    pips: '+90 pips',
  },
  {
    pair: 'XAU/USD',
    type: 'BUY',
    entry: '2,312.50',
    sl: '2,295.00',
    tp: '2,350.00',
    pips: '+375 pips',
  },
]

export default function Signals() {
  return (
    <section id="signals" className="py-24 px-10 bg-dark-3">
      <div className="max-w-5xl mx-auto">
        <span className="section-tag">Live Market Signals</span>
        <h2 className="section-title">Today&apos;s Trading Setups</h2>
        <p className="section-sub">Daily professional signals — accurate, timely, aur risk-managed.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {signals.map(s => (
            <div key={s.pair} className="card p-5">
              <div className="flex justify-between items-center mb-4">
                <span className="font-serif text-xl font-bold text-amber-50">{s.pair}</span>
                <span className={`text-xs font-medium px-3 py-1 rounded-sm tracking-widest
                  ${s.type === 'BUY'
                    ? 'bg-green-900/30 text-green-400'
                    : 'bg-red-900/30 text-red-400'}`}>
                  {s.type}
                </span>
              </div>

              {[
                { label: 'Entry', val: s.entry, color: 'text-amber-100' },
                { label: 'Stop Loss', val: s.sl, color: 'text-red-400' },
                { label: 'Take Profit', val: s.tp, color: 'text-green-400' },
                { label: 'Pips Target', val: s.pips, color: 'text-green-400' },
              ].map(row => (
                <div key={row.label}
                  className="flex justify-between text-sm py-1.5 border-b border-white/5 last:border-0">
                  <span className="text-stone-500">{row.label}</span>
                  <span className={`font-medium ${row.color}`}>{row.val}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
