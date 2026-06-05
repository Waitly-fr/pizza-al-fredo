import FadeIn from './FadeIn'

const pillars = [
  {
    icon: '🍕',
    title: 'Artisanal',
    text: 'Pizzas préparées avec soin et savoir-faire, comme chez un vrai pizzaiolo.',
  },
  {
    icon: '🫶',
    title: 'Généreux',
    text: 'Des recettes gourmandes, bien garnies, pleines de goût et de générosité.',
  },
  {
    icon: '📍',
    title: 'Local',
    text: 'Une adresse de proximité au cœur du quartier de Pouvourville, Toulouse.',
  },
]

export default function AboutSection() {
  return (
    <section id="histoire" className="py-24 bg-deep-gray relative overflow-hidden">
      {/* Décoration de fond */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-tomato/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-basil/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Texte */}
          <div>
            <FadeIn>
              <span className="text-tomato font-body text-sm font-semibold tracking-widest uppercase mb-3 block">
                Notre histoire
              </span>
            </FadeIn>
            <FadeIn delay={0.05}>
              <h2 className="section-title mb-6">
                Les délices de l&apos;Italie au cœur de{' '}
                <span className="text-tomato">Pouvourville</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="font-body text-cream/75 text-base md:text-lg leading-relaxed mb-6">
                Depuis 2014, Pizza Al Fredo régale le quartier de Pouvourville avec des pizzas
                artisanales préparées avec soin. Une pâte savoureuse, des garnitures généreuses,
                de la mozzarella de qualité et l&apos;esprit chaleureux d&apos;une vraie pizzeria
                de proximité.
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <a href="tel:0628946651" className="btn-primary">
                Nous appeler
              </a>
            </FadeIn>
          </div>

          {/* Blocs réassurance */}
          <div className="grid sm:grid-cols-1 gap-4">
            {pillars.map((p, i) => (
              <FadeIn key={p.title} delay={0.1 + i * 0.08} direction="left">
                <div className="card flex gap-4 items-start">
                  <span className="text-3xl flex-shrink-0 mt-0.5">{p.icon}</span>
                  <div>
                    <h3 className="font-display text-xl text-off-white mb-1">{p.title}</h3>
                    <p className="font-body text-cream/65 text-sm leading-relaxed">{p.text}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
