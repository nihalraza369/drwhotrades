'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Signals', href: '#signals' },
  { label: 'Courses', href: '#courses' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 px-10 py-4 flex justify-between items-center
      ${scrolled ? 'bg-dark/95 backdrop-blur border-b border-gold/10' : 'bg-transparent'}`}>
      <span className="font-serif text-2xl font-bold text-gold tracking-wide">ForexDeals</span>

      <ul className="hidden md:flex gap-7 list-none">
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href}
              className="text-stone-400 hover:text-gold text-sm font-medium tracking-wide transition-colors">
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <a href="#contact" className="btn-gold text-xs px-5 py-2">Join Now</a>
    </nav>
  )
}
