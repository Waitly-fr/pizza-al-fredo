import FadeIn from './FadeIn'

export default function OrderSection() {
  return (
    <section
      id="contact"
      className="py-24 bg-tomato relative overflow-hidden"
    >
      {/* Texture subtile */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='1'/%3E%3C/g%3E%3C/svg%3E\")" }}
      />

      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <FadeIn>
          <span className="inline-block bg-white/20 text-off-white text-xs font-body font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
            Commander maintenant
          </span>
        </FadeIn>

        <FadeIn delay={0.05}>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-off-white leading-tight mb-4">
            Une envie de pizza ce soir ?
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="font-body text-off-white/80 text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Passez commande directement par téléphone et venez récupérer votre pizza à Pouvourville.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <a
            href="tel:0628946651"
            className="inline-flex items-center gap-3 bg-off-white text-tomato font-body font-bold text-lg px-8 py-4 rounded-full hover:bg-cream transition-all duration-200 hover:scale-105 active:scale-95 shadow-2xl"
          >
            <PhoneIcon />
            Appeler le 06 28 94 66 51
          </a>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="font-body text-off-white/60 text-sm mt-6 flex items-center justify-center gap-2">
            <InfoIcon />
            Commande par téléphone uniquement.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}

function PhoneIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z"
      />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  )
}
