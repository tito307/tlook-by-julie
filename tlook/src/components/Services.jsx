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

const services = [
  {
    category: 'Coiffure Femme',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 9.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zM12 13v8M8 17h8" />
      </svg>
    ),
    items: [
      { name: 'Coupe + Brushing', desc: 'Coupe tendance et mise en forme' },
      { name: 'Shampoing + Brushing', desc: 'Lavage et séchage professionnel' },
      { name: 'Coiffure de mariage', desc: 'Créations pour vos grands jours' },
      { name: 'Coupe + Séchage', desc: 'Coupe et séchage naturel' },
    ],
  },
  {
    category: 'Colorations',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
      </svg>
    ),
    items: [
      { name: 'Coloration globale', desc: 'Changement de couleur complet' },
      { name: 'Balayage', desc: 'Éclaircissement naturel et lumineux' },
      { name: 'Mèches', desc: 'Reflets et luminosité' },
      { name: 'Ombre hair', desc: 'Dégradé de couleur moderne' },
    ],
  },
  {
    category: 'Soins & Traitements',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5z" />
      </svg>
    ),
    items: [
      { name: 'Soin hydratant', desc: 'Nutrition et brillance intense' },
      { name: 'Masque réparateur', desc: 'Reconstruction des fibres' },
      { name: 'Soin kératine', desc: 'Lissage et gainage' },
      { name: 'Soin du cuir chevelu', desc: 'Traitement personnalisé' },
    ],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 bg-[#faf7f4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#c8853a]" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#c8853a] font-medium">
                Nos prestations
              </span>
              <div className="w-12 h-px bg-[#c8853a]" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#1a1a1a] mb-4">
              Tous nos services
            </h2>
            <p className="text-[#666] max-w-lg leading-relaxed">
              Des prestations professionnelles adaptées à chaque type de cheveux,
              réalisées avec les meilleurs produits du marché.
            </p>
          </div>
        </AnimatedSection>

        {/* Services grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, si) => (
            <AnimatedSection key={service.category} delay={si * 150}>
              <div className="bg-white border border-[#f0e8e0] p-8 group hover:border-[#c8853a] transition-colors duration-300 h-full flex flex-col">
                <div className="text-[#c8853a] mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="font-serif text-xl font-medium text-[#1a1a1a] mb-6">
                  {service.category}
                </h3>
                <ul className="flex flex-col gap-4 flex-1">
                  {service.items.map((item) => (
                    <li key={item.name} className="flex items-start gap-3 pb-4 border-b border-[#f5f0ea] last:border-0 last:pb-0">
                      <div className="w-1 h-1 bg-[#c8853a] rounded-full mt-2 shrink-0" />
                      <div>
                        <div className="text-sm font-medium text-[#1a1a1a]">{item.name}</div>
                        <div className="text-xs text-[#999] mt-0.5">{item.desc}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={600}>
          <div className="mt-16 bg-[#1a1a1a] p-12 text-center text-white">
            <div className="font-serif text-3xl md:text-4xl font-medium mb-4">
              Prêt(e) pour votre transformation ?
            </div>
            <p className="text-[#aaa] mb-8 max-w-md mx-auto">
              Contactez-nous pour prendre rendez-vous. Notre équipe est à votre écoute.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+3243435104"
                className="bg-[#c8853a] text-white px-10 py-4 text-sm tracking-widest uppercase font-medium hover:bg-[#a96930] transition-colors duration-300"
              >
                04 343 51 04
              </a>
              <a
                href="#contact"
                className="border border-white/30 text-white px-10 py-4 text-sm tracking-widest uppercase font-medium hover:border-white hover:bg-white/10 transition-all duration-300"
              >
                Nous contacter
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
