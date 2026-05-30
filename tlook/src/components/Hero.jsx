import { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0')
          entry.target.classList.remove('opacity-0', 'translate-y-8')
        }
      },
      { threshold: 0.1 }
    )
    if (heroRef.current) observer.observe(heroRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#faf7f4]">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#1a1a1a" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative circle */}
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-[#f0d9b0]/30 rounded-full -translate-x-20 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#e6bf80]/20 rounded-full -translate-x-20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div
            ref={heroRef}
            className="opacity-0 translate-y-8 transition-all duration-1000"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-px bg-[#c8853a]" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#c8853a] font-medium">
                Salon de Coiffure — Liège
              </span>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-[#1a1a1a] leading-[1.1] mb-6">
              L'art de sublimer
              <span className="block italic text-[#c8853a]">votre beauté</span>
            </h1>

            <p className="text-[#666] text-lg leading-relaxed mb-10 max-w-lg">
              Chez Tlook by Julie, chaque visite est une expérience unique.
              Coupes créatives, colorations tendance et soins personnalisés
              pour révéler votre plus belle version.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+3243435104" className="btn-primary text-center">
                Prendre rendez-vous
              </a>
              <a href="#services" className="btn-outline text-center">
                Nos services
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-12 mt-14 pt-10 border-t border-[#e8e0d8]">
              <div>
                <div className="font-serif text-4xl font-medium text-[#1a1a1a]">4.7</div>
                <div className="text-xs text-[#999] tracking-widest uppercase mt-1">Note Google</div>
              </div>
              <div className="w-px bg-[#e8e0d8]" />
              <div>
                <div className="font-serif text-4xl font-medium text-[#1a1a1a]">71+</div>
                <div className="text-xs text-[#999] tracking-widest uppercase mt-1">Avis clients</div>
              </div>
              <div className="w-px bg-[#e8e0d8]" />
              <div>
                <div className="font-serif text-4xl font-medium text-[#1a1a1a]">10+</div>
                <div className="text-xs text-[#999] tracking-widest uppercase mt-1">Années d'expérience</div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Main image placeholder with elegant design */}
              <div className="relative w-full aspect-[3/4] bg-gradient-to-br from-[#e6bf80]/30 via-[#f0d9b0]/20 to-[#daa054]/10 overflow-hidden">
                {/* Decorative elements inside */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-serif text-8xl italic text-[#c8853a]/20 leading-none">T</div>
                    <div className="mt-4 w-16 h-px bg-[#c8853a]/30 mx-auto" />
                  </div>
                </div>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#faf7f4]/60 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -left-12 bg-white shadow-xl p-6 w-56">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-[#c8853a] fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-[#666] leading-relaxed italic">
                  "Superbe résultat, accueil chaleureux, je recommande vivement !"
                </p>
                <div className="mt-3 text-[10px] tracking-widest uppercase text-[#999]">Ascension G.</div>
              </div>

              {/* Tag */}
              <div className="absolute -top-4 -right-4 bg-[#c8853a] text-white px-5 py-2.5 text-xs tracking-widest uppercase font-medium">
                Ouvert Mar — Sam
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-8 bg-[#c8853a]/50" />
        <span className="text-[10px] tracking-widest uppercase text-[#999]">Défiler</span>
      </div>
    </section>
  )
}
