'use client'

import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
}

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image — remplacer l'URL par une photo locale si disponible */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=1600&q=80')",
        }}
      />
      {/* Overlay gradient sombre */}
      <div className="absolute inset-0 bg-hero-gradient" />
      {/* Grain texture subtil */}
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="inline-flex items-center gap-2 bg-tomato/20 border border-tomato/40 text-cream text-xs font-body font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-tomato animate-pulse" />
          Depuis 2014 · Pouvourville, Toulouse
        </motion.div>

        {/* Titre H1 */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.1}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-off-white leading-tight mb-6"
        >
          Pizza artisanale
          <br />
          <span className="text-tomato">à Pouvourville</span>
        </motion.h1>

        {/* Sous-titre */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.2}
          className="font-body text-cream/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8"
        >
          Depuis 2014, Pizza Al Fredo prépare des pizzas généreuses, savoureuses et faites avec
          passion au cœur du quartier de Pouvourville, à Toulouse.
        </motion.p>

        {/* Pills de réassurance */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.3}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {['Pizzas traditionnelles', 'Base tomate & base crème', 'Commande par téléphone'].map(
            (tag) => (
              <span
                key={tag}
                className="bg-white/10 border border-white/10 text-cream/90 text-xs font-body px-3 py-1.5 rounded-full"
              >
                {tag}
              </span>
            )
          )}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.4}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="tel:0628946651"
            className="btn-primary text-base px-8 py-4 shadow-xl shadow-tomato/20"
          >
            <PhoneIcon />
            Commander par téléphone
          </a>
          <a href="#carte" className="btn-secondary text-base px-8 py-4">
            Voir la carte
            <ChevronDown />
          </a>
        </motion.div>

        {/* Téléphone visible */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.5}
          className="mt-8"
        >
          <a
            href="tel:0628946651"
            className="font-display text-2xl md:text-3xl text-cream hover:text-off-white transition-colors tracking-wide"
          >
            06 28 94 66 51
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-cream/40 text-xs font-body tracking-widest uppercase">Défiler</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown className="text-cream/40 w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}

function PhoneIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z"
      />
    </svg>
  )
}

function ChevronDown({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
}
