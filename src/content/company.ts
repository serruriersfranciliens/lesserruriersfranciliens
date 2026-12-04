import { Award, BadgeEuro, Clock, FileCheck } from '@lucide/astro';

// Company facts. Values marked TODO must be confirmed by the client
// (see QUESTIONS.md).

export const company = {
  name: 'Les Serruriers Franciliens',
  tagline: 'Serrurerie & blindage en Île-de-France',
  // Landline shown on the site for calls. Non-breaking spaces: the number never breaks
  // over two lines, whatever the layout.
  phone: '01\u00a070\u00a007\u00a020\u00a000',
  phoneHref: 'tel:+33170072000',
  phoneE164: '+33170072000',
  email: 'serruriersfranciliens@gmail.com',
  // Mobile number used only for WhatsApp (+33 6 30 93 52 88).
  whatsappHref: 'https://wa.me/33630935288',
  social: {
    instagram: 'https://www.instagram.com/les_serruriers_franciliens/',
    facebook: 'https://www.facebook.com/profile.php?id=61560218402796',
  },
  hours: '7 jours sur 7, de 8h à 22h',
  hoursShort: '7j/7 · 8h–22h',
  zone: 'Toute l’Île-de-France',
  departments: [
    { code: '75', name: 'Paris' },
    { code: '77', name: 'Seine-et-Marne' },
    { code: '78', name: 'Yvelines' },
    { code: '91', name: 'Essonne' },
    { code: '92', name: 'Hauts-de-Seine' },
    { code: '93', name: 'Seine-Saint-Denis' },
    { code: '94', name: 'Val-de-Marne' },
    { code: '95', name: 'Val-d’Oise' },
  ],
  // Source: Annuaire des Entreprises (INSEE / INPI), checked 2026-11-11.
  legal: {
    legalName: 'LES SERRURIERS FRANCILIENS',
    legalForm: 'SAS (société par actions simplifiée) au capital de 1 200 €',
    address: '60 rue François Ier, 75008 Paris',
    streetAddress: '60 rue François Ier',
    postalCode: '75008',
    city: 'Paris',
    siren: '994 060 275',
    siret: '994 060 275 00017',
    vat: 'FR33 994 060 275',
    registry: 'Immatriculée au Registre national des entreprises (RNE) le 4 décembre 2025',
    naf: '43.32B – Travaux de menuiserie métallique et serrurerie',
    director: 'Guillaume Hayoun',
    // RC Pro + décennale. Contract may change in 2027.
    insurance: {
      insurer: 'ERGO',
      contract: 'Probat Création',
      policyNumber: '26016542184',
      coverage: 'France métropolitaine',
    },
    // Consumer mediator (CM2C). Its contact details are published as given by CM2C
    // in the CGV (§10) and the legal notice (§2.16).
    mediator: {
      name: 'CM2C – Centre de la Médiation de la Consommation de Conciliateurs de Justice',
      shortName: 'CM2C',
      address: '49 rue de Ponthieu, 75008 Paris',
      phone: '01\u00a089\u00a047\u00a000\u00a014',
      phoneHref: 'tel:+33189470014',
      email: 'litiges@cm2c.net',
      claimUrl: 'https://www.cm2c.net/declarer-un-litige.php',
    },
  },
} as const;

export const commitments = [
  {
    icon: FileCheck,
    title: 'Devis gratuit',
    text: 'Gratuit et sans engagement, détaillé avant toute intervention.',
  },
  {
    icon: Award,
    title: 'Artisans qualifiés',
    text: 'Des serruriers confirmés, formés aux équipements de sécurité certifiés.',
  },
  {
    icon: Clock,
    title: 'Intervention 7j/7',
    text: 'De 8h à 22h, pour vos urgences comme pour vos travaux planifiés.',
  },
  {
    icon: BadgeEuro,
    title: 'Tarifs clairs',
    text: 'Des prix garantis et compétitifs, annoncés avant le début des travaux.',
  },
];

export const processSteps = [
  {
    title: 'Votre demande',
    text: 'Par téléphone, formulaire ou WhatsApp. Joignez des photos de la porte ou de la serrure : nous gagnons un temps précieux.',
  },
  {
    title: 'Diagnostic & devis gratuit',
    text: 'Nous qualifions le besoin et vous adressons un devis détaillé, ou nous intervenons directement en cas d’urgence.',
  },
  {
    title: 'Validation',
    text: 'Vous validez le devis ou le bon de commande. Aucun travail n’est engagé sans votre accord.',
  },
  {
    title: 'Intervention',
    text: 'Un artisan qualifié intervient avec le matériel adapté, dans le respect des lieux et des occupants.',
  },
  {
    title: 'Compte-rendu',
    text: 'Attestation de fin de travaux, photos avant/après et remise des clés : tout est tracé pour votre dossier.',
  },
] as const;

export const charter = [
  {
    title: 'Transparence',
    text: 'Un devis écrit et détaillé avant tout engagement. Pas de surprise sur la facture.',
  },
  {
    title: 'Réactivité',
    text: 'Une réponse rapide à chaque demande et des délais annoncés, puis respectés.',
  },
  {
    title: 'Matériel certifié',
    text: 'Des cylindres, serrures et blindages sélectionnés, conformes aux normes en vigueur.',
  },
  {
    title: 'Travail soigné',
    text: 'Interventions propres, sans dégât inutile, dans le respect des parties communes et des occupants.',
  },
  {
    title: 'Conseil',
    text: 'Une solution adaptée au bien, à l’usage et au budget, pas la plus chère.',
  },
] as const;
