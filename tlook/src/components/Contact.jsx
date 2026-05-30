import { useEffect, useRef } from 'react'

function AnimatedSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('opacity-100', 'translate-y-0')
            entry.target.classList.remove('opacity-0', 'translate-y-8')
          }, delay)
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])
  return (
    <div ref={ref} className={`opacity-0 translate-y-8 transition-all duration-700 ${className}`}>
      {children}
    </div>
  )
}

const hours = [
  { day: 'Lundi', time: 'Fermé', closed: true },
  { day: 'Mardi', time: '9h00 – 17h30' },
  { day: 'Mercredi', time: 'Fermé', closed: true },
  { day: 'Jeudi', time: '9h00 – 17h30' },
  { day: 'Vendredi', time: '9h00 – 17h30' },
  { day: 'Samedi', time: '8h00 – 17h00' },
  { day: 'Dimanche', time: 'Fermé', closed: true },
]

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#c8853a]" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#c8853a] font-medium">
                Nous trouver
              </span>
              <div className="w-12 h-px bg-[#c8853a]" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#1a1a1a]">
              Contactez-nous
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div className="flex flex-col gap-8">
            {/* Contact cards */}
            <AnimatedSection delay={100}>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="tel:+3243435104"
                  className="bg-[#faf7f4] border border-[#f0e8e0] p-6 group hover:border-[#c8853a] transition-colors duration-300"
                >
                  <div className="w-10 h-10 bg-[#c8853a]/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#c8853a]/20 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#c8853a]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                    </svg>
                  </div>
                  <div className="text-xs tracking-widest uppercase text-[#999] mb-1">Téléphone</div>
                  <div className="font-medium text-[#1a1a1a]">04 343 51 04</div>
                </a>

                <a
                  href="https://www.google.com/maps/place/Av.+Sluysmans+160,+4030+Li%C3%A8ge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#faf7f4] border border-[#f0e8e0] p-6 group hover:border-[#c8853a] transition-colors duration-300"
                >
                  <div className="w-10 h-10 bg-[#c8853a]/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#c8853a]/20 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#c8853a]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div className="text-xs tracking-widest uppercase text-[#999] mb-1">Adresse</div>
                  <div className="font-medium text-[#1a1a1a] text-sm leading-tight">Av. Sluysmans 160<br />4030 Liège</div>
                </a>
              </div>
            </AnimatedSection>

            {/* Hours */}
            <AnimatedSection delay={200}>
              <div className="bg-[#faf7f4] border border-[#f0e8e0] p-6">
                <div className="text-xs tracking-widest uppercase text-[#999] mb-5 flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#c8853a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Horaires d'ouverture
                </div>
                <div className="flex flex-col gap-2">
                  {hours.map((h) => {
                    const today = new Date().toLocaleDateString('fr-FR', { weekday: 'long' })
                    const isToday = today.charAt(0).toUpperCase() + today.slice(1) === h.day
                    return (
                      <div
                        key={h.day}
                        className={`flex justify-between items-center py-2 border-b border-[#f0e8e0] last:border-0 ${isToday ? 'text-[#c8853a]' : ''}`}
                      >
                        <span className={`text-sm font-medium ${h.closed ? 'text-[#ccc]' : ''} ${isToday ? 'text-[#c8853a] font-semibold' : ''}`}>
                          {h.day}
                          {isToday && <span className="ml-2 text-[10px] bg-[#c8853a]/10 text-[#c8853a] px-1.5 py-0.5 rounded">Aujourd'hui</span>}
                        </span>
                        <span className={`text-sm ${h.closed ? 'text-[#ccc] italic' : 'text-[#666]'} ${isToday ? 'text-[#c8853a] font-medium' : ''}`}>
                          {h.time}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </AnimatedSection>

            {/* Social */}
            <AnimatedSection delay={300}>
              <a
                href="https://www.facebook.com/TlookByJulie"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#1877F2]/5 border border-[#1877F2]/20 p-5 hover:border-[#1877F2]/40 transition-colors group"
              >
                <div className="w-10 h-10 bg-[#1877F2] rounded-full flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-[#1a1a1a] text-sm">Tlook by Julie</div>
                  <div className="text-xs text-[#999]">Plus de 1 200 abonnés · Suivez notre actualité</div>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#999] ml-auto group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </AnimatedSection>
          </div>

          {/* Map embed */}
          <AnimatedSection delay={200}>
            <div className="h-full min-h-[400px] bg-[#faf7f4] border border-[#f0e8e0] overflow-hidden relative group">
              <iframe
                title="Carte Tlook by Julie"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2518.5!2d5.627!3d50.607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTDCsDM2JzI1LjIiTiA1wrAzNyc0MS4yIkU!5e0!3m2!1sfr!2sbe!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Map overlay with address */}
              <div className="absolute bottom-0 left-0 right-0 bg-[#1a1a1a]/90 text-white p-5">
                <div className="flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#c8853a] shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <div>
                    <div className="font-medium text-sm">Tlook by Julie</div>
                    <div className="text-xs text-[#aaa]">Av. Sluysmans 160, 4030 Liège, Belgique</div>
                  </div>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=Av.+Sluysmans+160,+4030+Li%C3%A8ge"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto bg-[#c8853a] text-white px-4 py-2 text-xs tracking-widest uppercase hover:bg-[#a96930] transition-colors shrink-0"
                  >
                    Itinéraire
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
