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

// Rates for the interventions quoted on estimate (travel, labour, multipoint locks).
// Amounts are HT; the cards show the TTC at the 10 % VAT rate of housing works,
// with the HT price as the professional price.
export type QuotePrice = {
  title: string;
  text: string;
  /** Amount HT, in euros. */
  ht: number;
  /** Prefix the amount with "à partir de". */
  from?: boolean;
};

export const quotePrices: QuotePrice[] = [
  {
    title: 'Déplacement',
    text: 'Déplacement sur place à Paris et en Île-de-France, avant tout travail.',
    ht: 65,
  },
  {
    title: 'Main-d’œuvre (par heure)',
    text: 'Facturée au temps passé, avec un forfait minimum d’une heure.',
    ht: 90,
  },
  {
    title: 'Serrure 3 points certifiée A2P',
    text: 'Fourniture et pose d’une serrure 3 points certifiée, pour une porte palière en étage.',
    ht: 545,
    from: true,
  },
  {
    title: 'Serrure 5 points certifiée A2P',
    text: 'Fourniture et pose d’une serrure 5 points certifiée, pour une porte plus exposée.',
    ht: 900,
    from: true,
  },
];

export const quotePricesNote =
  'Montants TTC pour les particuliers, TVA à 10 % comprise : taux réduit des travaux d’amélioration et d’entretien des logements achevés depuis plus de deux ans, lorsque les conditions légales sont réunies. Les professionnels paient les montants HT indiqués. Les serrures 3 et 5 points s’entendent « à partir de » : le montant définitif dépend de la porte, du modèle et des finitions, sur devis gratuit validé avant intervention.';

/** Amount TTC at the 10 % VAT rate. */
export const withVat = (ht: number) => Math.round(ht * 110) / 100;

/** French amount, two decimals only when needed: 65, 71,50, 599,50. */
export const euros = (amount: number) =>
  amount.toLocaleString('fr-FR', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
