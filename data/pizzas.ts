export type Pizza = {
  id: number
  name: string
  ingredients: string
  price: number
  base: 'tomate' | 'creme'
}

export const PIZZA_PRICE = 13

export const pizzasTomate: Pizza[] = [
  { id: 1,  name: 'Margherita',      base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, mozzarella, olives noires' },
  { id: 2,  name: 'Margherita Jambon', base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, jambon supérieur, mozzarella, olives noires' },
  { id: 3,  name: 'Regina',          base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, jambon supérieur, champignons frais, mozzarella, olives noires' },
  { id: 4,  name: 'Royale',          base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, lardons, jambon supérieur, oignons, champignons frais, mozzarella, olives noires' },
  { id: 5,  name: '4 Fromages',      base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, chèvre, gorgonzola, emmental, mozzarella' },
  { id: 6,  name: 'Américaine',      base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, bœuf haché, poivrons, oignons confits, mozzarella' },
  { id: 7,  name: 'Buffalo',         base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, lardons, bœuf haché, champignons, mozzarella, olives noires' },
  { id: 8,  name: 'Romaine',         base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, poulet tex-mex, chorizo doux, crème, mozzarella, olives noires' },
  { id: 9,  name: 'Londonienne',     base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, bacon, oignons confits, mozzarella, olives noires, sauce barbecue' },
  { id: 10, name: 'Gersoise',        base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, gésiers de canard, champignons frais, mozzarella, ail, persil' },
  { id: 11, name: 'Magret',          base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, magret séché, champignons frais, mozzarella, olives noires, ail' },
  { id: 12, name: 'Chorizo',         base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, chorizo doux, poivrons, oignons confits, mozzarella, olives noires' },
  { id: 13, name: 'Orientale',       base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, merguez, poivrons, oignons confits, mozzarella, olives noires' },
  { id: 14, name: '4 Saisons',       base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, artichaut, champignons frais, aubergine, jambon supérieur, mozzarella, olives noires' },
  { id: 15, name: 'Végétarienne',    base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, artichaut, champignons frais, aubergine, mozzarella, olives noires' },
  { id: 16, name: 'Fruits de mer',   base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, moules, calamars, crevettes, mozzarella, olives noires, ail' },
  { id: 17, name: 'Al Fredo',        base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, champignons frais, jambon de Parme, mozzarella, olives noires' },
  { id: 18, name: 'Sicilienne',      base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, anchois marinés, champignons frais, olives noires, ail, câpres' },
  { id: 19, name: 'Thonella',        base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, thon, poivrons, oignons confits, crème, mozzarella, olives noires' },
  { id: 20, name: 'Basquaise',       base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, poulet tex-mex, poivrons, oignons confits, olives noires' },
  { id: 21, name: 'Chèvre Miel',     base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, chèvre, miel, crème, mozzarella' },
  { id: 22, name: 'Kebab',           base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, viande de kebab, oignons confits, crème, mozzarella, olives noires, sauce blanche' },
  { id: 23, name: 'Campagnarde',     base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, emmental, jambon supérieur, crème fraîche, œuf' },
  { id: 24, name: 'Camparone',       base: 'tomate', price: PIZZA_PRICE, ingredients: 'Sauce tomate, champignons frais, lardons, tomates, mozzarella, olives noires' },
]

export const pizzasCreme: Pizza[] = [
  { id: 1, name: 'Saumon',       base: 'creme', price: PIZZA_PRICE, ingredients: 'Crème, champignons frais, oignons confits, mozzarella, persillade' },
  { id: 2, name: 'Roquefort',    base: 'creme', price: PIZZA_PRICE, ingredients: 'Crème, jambon supérieur, roquefort, mozzarella, persil' },
  { id: 3, name: 'Italiana',     base: 'creme', price: PIZZA_PRICE, ingredients: 'Crème, jambon supérieur, chorizo, chèvre, mozzarella, olives noires' },
  { id: 4, name: 'Coppa',        base: 'creme', price: PIZZA_PRICE, ingredients: 'Crème, champignons frais, coppa, mozzarella, olives noires, ail' },
  { id: 5, name: 'Paysanne',     base: 'creme', price: PIZZA_PRICE, ingredients: 'Crème, gésiers de canard, lardons, champignons frais, persillade' },
  { id: 6, name: 'Savoyarde',    base: 'creme', price: PIZZA_PRICE, ingredients: 'Crème, lardons, oignons confits, pommes de terre, reblochon, mozzarella' },
  { id: 7, name: '4 Fromages',   base: 'creme', price: PIZZA_PRICE, ingredients: 'Crème, chèvre, gorgonzola, emmental, mozzarella' },
  { id: 8, name: 'Indienne',     base: 'creme', price: PIZZA_PRICE, ingredients: 'Crème, poulet au curry, oignons confits, ananas, mozzarella, olives noires' },
  { id: 9, name: 'Chevrette',    base: 'creme', price: PIZZA_PRICE, ingredients: 'Crème, jambon supérieur, chèvre, miel, mozzarella' },
]
