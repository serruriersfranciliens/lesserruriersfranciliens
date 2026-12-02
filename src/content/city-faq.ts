import type { City } from './cities';
import { company } from './company';
import type { Housing } from './city-texts';

/** The building type most calls come from, phrased for a sentence. */
const housingFocus: Record<Housing, string> = {
  pavillons: 'des portes d’entrée de maisons',
  haussmannien: 'des portes palières d’immeubles anciens',
  faubourien: 'des portes palières d’immeubles de faubourg',
  'grands-ensembles': 'des portes de hall et de caves de résidences collectives',
  recent: 'des cylindres de résidences récentes',
  'locaux-pro': 'des accès de locaux professionnels',
};

/**
 * Three city-specific questions around urgent lock work. They are rendered on the page and
 * emitted as FAQPage JSON-LD (see `buildJsonLd` in seo.ts).
 */
export function cityFaq(city: City): { question: string; answer: string }[] {
  const where = city.locative;
  const dominant = housingFocus[city.housing[0]];
  return [
    {
      question: `Un déblocage de porte urgent ${where}, comment ça se passe ?`,
      answer: `Vous nous appelez, nous qualifions la demande au téléphone — porte claquée, clé cassée dans le cylindre, serrure bloquée ou porte forcée — et nous donnons un créneau. La plupart des demandes ${where} concerne ${dominant}. Sur place, l’ouverture se fait sans dégât quand la porte et la serrure le permettent.`,
    },
    {
      question: `Combien coûte un déblocage de porte urgent ${where} ?`,
      answer: `Nos tarifs d’ouverture sont fixes, déplacement et main-d’œuvre compris : 99 € pour une porte claquée, 149 € pour une porte verrouillée dont la serrure n’est pas certifiée A2P, 199 € pour une serrure certifiée ou un dysfonctionnement. Les pièces éventuelles sont chiffrées sur devis validé avant l’intervention.`,
    },
    {
      question: `Intervenez-vous en urgence ${where} le week-end ?`,
      answer: `Oui : nous intervenons ${company.hours.toLowerCase()}. Les urgences passent en priorité — porte claquée, clé cassée, sécurisation après effraction — et les travaux planifiés sont programmés avec vous selon vos disponibilités.`,
    },
  ];
}

/** The urgent interventions promoted at the top of every city page. */
export const urgentCases = [
  'Porte claquée',
  'Clé cassée ou perdue',
  'Serrure bloquée',
  'Après effraction',
] as const;
