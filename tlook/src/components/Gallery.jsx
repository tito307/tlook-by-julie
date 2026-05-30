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

const galleryItems = [
  { label: 'Balayage caramel', size: 'large', bg: 'from-[#daa054]/30 via-[#c8853a]/15 to-[#e6bf80]/20', letter: 'B' },
  { label: 'Coupe moderne', size: 'small', bg: 'from-[#1a1a1a]/10 to-[#333]/5', letter: 'C' },
  { label: 'Coloration blonde', size: 'small', bg: 'from-[#f0d9b0]/40 to-[#daa054]/20', letter: 'C' },
  { label: 'Ombre hair', size: 'medium', bg: 'from-[#333]/8 via-[#c8853a]/10 to-[#e6bf80]/20', letter: 'O' },
  { label: 'Brushing volume', size: 'medium', bg: 'from-[#e6bf80]/20 to-[#c8853a]/10', letter: 'V' },
  { label: 'Soin keratin', size: 'small', bg: 'from-[#f8edd9]/50 to-[#daa054]/15', letter: 'S' },
]

function GalleryCard({ item, delay }) {
  const sizeClasses = {
    large: 'row-span-2',
    medium: 'row-span-1',
    small: 'row-span-1',
  }

  return (
    <AnimatedSection delay={delay} className={sizeClasses[item.size]}>
      <div className={`relative overflow-hidden group cursor-pointer h-full min-h-[200px] ${item.size === 'large' ? 'min-h-[424px]' : ''}`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${item.bg}`} />

        {/* Abstract hair art */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-serif text-[100px] font-medium text-[#c8853a]/10 group-hover:text-[#c8853a]/20 transition-colors duration-500">
            {item.letter}
          </span>
        </div>

        {/* Decorative lines */}
        <div className="absolute top-4 left-4 w-8 h-px bg-[#c8853a]/30" />
        <div className="absolute top-4 left-4 w-px h-8 bg-[#c8853a]/30" />
        <div className="absolute bottom-4 right-4 w-8 h-px bg-[#c8853a]/30" />
        <div className="absolute bottom-4 right-4 w-px h-8 bg-[#c8853a]/30" />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#1a1a1a]/0 group-hover:bg-[#1a1a1a]/40 transition-all duration-500 flex items-end">
          <div className="p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            <div className="text-white font-medium text-sm tracking-wide">{item.label}</div>
            <div className="w-8 h-px bg-[#c8853a] mt-2" />
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

export default function Gallery() {
  return (
    <section id="galerie" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-px bg-[#c8853a]" />
                <span className="text-xs tracking-[0.3em] uppercase text-[#c8853a] font-medium">
                  Portfolio
                </span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#1a1a1a]">
                Notre galerie
              </h2>
            </div>
            <p className="text-[#666] max-w-sm leading-relaxed md:text-right">
              Chaque réalisation est unique. Découvrez quelques-uns de nos travaux
              et laissez-vous inspirer.
            </p>
          </div>
        </AnimatedSection>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-3 gap-4 h-auto">
          {galleryItems.map((item, i) => (
            <GalleryCard key={item.label} item={item} delay={i * 100} />
          ))}
        </div>

        {/* Instagram CTA */}
        <AnimatedSection delay={400}>
          <div className="mt-12 text-center">
            <a
              href="https://www.facebook.com/TlookByJulie"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-sm tracking-widest uppercase font-medium text-[#c8853a] hover:text-[#a96930] transition-colors group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Suivez-nous sur Facebook
              <span className="w-8 h-px bg-[#c8853a] group-hover:w-12 transition-all duration-300" />
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
