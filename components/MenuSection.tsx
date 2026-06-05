'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { pizzasTomate, pizzasCreme, PIZZA_PRICE } from '@/data/pizzas'
import PizzaCard from './PizzaCard'
import FadeIn from './FadeIn'

type Tab = 'tomate' | 'creme'

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState<Tab>('tomate')

  const pizzas = activeTab === 'tomate' ? pizzasTomate : pizzasCreme

  return (
    <section id="carte" className="py-24 bg-charcoal relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-tomato/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4">
        {/* En-tête */}
        <FadeIn className="text-center mb-12">
          <span className="text-tomato font-body text-sm font-semibold tracking-widest uppercase mb-3 block">
            La carte
          </span>
          <h2 className="section-title">
            La carte des <span className="text-tomato">pizzas</span>
          </h2>
          <p className="section-subtitle mx-auto text-center mt-4">
            Toutes les pizzas sont proposées en taille unique{' '}
            <strong className="text-cream font-semibold">33 cm — {PIZZA_PRICE} €</strong>
          </p>
        </FadeIn>

        {/* Onglets */}
        <FadeIn delay={0.05} className="flex justify-center mb-10">
          <div className="inline-flex bg-deep-gray border border-white/10 rounded-full p-1 gap-1">
            {(['tomate', 'creme'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-2.5 rounded-full font-body font-semibold text-sm transition-all duration-200 ${
                  activeTab === tab
                    ? 'text-off-white'
                    : 'text-cream/50 hover:text-cream/80'
                }`}
              >
                {activeTab === tab && (
                  <motion.span
                    layoutId="tab-bg"
                    className="absolute inset-0 bg-tomato rounded-full"
                    style={{ zIndex: -1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {tab === 'tomate' ? '🍅 Base tomate' : '🤍 Base crème'}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Grille pizzas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
          >
            {pizzas.map((pizza) => (
              <PizzaCard key={`${pizza.base}-${pizza.id}`} pizza={pizza} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA commander */}
        <FadeIn delay={0.1} className="text-center mt-14">
          <p className="font-body text-cream/60 text-sm mb-4">
            Vous avez fait votre choix ?
          </p>
          <a href="tel:0628946651" className="btn-primary text-base px-8 py-4">
            <PhoneIcon />
            Commander par téléphone
          </a>
        </FadeIn>
      </div>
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
