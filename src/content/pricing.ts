// Fixed door-opening prices, travel and labour included, parts extra.
// Consumers are quoted TTC; professionals pay the same amount HT (prices below are
// the TTC ones, i.e. 99 for a consumer is 99 € TTC and 99 € HT for a professional).
export const openingPrices = [
  {
    title: 'Porte claquée',
    text: 'Porte fermée sans tour de clé : ouverture sans dégât.',
    price: 99,
  },
  {
    title: 'Porte verrouillée sans label',
    text: 'Porte fermée à clé, serrure non certifiée (sans label A2P).',
    price: 149,
  },
  {
    title: 'Porte verrouillée avec label ou dysfonctionnement',
    text: 'Serrure certifiée A2P, ou serrure bloquée ou défectueuse.',
    price: 199,
  },
];

export const openingPricesNote =
  'Prix fixes, déplacement et main-d’œuvre inclus. Montants TTC pour les particuliers ; pour les professionnels, mêmes montants HT. Pièces éventuelles en supplément, sur devis gratuit et validé avant intervention.';
