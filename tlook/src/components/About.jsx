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

export default function About() {
  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: image/visual */}
          <AnimatedSection>
            <div className="relative">
              <div className="relative aspect-square bg-[#faf7f4] overflow-hidden">
                {/* Abstract decorative visual */}
                <div className="absolute inset-0 flex items-end justify-center pb-12">
                  <div className="relative">
                    {/* Scissors icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-40 h-40 text-[#c8853a]/15" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm0 12c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm6-7.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5zM19 3l-6 6 2 2 7-7V3h-3z"/>
                    </svg>
                  </div>
                </div>
                {/* Geometric shapes */}
                <div className="absolute top-8 left-8 w-24 h-24 border border-[#c8853a]/20" />
                <div className="absolute top-12 left-12 w-24 h-24 border border-[#c8853a]/10" />
                <div className="absolute bottom-8 right-8 w-32 h-32 bg-[#c8853a]/5" />

                {/* Central text art */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-serif text-[120px] leading-none font-medium text-[#c8853a]/10">J</span>
                  <div className="w-20 h-px bg-[#c8853a]/20 -mt-4" />
                  <span className="text-[10px] tracking-[0.4em] uppercase text-[#c8853a]/30 mt-3">Julie</span>
                </div>
              </div>

              {/* Experience badge */}
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-[#c8853a] flex flex-col items-center justify-center text-white">
                <span className="font-serif text-4xl font-medium">10</span>
                <span className="text-[9px] tracking-[0.2em] uppercase mt-1 text-center leading-tight">ans<br/>d'expertise</span>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: content */}
          <div>
            <AnimatedSection delay={100}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-px bg-[#c8853a]" />
                <span className="text-xs tracking-[0.3em] uppercase text-[#c8853a] font-medium">
                  Notre histoire
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#1a1a1a] leading-tight mb-6">
                Votre salon de confiance
                <span className="block italic text-[#c8853a]">au cœur de Liège</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <p className="text-[#666] leading-relaxed mb-6">
                Tlook by Julie est un salon de coiffure chaleureux et créatif
                situé à Grivegnée, Liège. Julie et son équipe vous accueillent
                dans un espace pensé pour votre bien-être et votre transformation.
              </p>
              <p className="text-[#666] leading-relaxed mb-10">
                Passionnées par leur métier, elles sont à l'écoute de chacun(e)
                pour offrir des prestations sur-mesure — de la coupe à la coloration,
                en passant par les soins et les coiffures de fête.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: '✂️', label: 'Coupes créatives', desc: 'Tendances et personnalisées' },
                  { icon: '🎨', label: 'Colorations', desc: 'Balayage, mèches, ombre' },
                  { icon: '💆', label: 'Soins capillaires', desc: 'Hydratation & brillance' },
                  { icon: '✨', label: 'Coiffures événement', desc: 'Mariages & occasions' },
                ].map((item) => (
                  <div key={item.label} className="flex gap-4 items-start p-4 bg-[#faf7f4] border border-[#f0e8e0]">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <div className="font-medium text-[#1a1a1a] text-sm">{item.label}</div>
                      <div className="text-[#999] text-xs mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
