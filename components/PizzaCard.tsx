import type { Pizza } from '@/data/pizzas'

type Props = {
  pizza: Pizza
}

export default function PizzaCard({ pizza }: Props) {
  return (
    <div className="card group flex gap-4 items-start">
      {/* Numéro */}
      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-tomato/15 border border-tomato/25 text-tomato text-xs font-body font-bold flex items-center justify-center group-hover:bg-tomato group-hover:text-off-white transition-all duration-200">
        {pizza.id}
      </span>

      {/* Contenu */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base md:text-lg text-off-white leading-snug">
            {pizza.name}
          </h3>
          <span className="flex-shrink-0 font-body font-bold text-tomato text-sm mt-0.5">
            {pizza.price} €
          </span>
        </div>
        <p className="font-body text-cream/55 text-sm leading-relaxed mt-1">
          {pizza.ingredients}
        </p>
      </div>
    </div>
  )
}
