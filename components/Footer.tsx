export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-deep-gray border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          {/* Identité */}
          <div>
            <p className="font-display text-xl text-off-white mb-1">Pizza Al Fredo</p>
            <p className="font-body text-cream/50 text-sm">Pizza artisanale à Pouvourville, Toulouse</p>
          </div>

          {/* Coordonnées */}
          <div className="flex flex-col sm:flex-row gap-6 text-sm font-body text-cream/60">
            <div className="flex items-center gap-2">
              <PinIcon />
              <span>1 chemin des Clotasses, 31400 Toulouse</span>
            </div>
            <div className="flex items-center gap-2">
              <PhoneIcon />
              <a href="tel:0628946651" className="hover:text-cream transition-colors">
                06 28 94 66 51
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-8 pt-6 flex flex-col sm:flex-row gap-2 items-center justify-between text-xs font-body text-cream/30">
          <p>© {year} Pizza Al Fredo. Tous droits réservés.</p>
          <p>Site vitrine one-page</p>
        </div>
      </div>
    </footer>
  )
}

function PinIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z"
      />
    </svg>
  )
}
