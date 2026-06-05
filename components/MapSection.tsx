import FadeIn from './FadeIn'

const MAPS_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2891.9!2d1.4730!3d43.5673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12aebb400d81f451%3A0x0!2s1+Chemin+des+Clotasses%2C+31400+Toulouse!5e0!3m2!1sfr!2sfr!4v1700000000000'

const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=1+Chemin+des+Clotasses+31400+Toulouse'

export default function MapSection() {
  return (
    <section className="bg-charcoal py-24">
      <div className="max-w-6xl mx-auto px-4">
        <FadeIn className="text-center mb-10">
          <span className="text-tomato font-body text-sm font-semibold tracking-widest uppercase mb-3 block">
            Nous trouver
          </span>
          <h2 className="section-title">
            Pizza Al Fredo — <span className="text-tomato">Pouvourville</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            1 chemin des Clotasses, 31400 Toulouse
          </p>
        </FadeIn>

        <FadeIn delay={0.05}>
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl shadow-black/30">
            {/* Iframe Google Maps — remplacer l'embed par une vraie clé API si nécessaire */}
            <iframe
              title="Localisation Pizza Al Fredo — 1 chemin des Clotasses, Toulouse"
              src={MAPS_EMBED}
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="text-center mt-6">
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <MapIcon />
            Ouvrir dans Google Maps
          </a>
        </FadeIn>
      </div>
    </section>
  )
}

function MapIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
      />
    </svg>
  )
}
