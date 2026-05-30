import { useState } from 'react'

export default function Navbar({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '#about', label: 'À propos' },
    { href: '#services', label: 'Services' },
    { href: '#galerie', label: 'Galerie' },
    { href: '#avis', label: 'Avis' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#faf7f4]/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#" className="flex flex-col leading-none group">
          <span className="font-serif text-2xl font-medium text-[#1a1a1a] group-hover:opacity-80 transition-opacity">
            Tlook
          </span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#c8853a] font-medium">
            by Julie
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs tracking-widest uppercase font-medium text-[#1a1a1a] hover:text-[#c8853a] transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="tel:+3243435104"
          className="hidden md:inline-flex items-center gap-2 bg-[#c8853a] text-white px-6 py-2.5 text-xs tracking-widest uppercase font-medium hover:bg-[#a96930] transition-colors duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
          </svg>
          Réserver
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-[#1a1a1a] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#1a1a1a] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#1a1a1a] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-[#faf7f4] border-t border-[#e8e0d8] px-6 py-6 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-xs tracking-widest uppercase font-medium text-[#1a1a1a] hover:text-[#c8853a] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+3243435104"
            className="mt-2 inline-flex items-center gap-2 bg-[#c8853a] text-white px-6 py-3 text-xs tracking-widest uppercase font-medium w-fit"
          >
            Appeler maintenant
          </a>
        </div>
      </div>
    </header>
  )
}
