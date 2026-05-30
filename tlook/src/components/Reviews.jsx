import { useEffect, useRef, useState } from 'react'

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

const reviews = [
  {
    name: 'Ascension Gonzalez',
    rating: 5,
    date: 'il y a 2 mois',
    text: 'Comment vous dire... juste un superbe résultat. Elles ont super bien rattrapé un mauvais service ailleurs. Première expérience très concluante. Accueil, amabilité, travail, efficacité — tout pour me satisfaire !',
    initials: 'AG',
    color: 'bg-[#c8853a]',
  },
  {
    name: 'Valerie Marechal',
    rating: 5,
    date: 'il y a 5 mois',
    text: "J'ai été deux fois et deux fois j'ai été bien accueillie. Elles sont, toutes les deux, à l'écoute de leurs clients(es). Je reviendrai avec plaisir !",
    initials: 'VM',
    color: 'bg-[#1a1a1a]',
  },
  {
    name: 'Katja',
    rating: 5,
    date: 'il y a 7 mois',
    text: 'Mieux qu\'un psy ! Pour changer de tête. Aux petits soins. Je suis toujours ressortie enchantée. Une équipe au top !',
    initials: 'K',
    color: 'bg-[#875029]',
  },
  {
    name: 'Sophie D.',
    rating: 5,
    date: 'il y a 1 mois',
    text: 'Excellente coiffeuse, très professionnelle et talentueuse. Mon balayage est absolument magnifique. Je recommande à 100% !',
    initials: 'SD',
    color: 'bg-[#c8853a]',
  },
  {
    name: 'Marie-Claude F.',
    rating: 5,
    date: 'il y a 3 mois',
    text: 'Julie est une artiste ! Résultat impeccable à chaque visite. Le salon est agréable, l\'ambiance chaleureuse. Une adresse à ne pas manquer.',
    initials: 'MF',
    color: 'bg-[#1a1a1a]',
  },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-[#c8853a] fill-current' : 'text-[#e8e0d8] fill-current'}`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0)

  const nextReview = () => setActiveIndex((prev) => (prev + 1) % reviews.length)
  const prevReview = () => setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length)

  return (
    <section id="avis" className="py-28 bg-[#faf7f4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <AnimatedSection>
          <div className="flex flex-col items-center text-center mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#c8853a]" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#c8853a] font-medium">
                Témoignages
              </span>
              <div className="w-12 h-px bg-[#c8853a]" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-[#1a1a1a] mb-4">
              Ce que disent nos clients
            </h2>
            {/* Google rating */}
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="font-serif text-2xl font-medium text-[#1a1a1a]">4.7 / 5</span>
              </div>
              <div className="w-px h-6 bg-[#e8e0d8]" />
              <StarRating rating={5} />
              <div className="w-px h-6 bg-[#e8e0d8]" />
              <span className="text-sm text-[#666]">71 avis Google</span>
            </div>
          </div>
        </AnimatedSection>

        {/* Reviews grid desktop */}
        <div className="hidden md:grid grid-cols-3 gap-6 mb-10">
          {reviews.slice(0, 3).map((review, i) => (
            <AnimatedSection key={review.name} delay={i * 100}>
              <div className="bg-white border border-[#f0e8e0] p-8 flex flex-col h-full hover:border-[#c8853a] transition-colors duration-300">
                <StarRating rating={review.rating} />
                <p className="text-[#444] text-sm leading-relaxed mt-5 flex-1 italic">
                  "{review.text}"
                </p>
                <div className="mt-6 pt-6 border-t border-[#f0e8e0] flex items-center gap-3">
                  <div className={`w-10 h-10 ${review.color} rounded-full flex items-center justify-center text-white text-xs font-medium shrink-0`}>
                    {review.initials}
                  </div>
                  <div>
                    <div className="font-medium text-[#1a1a1a] text-sm">{review.name}</div>
                    <div className="text-xs text-[#999]">Google · {review.date}</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Carousel for mobile */}
        <div className="md:hidden">
          <AnimatedSection>
            <div className="bg-white border border-[#f0e8e0] p-8">
              <StarRating rating={reviews[activeIndex].rating} />
              <p className="text-[#444] text-sm leading-relaxed mt-5 italic min-h-[120px]">
                "{reviews[activeIndex].text}"
              </p>
              <div className="mt-6 pt-6 border-t border-[#f0e8e0] flex items-center gap-3">
                <div className={`w-10 h-10 ${reviews[activeIndex].color} rounded-full flex items-center justify-center text-white text-xs font-medium`}>
                  {reviews[activeIndex].initials}
                </div>
                <div>
                  <div className="font-medium text-[#1a1a1a] text-sm">{reviews[activeIndex].name}</div>
                  <div className="text-xs text-[#999]">Google · {reviews[activeIndex].date}</div>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-3 mt-6">
              <button onClick={prevReview} className="w-10 h-10 border border-[#e8e0d8] flex items-center justify-center hover:border-[#c8853a] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              {reviews.map((_, i) => (
                <button key={i} onClick={() => setActiveIndex(i)} className={`w-2 h-2 rounded-full transition-all ${i === activeIndex ? 'bg-[#c8853a] w-6' : 'bg-[#e8e0d8]'}`} />
              ))}
              <button onClick={nextReview} className="w-10 h-10 border border-[#e8e0d8] flex items-center justify-center hover:border-[#c8853a] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </AnimatedSection>
        </div>

        {/* Leave a review CTA */}
        <AnimatedSection delay={400}>
          <div className="mt-8 text-center">
            <a
              href="https://g.page/r/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-medium text-[#999] hover:text-[#c8853a] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Laisser un avis Google
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
