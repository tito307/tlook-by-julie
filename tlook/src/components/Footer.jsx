export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#1a1a1a] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex flex-col mb-6">
              <span className="font-serif text-3xl font-medium">Tlook</span>
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#c8853a] font-medium mt-0.5">
                by Julie
              </span>
            </div>
            <p className="text-[#999] text-sm leading-relaxed mb-6">
              Votre salon de coiffure de confiance à Liège.
              Colorations, coupes et soins réalisés avec passion et expertise.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/TlookByJulie"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/5 hover:bg-[#c8853a] transition-colors flex items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-[#c8853a] font-medium mb-6">Navigation</h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: '#about', label: 'À propos' },
                { href: '#services', label: 'Nos services' },
                { href: '#galerie', label: 'Galerie' },
                { href: '#avis', label: 'Avis clients' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[#999] text-sm hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-4 h-px bg-[#c8853a]/50 group-hover:w-6 group-hover:bg-[#c8853a] transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-[#c8853a] font-medium mb-6">Informations</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3 items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#c8853a] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span className="text-[#999] text-sm">Av. Sluysmans 160<br />4030 Liège, Belgique</span>
              </li>
              <li className="flex gap-3 items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#c8853a] shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                </svg>
                <a href="tel:+3243435104" className="text-[#999] text-sm hover:text-white transition-colors">
                  04 343 51 04
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#c8853a] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="text-[#999] text-sm">
                  Mar–Ven : 9h00 – 17h30<br />
                  Sam : 8h00 – 17h00<br />
                  <span className="text-[#666]">Lun & Mer : Fermé</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#666] text-xs">
            © {currentYear} Tlook by Julie — Tous droits réservés
          </p>
          <p className="text-[#555] text-xs">
            Salon de coiffure · Grivegnée, Liège
          </p>
        </div>
      </div>
    </footer>
  )
}
