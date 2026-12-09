// Answer pages: one real question per page, answered in the first two sentences, then
// developed, sourced and linked to the service pages.
//
// Rules for this file:
// - the `answer` field must be a standalone, quotable answer: a search engine or an AI
//   assistant should be able to lift it as is;
// - every figure comes from `pricing.ts` or from a named legal/technical source, never
//   from memory: no invented price, no invented duration;
// - `sources` are public, stable URLs, linked on the page (they are the machine-checkable
//   part of the "provenance" signal).
import { euros, openingPrices, quotePrices, withVat } from './pricing';

export type GuideSource = { label: string; url: string };

export type GuideTable = { caption: string; head: string[]; rows: string[][] };

export type GuideSection = {
  title: string;
  paragraphs: string[];
  list?: string[];
  table?: GuideTable;
};

export type Guide = {
  slug: string;
  /** The question, written as people ask it. Used as the H1. */
  question: string;
  /** Direct answer, 1-2 sentences, figure included when there is one. */
  answer: string;
  sections: GuideSection[];
  sources: GuideSource[];
  faq: { question: string; answer: string }[];
  /** Slugs of related guides, rendered as internal links. */
  related: string[];
  /** Date of the last content review (ISO). */
  reviewed: string;
};

const REVIEWED = '2026-12-09';

// Shared sources, so a correction is made once.
const SRC_CNPP: GuideSource = {
  label: 'CNPP — la certification A2P (marque du Centre national de prévention et de protection)',
  url: 'https://www.cnpp.com/certification/certification-a2p',
};
const SRC_ANIL: GuideSource = {
  label: 'ANIL — droits et obligations du locataire (entretien courant, réparations locatives)',
  url: 'https://www.anil.org/votre-besoin/louer/type-de-location/location-vide/droits-et-obligations/',
};
const SRC_INC_ARN: GuideSource = {
  label: 'INC / DGCCRF — dépannage à domicile : faites-vous dépanner, pas arnaquer',
  url: 'https://www.inc-conso.fr/content/depannage-domicile-faites-vous-depanner-pas-arnaquer',
};
const SRC_INC_CHOIX: GuideSource = {
  label:
    'INC / Banque de France — comment bien choisir son professionnel en cas de dépannage d’urgence',
  url: 'https://www.inc-conso.fr/content/comment-bien-choisir-son-professionnel-en-cas-de-depannage-durgence-avec-la-banque-de-france',
};
const SRC_COPRO: GuideSource = {
  label: 'Service-Public.fr — copropriété : travaux et aménagements dans l’appartement (F31513)',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F31513',
};
const SRC_VOL: GuideSource = {
  label: 'Service-Public.fr — assurance habitation et vol : conditions de prise en charge (F2028)',
  url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2028',
};
const SRC_AG: GuideSource = {
  label:
    'Légifrance — loi n° 65-557 du 10 juillet 1965, article 25 (majorité des travaux en copropriété)',
  url: 'https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000051749507',
};

/** "99 €", "599,50 €" — the TTC amount of a HT quote line. */
const ttc = (ht: number) => `${euros(withVat(ht))} € TTC`;
const ht = (amount: number) => `${euros(amount)} € HT`;

export const guidePath = (slug: string) => `/guides/${slug}`;

const openingTable: GuideTable = {
  caption: 'Tarifs d’ouverture de porte, déplacement et main-d’œuvre compris',
  head: ['Situation', 'Tarif TTC (particulier)', 'Tarif HT (professionnel)'],
  rows: openingPrices.map((p) => [p.title, `${euros(p.price)} €`, `${euros(p.price)} €`]),
};

export const guides: Guide[] = [
  {
    slug: 'prix-ouverture-de-porte',
    question: 'Combien coûte une ouverture de porte en Île-de-France ?',
    answer:
      'Une ouverture de porte coûte 99 € TTC pour une porte simplement claquée, 149 € TTC pour une porte verrouillée dont la serrure n’est pas certifiée A2P, et 199 € TTC pour une serrure certifiée ou défectueuse. Ces montants sont fixes : ils comprennent le déplacement et la main-d’œuvre.',
    sections: [
      {
        title: 'Les trois tarifs, et ce qui les distingue',
        paragraphs: [
          'Le prix d’une ouverture ne dépend pas du temps passé mais de l’état de la porte. Une porte claquée n’est pas verrouillée : elle s’ouvre avec des outils d’ouverture fine, sans dégât, en quelques minutes. C’est le cas le plus simple et le moins cher.',
          'Dès qu’un tour de clé a été donné, la serrure doit être manipulée : le tarif monte. Et si la serrure est certifiée A2P, donc conçue pour résister à ce type de manipulation, l’ouverture demande plus de technicité encore.',
        ],
        table: openingTable,
      },
      {
        title: 'Ce qui n’est pas compris dans le tarif',
        paragraphs: [
          'Le tarif couvre l’ouverture, pas la remise en état. Si le cylindre est cassé, si la clé est restée coincée dans le barillet ou si la serrure a été forcée, la pièce de remplacement est chiffrée à part, sur devis, et validée avant toute pose.',
          'Un devis annoncé au téléphone puis modifié sur place est le premier signal d’alerte d’un dépannage abusif. Chez nous, le montant communiqué avant le déplacement est celui de la facture, hors pièces éventuelles clairement identifiées.',
        ],
      },
      {
        title: 'Professionnels : mêmes montants, en HT',
        paragraphs: [
          'Pour les syndics, bailleurs et agences, les montants sont identiques mais s’entendent hors taxes : 99 € HT pour une porte claquée, 149 € HT pour une porte verrouillée, 199 € HT pour une serrure certifiée ou un dysfonctionnement. La TVA à 10 % ne s’applique qu’aux particuliers, sur les travaux d’entretien et d’amélioration d’un logement achevé depuis plus de deux ans.',
        ],
      },
    ],
    sources: [SRC_INC_ARN, SRC_INC_CHOIX, SRC_CNPP],
    faq: [
      {
        question: 'Le déplacement est-il facturé en plus de l’ouverture ?',
        answer:
          'Non. Les 99 €, 149 € et 199 € comprennent le déplacement et la main-d’œuvre. Le déplacement est facturé séparément (65 € HT) uniquement pour les interventions chiffrées sur devis, par exemple une pose de serrure.',
      },
      {
        question: 'Le tarif change-t-il la nuit ou le week-end ?',
        answer:
          'Non. Les tarifs d’ouverture sont les mêmes 7 jours sur 7, de 8h à 22h, y compris le samedi, le dimanche et les jours fériés.',
      },
    ],
    related: ['porte-claquee-que-faire', 'changement-cylindre-ou-serrure', 'serrure-bloquee'],
    reviewed: REVIEWED,
  },

  {
    slug: 'porte-claquee-que-faire',
    question: 'Porte claquée : que faire, et que ne pas faire ?',
    answer:
      'N’essayez pas de forcer la porte et n’appelez pas un numéro trouvé sur un flyer dans la rue : une porte simplement claquée s’ouvre sans dégât par un serrurier, pour 99 € TTC, déplacement et main-d’œuvre compris. Appelez directement un professionnel identifié et demandez le tarif avant le déplacement.',
    sections: [
      {
        title: 'Les trois réflexes, dans l’ordre',
        paragraphs: [
          'Premier réflexe : vérifiez qu’il ne s’agit pas d’un tour de clé oublié. Une porte claquée n’est pas verrouillée, elle est seulement retenue par le pêne demi-tour. Si la clé est à l’intérieur et que le pêne est sorti, l’intervention sera un peu plus technique, mais reste non destructive.',
          'Deuxième réflexe : appelez un serrurier dont vous pouvez vérifier l’identité — raison sociale, adresse, numéro SIRET. Le devis est gratuit et doit être annoncé avant le déplacement.',
          'Troisième réflexe : préparez une pièce d’identité et un justificatif de domicile. Un serrurier sérieux les demande avant d’ouvrir, pour ne pas ouvrir un logement à n’importe qui.',
        ],
        list: [
          'À faire : appeler un professionnel identifié, demander le prix avant le déplacement, garder la facture.',
          'À éviter : forcer avec un outil, passer par une fenêtre, appeler un numéro de flyer, payer en espèces sans facture.',
        ],
      },
      {
        title: 'Pourquoi forcer aggrave la facture',
        paragraphs: [
          'Une porte claquée abîmée à coups de tournevis ou de pied-de-biche change de catégorie : le bâti se déforme, le pêne se bloque, la serrure se voile. On passe d’une ouverture simple à une réparation de serrure, voire à un remplacement de porte.',
          'C’est aussi le point de départ des litiges avec l’assurance : un désordre causé par le locataire n’est pas couvert comme un incident fortuit.',
        ],
      },
      {
        title: 'Le cas de la porte blindée ou multipoints',
        paragraphs: [
          'Une porte blindée claquée ne s’ouvre pas comme une porte standard : les pênes sont plus nombreux et les jeux plus serrés. L’ouverture reste possible sans dégât dans la plupart des cas, mais elle relève d’un serrurier équipé pour les serrures multipoints.',
        ],
      },
    ],
    sources: [SRC_INC_ARN, SRC_INC_CHOIX],
    faq: [
      {
        question: 'Peut-on ouvrir une porte claquée soi-même avec une carte en plastique ?',
        answer:
          'Sur une porte ancienne mal réglée, parfois. Sur une porte correctement ajustée, le pêne demi-tour ne se dégage pas ainsi, et la carte se déchire dans la feuillure. Le risque est d’abîmer le joint et la peinture pour rien.',
      },
      {
        question: 'Faut-il changer la serrure après une ouverture ?',
        answer:
          'Non, pas si la porte était seulement claquée : l’ouverture non destructive ne touche pas le cylindre. Le remplacement ne se justifie qu’après une clé perdue, une clé cassée dans le barillet ou une tentative d’effraction.',
      },
    ],
    related: [
      'prix-ouverture-de-porte',
      'cle-cassee-dans-la-serrure',
      'reconnaitre-arnaque-serrurier',
    ],
    reviewed: REVIEWED,
  },

  {
    slug: 'reconnaitre-arnaque-serrurier',
    question: 'Comment reconnaître une arnaque au serrurier ?',
    answer:
      'Une arnaque au serrurerie se reconnaît à trois signaux : un numéro trouvé sur un flyer ou une annonce sans adresse physique, un prix annoncé au téléphone puis multiplié sur place, et une facture sans SIRET ni détail des pièces. La DGCCRF recommande de demander un devis écrit avant toute intervention et de vérifier l’identité de l’entreprise.',
    sections: [
      {
        title: 'Les signaux avant l’appel',
        paragraphs: [
          'Les flyers déposés dans les boîtes aux lettres et les annonces « serrurier urgence 24h/24 » sans adresse sont le vecteur principal des plaintes reçues par la DGCCRF. Une entreprise réelle a une adresse, un SIRET et une raison sociale vérifiables.',
          'Méfiez-vous aussi des sites qui affichent un numéro unique national et un faux compteur de « serruriers disponibles près de chez vous » : le numéro renvoie à une plateforme, pas à un atelier.',
        ],
        list: [
          'Vérifier le SIRET et l’adresse de l’entreprise avant l’appel.',
          'Exiger un devis écrit, gratuit, avant le déplacement.',
          'Refuser toute intervention annoncée « à partir de » sans montant plafond.',
          'Demander une facture détaillée mentionnant les pièces posées.',
        ],
      },
      {
        title: 'Les signaux pendant l’intervention',
        paragraphs: [
          'Le scénario classique : un prix modeste annoncé au téléphone, puis, sur place, la découverte d’une « serrure impossible à ouvrir » et d’un devis qui passe de 100 à 900 €. La serrure est parfois démontée avant l’annonce du prix, ce qui met le client en position de faiblesse.',
          'Un professionnel annonce le prix avant de toucher à la porte, et vous laisse le temps de décider. Il ne démonte jamais une pièce sans votre accord.',
        ],
      },
      {
        title: 'Ce que dit la réglementation',
        paragraphs: [
          'Le devis et la facture sont obligatoires pour les travaux et dépannages, et la facture doit mentionner la date, les prestations, le détail des pièces, les montants et l’identité de l’entreprise. Sans facture, vous n’avez aucun recours et l’assurance ne peut rien prendre en charge.',
          'En cas de litige, la DGCCRF (via SignalConso) et le médiateur de la consommation de l’entreprise sont les deux recours accessibles.',
        ],
      },
    ],
    sources: [SRC_INC_ARN, SRC_INC_CHOIX, SRC_VOL],
    faq: [
      {
        question: 'Quel est le prix normal pour ouvrir une porte claquée ?',
        answer:
          'En Île-de-France, une porte claquée s’ouvre pour environ 99 € TTC, déplacement et main-d’œuvre compris. Un montant annoncé à 500 € ou plus pour une porte simplement claquée n’a pas de justification technique.',
      },
      {
        question: 'Que faire si la facture est très supérieure au devis ?',
        answer:
          'Payez la part correspondant au devis accepté, contestez le reste par écrit et signalez les faits sur SignalConso. Le devis accepté engage les deux parties : un supplément non validé avant l’intervention ne peut pas être imposé après coup.',
      },
    ],
    related: ['prix-ouverture-de-porte', 'porte-claquee-que-faire', 'apres-cambriolage'],
    reviewed: REVIEWED,
  },

  {
    slug: 'serrure-a2p',
    question: 'A2P 1, 2 ou 3 étoiles : quel niveau choisir ?',
    answer:
      'La certification A2P classe les serrures et cylindres en trois niveaux de résistance croissante à l’effraction : une, deux ou trois étoiles. Aucun texte n’impose un niveau ; c’est votre contrat d’assurance qui fixe l’exigence, le niveau deux étoiles couvrant la majorité des portes palières exposées.',
    sections: [
      {
        title: 'Ce que mesure la certification',
        paragraphs: [
          'A2P est une marque de certification privée, propriété du CNPP, délivrée après des essais destructifs en laboratoire. Une serrure certifiée a résisté à un temps d’attaque normé, avec des outils définis. C’est pour cela que les assureurs s’y réfèrent : la résistance est mesurée, pas déclarative.',
          'Attention à une confusion fréquente : les serrures et cylindres reçoivent des étoiles, mais les blocs-portes blindés reçoivent un classement distinct, de BP1 à BP3. Une porte peut être certifiée sans que son cylindre le soit, et c’est le cylindre que l’on attaque en premier.',
        ],
        table: {
          caption: 'Niveaux de certification A2P',
          head: ['Niveau', 'Usage conseillé'],
          rows: [
            ['A2P ★', 'Logement standard, porte intérieure de copropriété'],
            ['A2P ★★', 'Porte palière exposée, rez-de-chaussée, local professionnel'],
            ['A2P ★★★', 'Haute sécurité, biens de valeur, locaux sensibles'],
          ],
        },
      },
      {
        title: 'Comment savoir ce que demande votre assureur',
        paragraphs: [
          'Cherchez dans vos conditions générales, au chapitre de la garantie vol, la rubrique « moyens de protection » ou « mesures de prévention ». Les exigences y sont écrites en clair, généralement sous forme de nombre de points de fermeture et de niveau A2P pour la porte d’entrée.',
          'En l’absence de mention, aucune obligation ne pèse sur vous — mais une absence de protection peut réduire l’indemnisation en cas de cambriolage. Le bon réflexe est de demander un écrit à votre assureur avant de choisir.',
        ],
      },
      {
        title: 'Le niveau à choisir selon la porte',
        paragraphs: [
          'Pour une porte palière en étage, dans un immeuble dont le hall est déjà protégé, le niveau deux étoiles est le standard. Pour un rez-de-chaussée sur rue, une porte de service ou un local professionnel, montez d’un cran.',
          'Le niveau trois étoiles a un sens si la porte elle-même, et le bâti, sont à la hauteur. Une serrure trois étoiles sur une porte en bois mince protège le cylindre, pas la porte.',
        ],
      },
    ],
    sources: [SRC_CNPP, SRC_VOL],
    faq: [
      {
        question: 'Une serrure A2P est-elle obligatoire ?',
        answer:
          'Non. Aucune loi n’impose une serrure certifiée dans un logement. En revanche, votre contrat d’assurance habitation peut conditionner la garantie vol à un niveau de protection minimal, et c’est ce contrat qui fait foi.',
      },
      {
        question: 'Faut-il changer toute la serrure pour passer en A2P ?',
        answer:
          'Le plus souvent non : sur une serrure multipoints en bon état, remplacer le cylindre par un cylindre certifié suffit, et coûte bien moins cher que le remplacement complet de la serrure.',
      },
    ],
    related: [
      'changement-cylindre-ou-serrure',
      'serrure-multipoints-3-5-7-points',
      'cylindre-cles-protegees',
    ],
    reviewed: REVIEWED,
  },

  {
    slug: 'changement-cylindre-ou-serrure',
    question: 'Faut-il changer le cylindre ou toute la serrure ?',
    answer:
      'Dans la grande majorité des cas, remplacer le cylindre suffit : c’est le barillet qui porte les clés, et le changer invalide toutes les anciennes. On remplace la serrure entière seulement si le mécanisme multipoints est usé, voilé ou si la porte ne ferme plus correctement.',
    sections: [
      {
        title: 'Ce que fait réellement un changement de cylindre',
        paragraphs: [
          'Le cylindre, ou barillet, est la pièce cylindrique dans laquelle on introduit la clé. Le remplacer suffit à rendre inutilisables tous les doubles en circulation, sans toucher à la serrure, à la porte ni à la peinture.',
          'C’est l’intervention la plus fréquente après un emménagement, une perte de clés ou un départ de locataire. Elle se fait en quelques minutes par porte, et permet de mettre toutes les portes d’un logement ou d’un immeuble sur une clé unique.',
        ],
      },
      {
        title: 'Quand la serrure entière doit partir',
        paragraphs: [
          'Trois cas justifient le remplacement complet : le mécanisme multipoints ne fonctionne plus (pênes qui ne sortent plus, tringles bloquées), la serrure est voilée après une effraction, ou la porte est tellement abîmée autour de la serrure que la pièce neuve ne peut pas être fixée correctement.',
          'Un quatrième cas, plus fréquent qu’on ne le croit : le passage d’une serrure en applique ancienne à une serrure multipoints certifiée. Ce n’est plus un changement de cylindre, c’est un remplacement de serrure avec adaptation de la porte.',
        ],
        list: [
          'Cylindre seul : clés perdues, emménagement, départ de locataire, passage à des clés protégées.',
          'Serrure complète : mécanisme usé, effraction, porte déformée, montée en gamme multipoints.',
        ],
      },
      {
        title: 'Combien de temps et quel budget',
        paragraphs: [
          'Un changement de cylindre se fait en une intervention courte. Le remplacement d’une serrure multipoints certifiée est chiffré sur devis, car il dépend du nombre de points, du type de pose et de l’état de la porte.',
        ],
        table: {
          caption: 'Repères tarifaires (pose comprise)',
          head: ['Prestation', 'Tarif HT', 'Tarif TTC (particulier)'],
          rows: quotePrices.map((p) => [
            `${p.from ? 'À partir de — ' : ''}${p.title}`,
            ht(p.ht),
            ttc(p.ht),
          ]),
        },
      },
    ],
    sources: [SRC_CNPP, SRC_ANIL],
    faq: [
      {
        question: 'Peut-on changer un cylindre soi-même ?',
        answer:
          'Sur certains cylindres européens standard, oui, avec une clé de montage et en mesurant précisément l’épaisseur de la porte. La difficulté est de choisir un cylindre de la bonne dimension : un cylindre trop long dépasse et s’attaque à la pince.',
      },
      {
        question: 'Un cylindre neuf s’adapte-t-il toujours à ma serrure ?',
        answer:
          'Non, il faut la même norme de profil et la même dimension. Sur les marques à clé brevetée, le cylindre est propriétaire et seul un dépositaire de la marque peut fournir la pièce.',
      },
    ],
    related: ['serrure-a2p', 'cylindre-cles-protegees', 'serrure-bloquee'],
    reviewed: REVIEWED,
  },

  {
    slug: 'cle-cassee-dans-la-serrure',
    question: 'Clé cassée dans la serrure : que faire ?',
    answer:
      'N’essayez pas de récupérer le morceau avec une pince fine par l’extérieur du cylindre : vous le pousserez plus loin. Un serrurier extrait le fragment avec un extracteur, puis vérifie le cylindre ; si l’extraction laisse le barillet abîmé, le cylindre est remplacé.',
    sections: [
      {
        title: 'Les erreurs qui aggravent la situation',
        paragraphs: [
          'Le réflexe le plus courant est de pousser le fragment avec un tournevis ou une aiguille pour le faire ressortir de l’autre côté. Le résultat est presque toujours le même : la clé s’enfonce plus profondément et le cylindre se bloque complètement.',
          'Deuxième erreur : noyer le barillet de dégrippant. Sur un cylindre contenant un fragment métallique, le lubrifiant n’aide pas et complique le nettoyage.',
        ],
      },
      {
        title: 'Comment se déroule l’extraction',
        paragraphs: [
          'L’extracteur est une tige filetée à pas inversé qui s’accroche au fragment et le tire vers l’extérieur, sans toucher aux goupilles du cylindre. L’opération dure quelques minutes quand le fragment est accessible.',
          'Si la clé s’est cassée parce que le cylindre était grippé ou usé, l’extraction ne suffit pas : le cylindre sera de toute façon à remplacer, sinon la clé cassera à nouveau.',
        ],
      },
      {
        title: 'Pourquoi une clé casse',
        paragraphs: [
          'Une clé casse rarement par hasard. Les causes habituelles sont un cylindre encrassé ou sec, une clé déjà fissurée à la base, ou une clé de mauvaise qualité en métal mou. Un cylindre entretenu et une clé en bon état limitent le risque.',
          'Sur les cylindres de haute sécurité, la clé est souvent protégée : sa reproduction n’est possible que sur présentation de la carte de propriété, ce qui évite d’avoir à changer tout le cylindre en cas de perte.',
        ],
      },
    ],
    sources: [SRC_CNPP, SRC_INC_ARN],
    faq: [
      {
        question: 'Peut-on continuer à utiliser la serrure après extraction ?',
        answer:
          'Si l’extraction s’est faite proprement et que le cylindre tourne normalement, oui. Si la clé force, accroche ou tourne irrégulièrement, le cylindre est à remplacer : c’est exactement le symptôme qui a provoqué la casse.',
      },
      {
        question: 'La clé cassée est-elle un motif d’intervention d’urgence ?',
        answer:
          'Oui, si le logement est inaccessible ou si la porte ne peut plus être verrouillée. C’est une immobilisation d’accès ou de sécurité, traitée comme une urgence au même titre qu’une porte claquée.',
      },
    ],
    related: ['porte-claquee-que-faire', 'serrure-bloquee', 'changement-cylindre-ou-serrure'],
    reviewed: REVIEWED,
  },

  {
    slug: 'serrure-bloquee',
    question: 'Serrure bloquée ou grippée : réparer ou remplacer ?',
    answer:
      'Une serrure qui grippe se répare le plus souvent par un dégrippage, un nettoyage et un réglage des gâches ; une serrure qui ne tourne plus du tout, ou dont un pêne reste sorti, se remplace. Le test décisif est simple : si la clé tourne à vide, le mécanisme est cassé.',
    sections: [
      {
        title: 'Distinguer les trois pannes',
        paragraphs: [
          'La serrure grippée : la clé tourne mais accroche, il faut forcer. C’est un problème de lubrification ou d’encrassement, qui se traite sans remplacer la pièce.',
          'La serrure bloquée : la clé n’entre plus ou ne tourne plus. Souvent un fragment, un pêne coincé, ou une porte qui a bougé avec l’humidité.',
          'La serrure cassée : la clé tourne dans le vide, ou un pêne reste sorti quelle que soit la position. Le mécanisme interne est rompu, le remplacement est nécessaire.',
        ],
      },
      {
        title: 'Le rôle du bâti et de la porte',
        paragraphs: [
          'Beaucoup de « serrures bloquées » sont en réalité des portes qui ont travaillé. Un bâti qui a bougé avec l’humidité, un immeuble ancien qui s’est tassé, et les pênes ne tombent plus en face des gâches. Le diagnostic commence donc par la porte, pas par la serrure.',
          'Un réglage des gâches, voire un léger redressement du bâti, suffit alors. Remplacer la serrure dans ce cas ne résout rien : la nouvelle pièce se bloquera de la même manière.',
        ],
        list: [
          'Clé qui accroche : dégrippage et lubrification.',
          'Clé qui n’entre plus : extraction, nettoyage du cylindre.',
          'Porte qui ne ferme plus : réglage des gâches, contrôle du bâti.',
          'Clé qui tourne dans le vide : remplacement du mécanisme.',
        ],
      },
      {
        title: 'Quand un cylindre de remplacement est préférable',
        paragraphs: [
          'Si le cylindre est encrassé au point que le nettoyage ne tient pas, s’il a plus de quinze ans, ou s’il n’est pas certifié, le remplacement est plus économique à terme que des dégrippages répétés. C’est aussi l’occasion de passer à un cylindre de haute sécurité.',
        ],
      },
    ],
    sources: [SRC_CNPP, SRC_INC_ARN],
    faq: [
      {
        question: 'Quel lubrifiant utiliser dans une serrure ?',
        answer:
          'Un lubrifiant spécifique serrurerie, en petite quantité. L’huile de cuisine ou le WD-40 classique collent les poussières et finissent par figer le mécanisme, surtout sur les cylindres à goupilles.',
      },
      {
        question: 'Peut-on ouvrir une porte dont la serrure est bloquée sans la casser ?',
        answer:
          'Dans la plupart des cas, oui : la technique dépend de la cause du blocage. Une porte ne se démonte ou ne se force qu’en dernier recours, quand la serrure est elle-même détruite.',
      },
    ],
    related: [
      'cle-cassee-dans-la-serrure',
      'changement-cylindre-ou-serrure',
      'porte-claquee-que-faire',
    ],
    reviewed: REVIEWED,
  },

  {
    slug: 'serrure-multipoints-3-5-7-points',
    question: '3, 5 ou 7 points : quelle serrure multipoints choisir ?',
    answer:
      'Trois points suffisent pour une porte palière d’appartement en étage ; cinq points sont le standard pour un rez-de-chaussée, une maison ou un local professionnel. Au-delà, la résistance de la serrure doit être cohérente avec la porte et le bâti, sinon le gain est théorique.',
    sections: [
      {
        title: 'Ce que compte le nombre de points',
        paragraphs: [
          'Une serrure multipoints verrouille la porte en plusieurs endroits à la fois : en haut, en bas, et sur les côtés selon les modèles. Plus il y a de points, plus un effracteur doit attaquer de zones pour ouvrir.',
          'Mais le nombre de points ne dit rien de la résistance de la serrure elle-même. Une serrure sept points non certifiée peut être plus vulnérable qu’une serrure trois points certifiée A2P : c’est le cylindre et le mécanisme qui décident.',
        ],
        table: {
          caption: 'Choix du nombre de points selon la porte',
          head: ['Nombre de points', 'Porte concernée'],
          rows: [
            ['3 points', 'Appartement en étage'],
            ['5 points', 'Rez-de-chaussée, dernier étage, maison, local professionnel'],
            ['7 points et +', 'Bloc-porte blindé'],
          ],
        },
      },
      {
        title: 'La cohérence prime sur le nombre',
        paragraphs: [
          'Renforcer la serrure sans renforcer la porte déplace le point faible : l’effraction se fera sur le bâti ou sur le panneau. Sur une porte ancienne en bois, le blindage de la porte — plaque d’acier, cornières anti-pince — compte autant que la serrure.',
          'À l’inverse, sur une porte déjà blindée, une serrure trois points de qualité suffit souvent, et coûte beaucoup moins qu’un modèle cinq points.',
        ],
      },
      {
        title: 'Ce que vérifient les assureurs',
        paragraphs: [
          'Les contrats d’assurance mentionnent plus souvent un niveau A2P qu’un nombre de points précis. Vérifiez la rubrique « moyens de protection » de vos conditions générales : c’est le document qui fait foi en cas de sinistre.',
        ],
      },
    ],
    sources: [SRC_CNPP, SRC_VOL],
    faq: [
      {
        question: 'Peut-on poser une serrure 5 points sur une porte standard ?',
        answer:
          'Cela dépend de l’épaisseur et du type de porte : les serrures multipoints demandent un logement adapté, souvent réalisé en atelier. Sur une porte trop fine, la pose impose une adaptation de la porte, chiffrée sur devis.',
      },
      {
        question: 'Une serrure multipoints est-elle forcément certifiée ?',
        answer:
          'Non. La certification A2P est indépendante du nombre de points : une serrure multipoints peut être vendue sans certification. C’est le certificat, avec son numéro, qui atteste du niveau.',
      },
    ],
    related: ['serrure-a2p', 'blindage-ou-bloc-porte', 'prix-blindage-de-porte'],
    reviewed: REVIEWED,
  },

  {
    slug: 'prix-blindage-de-porte',
    question: 'Combien coûte le blindage d’une porte ?',
    answer:
      'Le prix d’un blindage de porte combine deux postes : le renfort de la porte et une serrure multipoints certifiée A2P, dont la fourniture et la pose démarrent à 545 € HT (599,50 € TTC) pour un modèle 3 points et 900 € HT (990 € TTC) pour un 5 points. Le total dépend ensuite de l’état de la porte, des finitions et de l’accès.',
    sections: [
      {
        title: 'Les deux postes d’un blindage',
        paragraphs: [
          'Un blindage de porte existante, ce n’est pas une pièce unique : c’est un assemblage. D’un côté, le renfort de la porte elle-même — plaque d’acier, cornières anti-pince, renfort du bâti et des paumelles. De l’autre, la serrure multipoints certifiée qui verrouille l’ensemble.',
          'Le devis détaille séparément la fourniture, la pose, et les éventuelles adaptations de la porte. Un devis qui n’annonce qu’un montant global, sans détail des postes, ne permet pas de comparer deux propositions.',
        ],
        table: {
          caption: 'Repères tarifaires pour la serrure et la main-d’œuvre (pose comprise)',
          head: ['Poste', 'Tarif HT', 'Tarif TTC (particulier)'],
          rows: quotePrices.map((p) => [
            `${p.from ? 'À partir de — ' : ''}${p.title}`,
            ht(p.ht),
            ttc(p.ht),
          ]),
        },
      },
      {
        title: 'Ce qui fait varier le devis',
        paragraphs: [
          'L’état de la porte est le premier facteur. Une porte en bois massif correctement d’équerre accepte un blindage classique ; une porte voilée, rongée par l’humidité ou déjà forcée demande une reprise du bâti, parfois une porte neuve.',
          'Viennent ensuite les finitions : habillage côté palier, moulures, coloris, et la contrainte, fréquente en copropriété, de conserver l’aspect d’origine. Enfin l’accès : un sixième étage sans ascenseur, un accès en cour ou une rue piétonne changent le temps de pose, donc la facture.',
        ],
        list: [
          'État de la porte et du bâti — le poste le plus variable.',
          'Finitions et respect de l’aspect côté palier.',
          'Nombre de points et niveau de certification de la serrure.',
          'Conditions d’accès et d’étage.',
        ],
      },
      {
        title: 'Ce qui n’est pas un blindage',
        paragraphs: [
          'Les barres de sécurité, les verrous de sécurité à clé et les cornières anti-pince sont des renforts ponctuels. Ils complètent une porte, ils ne la rendent pas blindée. Un blindage suppose une structure rigide sur toute la surface, pas un accessoire vissé en complément.',
          'De la même manière, une porte « blindée » vendue comme telle sans classement BP1 à BP3 n’a pas de résistance mesurée. Le classement BP, lui, est vérifiable.',
        ],
      },
    ],
    sources: [SRC_CNPP, SRC_COPRO, SRC_INC_ARN],
    faq: [
      {
        question: 'Le devis de blindage est-il payant ?',
        answer:
          'Non. Le devis est gratuit et sans engagement : il est établi après relevé sur place ou sur photos de la porte, et validé avant toute commande de pièce.',
      },
      {
        question: 'Faut-il vider l’appartement pendant les travaux ?',
        answer:
          'Non. La pose se fait depuis le palier et l’intérieur de l’entrée, en une intervention. Seul le passage devant la porte doit être dégagé.',
      },
    ],
    related: [
      'blindage-ou-bloc-porte',
      'serrure-multipoints-3-5-7-points',
      'blindage-copropriete-autorisation',
    ],
    reviewed: REVIEWED,
  },

  {
    slug: 'blindage-ou-bloc-porte',
    question: 'Blindage de porte ou bloc-porte blindé : que choisir ?',
    answer:
      'Le blindage renforce la porte existante et conserve son aspect côté palier ; le bloc-porte remplace la porte et son huisserie. Le blindage coûte moins cher et se pose sans gros œuvre, le bloc-porte offre la résistance maximale mais impose de déposer l’ancienne porte et, en copropriété, de vérifier ce que le règlement autorise.',
    sections: [
      {
        title: 'Ce que chacun change réellement',
        paragraphs: [
          'Le blindage ajoute une structure rigide sur une porte existante : plaque d’acier, renforts de bâti, cornières, et une serrure multipoints certifiée. La porte garde son dessin et sa couleur côté palier, ce qui est souvent la contrainte décisive en immeuble ancien.',
          'Le bloc-porte est un ensemble neuf : porte, huisserie et serrure, posés ensemble et testés ensemble. C’est ce qui lui donne un classement BP1 à BP3, impossible à obtenir en ajoutant des éléments sur une porte ancienne.',
        ],
        table: {
          caption: 'Blindage et bloc-porte : ce qui les distingue',
          head: ['Critère', 'Blindage', 'Bloc-porte blindé'],
          rows: [
            ['Portée des travaux', 'Porte conservée, renforcée', 'Porte et huisserie remplacées'],
            ['Aspect côté palier', 'Conservé', 'Changé, sauf habillage sur mesure'],
            ['Classement possible', 'Pas de classement BP (serrure A2P possible)', 'BP1 à BP3'],
            [
              'Autorisation en copropriété',
              'Rarement nécessaire',
              'Souvent à vérifier (aspect extérieur)',
            ],
            [
              'Durée et nuisance',
              'Une intervention, pas de gros œuvre',
              'Dépose et repose, plâtrerie possible',
            ],
          ],
        },
      },
      {
        title: 'Dans quel cas choisir l’un ou l’autre',
        paragraphs: [
          'Porte ancienne en bon état, appartement en étage, copropriété exigeante sur l’aspect : le blindage est le bon compromis. Il apporte l’essentiel de la protection pour un budget nettement inférieur.',
          'Porte en mauvais état, rez-de-chaussée sur rue, maison individuelle, ou exigence d’assurance portant sur un classement BP : le bloc-porte se justifie, parce qu’il traite la porte et le bâti d’un seul tenant. C’est aussi la solution quand l’huisserie elle-même est attaquable.',
        ],
      },
      {
        title: 'Les vérifications avant de commander',
        paragraphs: [
          'Trois points à trancher avant de signer : ce que demande votre assureur (rubrique « moyens de protection » de vos conditions générales), ce qu’autorise le règlement de copropriété si l’aspect du palier change, et l’état réel du bâti, qui ne se voit qu’une fois la porte déposée ou sondée.',
        ],
      },
    ],
    sources: [SRC_CNPP, SRC_COPRO, SRC_AG],
    faq: [
      {
        question: 'Un blindage suffit-il pour être couvert par l’assurance ?',
        answer:
          'Cela dépend uniquement de votre contrat. Certaines garanties vol exigent un classement BP pour la porte ; d’autres se contentent d’une serrure A2P. C’est la rubrique « moyens de protection » de vos conditions générales qui tranche.',
      },
      {
        question: 'Peut-on blinder une porte déjà blindée ?',
        answer:
          'Non : si la porte est déjà un bloc-porte blindé, on ne la blinde pas une seconde fois. On remplace la serrure ou le cylindre s’ils ne sont pas à la hauteur du reste.',
      },
    ],
    related: ['prix-blindage-de-porte', 'blindage-copropriete-autorisation', 'serrure-a2p'],
    reviewed: REVIEWED,
  },

  {
    slug: 'blindage-copropriete-autorisation',
    question: 'Blindage de porte en copropriété : quelles autorisations ?',
    answer:
      'La porte palière d’un appartement relève en principe des parties privatives, mais si le blindage modifie l’aspect visible depuis le palier, l’accord de la copropriété devient nécessaire. Vérifiez d’abord le règlement de copropriété, puis faites valider la demande en assemblée générale si l’aspect extérieur change.',
    sections: [
      {
        title: 'Privatif et commun : où passe la limite',
        paragraphs: [
          'Les travaux réalisés à l’intérieur d’un appartement relèvent des parties privatives et sont à la charge du copropriétaire qui les entreprend. La porte palière est un cas frontière : sa face intérieure est privative, sa face visible depuis le palier touche à l’aspect de l’immeuble.',
          'C’est cette face-là qui déclenche, ou non, une autorisation. Un blindage invisible depuis le palier n’a en général pas d’incidence ; un habillage qui change la couleur, le dessin ou la quincaillerie visible, si.',
        ],
      },
      {
        title: 'Quand l’assemblée générale doit voter',
        paragraphs: [
          'Si les travaux affectent les parties communes ou l’aspect extérieur de l’immeuble, la décision relève de l’assemblée générale des copropriétaires. L’article 25 de la loi du 10 juillet 1965 fixe la majorité applicable à la plupart de ces décisions.',
          'En pratique, beaucoup de syndics demandent un dossier même quand l’autorisation n’est pas strictement requise : c’est une façon de garder une trace et d’éviter les litiges entre copropriétaires.',
        ],
      },
      {
        title: 'Le dossier à préparer',
        paragraphs: [
          'Un dossier accepté rapidement contient généralement la fiche technique du modèle envisagé, la description des finitions côté palier, le devis et la confirmation que l’intervention ne touche ni la serrure de l’immeuble ni les parties communes.',
        ],
        list: [
          'Fiche technique et classement (A2P pour la serrure, BP pour un bloc-porte).',
          'Photo ou nuancier des finitions visibles depuis le palier.',
          'Devis détaillé de l’entreprise.',
          'Attestation d’assurance de l’entreprise intervenante.',
        ],
      },
    ],
    sources: [SRC_COPRO, SRC_AG],
    faq: [
      {
        question: 'Le syndic peut-il s’opposer à un blindage ?',
        answer:
          'Le syndic applique le règlement de copropriété et les décisions d’assemblée générale. Il peut refuser une installation contraire au règlement ou non votée, mais pas s’opposer arbitrairement à des travaux privatifs qui ne changent rien à l’aspect commun.',
      },
      {
        question: 'Qui paie le blindage d’une porte palière ?',
        answer:
          'Le copropriétaire qui en fait la demande, puisque les travaux relèvent de ses parties privatives. La copropriété n’a pas à financer l’équipement d’un logement privatif.',
      },
    ],
    related: ['blindage-ou-bloc-porte', 'prix-blindage-de-porte', 'qui-paie-changement-serrure'],
    reviewed: REVIEWED,
  },

  {
    slug: 'apres-cambriolage',
    question: 'Que faire après un cambriolage ?',
    answer:
      'Après un cambriolage : ne touchez à rien, prévenez la police ou la gendarmerie, puis déclarez le sinistre à votre assureur dans le délai prévu par votre contrat — souvent deux jours ouvrés pour un vol. La sécurisation de l’accès peut être faite le jour même, et sa facture entre dans le dossier d’assurance.',
    sections: [
      {
        title: 'Dans les premières heures',
        paragraphs: [
          'Si les auteurs sont peut-être encore sur place, appelez le 17 avant tout. Sinon, ne rangez rien : les constatations matérielles servent au dépôt de plainte et à l’expertise d’assurance. Photographiez les dégâts avant toute remise en état.',
          'Le dépôt de plainte est une étape utile, souvent exigée par l’assureur : il produit le récépissé qui accompagne la déclaration de sinistre.',
        ],
        list: [
          'Ne rien déplacer ni nettoyer avant les photos.',
          'Déposer plainte au commissariat ou à la brigade de gendarmerie.',
          'Conserver le récépissé de plainte.',
          'Déclarer le sinistre à l’assureur dans le délai du contrat.',
        ],
      },
      {
        title: 'Sécuriser l’accès sans attendre l’expert',
        paragraphs: [
          'Un logement ouvert sur la rue ne peut pas attendre le passage de l’expert. La pratique est de réaliser une fermeture provisoire le jour même — remplacement du cylindre, réparation de la serrure, condamnation provisoire — puis une remise en état définitive une fois l’accord de l’assureur obtenu.',
          'Conservez la facture et les photos de l’état initial : la mesure conservatoire est généralement prise en charge, mais elle doit être justifiée et documentée.',
        ],
      },
      {
        title: 'Déclarer le sinistre',
        paragraphs: [
          'La déclaration se fait selon la procédure indiquée dans votre contrat, généralement par lettre recommandée ou depuis l’espace client de l’assureur. Elle mentionne la date, la nature des dommages, la liste des biens et les mesures prises pour éviter l’aggravation.',
          'Le délai de déclaration dépend du type de sinistre : vérifiez-le dans vos conditions générales plutôt que de vous fier à une règle générale.',
        ],
      },
    ],
    sources: [SRC_VOL, SRC_INC_ARN],
    faq: [
      {
        question: 'Faut-il changer toutes les serrures après un cambriolage ?',
        answer:
          'Si les clés ont disparu ou si les auteurs ont pu les prendre, oui. Si la serrure a été forcée sans que les clés soient en cause, le remplacement de la serrure ou du cylindre endommagé suffit généralement.',
      },
      {
        question: 'Une porte forcée est-elle réparable ?',
        answer:
          'Souvent, oui : le cylindre, la serrure et parfois le bâti sont à reprendre, mais la porte elle-même peut être conservée. Une porte dont le panneau ou l’huisserie est rompu doit en revanche être remplacée.',
      },
    ],
    related: ['reconnaitre-arnaque-serrurier', 'serrure-a2p', 'prix-blindage-de-porte'],
    reviewed: REVIEWED,
  },

  {
    slug: 'cle-perdue-que-faire',
    question: 'Clés perdues : faut-il changer la serrure ?',
    answer:
      'Après une perte de clés, il faut rendre inutilisables les anciennes clés — c’est-à-dire changer le cylindre, pas nécessairement la serrure. Le cylindre porte les clés : le remplacer suffit à garantir que personne ne puisse plus entrer avec un double perdu, pour un coût bien inférieur au remplacement de la serrure.',
    sections: [
      {
        title: 'Pourquoi le cylindre suffit le plus souvent',
        paragraphs: [
          'Les clés d’un logement correspondent au cylindre, pas à la serrure. Changer le cylindre revient à changer la clé : aucun des doubles perdus ne fonctionne plus, alors que le mécanisme multipoints et la porte restent en place.',
          'L’opération est rapide et permet, si vous le souhaitez, de passer sur un cylindre de haute sécurité avec clés protégées — c’est-à-dire un cylindre dont la reproduction des clés exige la carte de propriété.',
        ],
      },
      {
        title: 'Les cas où la serrure entière doit être changée',
        paragraphs: [
          'Trois situations sortent du cadre : les clés ont été perdues avec le nom et l’adresse du logement et la serrure est ancienne ou non certifiée ; la serrure a été forcée dans la même période ; ou le cylindre est d’un modèle propriétaire dont la pièce n’existe plus.',
        ],
        list: [
          'Clés perdues seules : changement de cylindre.',
          'Clés perdues avec identité et adresse : cylindre de haute sécurité, voire serrure.',
          'Serrures de parties communes : l’organigramme et la gestion des accès entrent en jeu.',
        ],
      },
      {
        title: 'Ce qu’il faut faire dans l’immédiat',
        paragraphs: [
          'Prévenez votre assureur si le contrat comporte une garantie vol avec des moyens de protection définis, et évitez de publier l’information sur des réseaux sociaux. En copropriété, signalez la perte au syndic : les clés d’immeuble doivent parfois être changées, et cela relève de la copropriété.',
        ],
      },
    ],
    sources: [SRC_CNPP, SRC_ANIL],
    faq: [
      {
        question:
          'Faut-il changer les serrures de tout l’immeuble en cas de perte des clés d’entrée ?',
        answer:
          'Si les clés de l’immeuble sont perdues avec l’adresse, la sécurité de tous les occupants est en jeu : le changement du cylindre de la porte d’entrée, décidé par la copropriété, est alors généralement nécessaire. Un organigramme limite le nombre de clés en circulation.',
      },
      {
        question: 'Combien de temps prend un changement de cylindre ?',
        answer:
          'Une intervention courte, sans dépose de la porte. Sur un immeuble, plusieurs portes peuvent être traitées dans la même visite et mises sur une clé unique.',
      },
    ],
    related: ['changement-cylindre-ou-serrure', 'cylindre-cles-protegees', 'organigramme-de-cles'],
    reviewed: REVIEWED,
  },

  {
    slug: 'qui-paie-changement-serrure',
    question: 'Locataire ou propriétaire : qui paie le changement de serrure ?',
    answer:
      'En location, l’entretien courant et les menues réparations de la serrure sont à la charge du locataire ; les réparations liées à la vétusté, à un défaut d’origine ou à un cas de force majeure sont à la charge du bailleur. Le bail et l’état des lieux d’entrée tranchent en cas de doute.',
    sections: [
      {
        title: 'Le principe : entretien courant contre vétusté',
        paragraphs: [
          'La loi du 6 juillet 1989 met à la charge du locataire l’entretien courant du logement et les réparations locatives, dont la liste est fixée par décret. La serrure y figure : son entretien, le changement de clés perdues et les menues réparations reviennent au locataire.',
          'À l’inverse, une serrure qui casse parce qu’elle est vétuste, mal posée à l’origine ou de mauvaise qualité relève du bailleur, qui doit délivrer un logement en bon état d’usage.',
        ],
      },
      {
        title: 'Les cas concrets',
        paragraphs: [
          'La distinction se joue sur la cause, pas sur la pièce. Un cylindre qui grippe par manque d’entretien : locataire. Un cylindre qui se bloque parce qu’il a vingt ans : bailleur. Une clé cassée dans un barillet encrassé : locataire. Une serrure forcée lors d’un cambriolage : ni l’un ni l’autre, c’est l’assurance qui intervient selon les contrats.',
        ],
        table: {
          caption: 'Répartition usuelle des frais de serrurerie en location',
          head: ['Situation', 'À la charge de'],
          rows: [
            ['Entretien de la serrure, lubrification', 'Locataire'],
            ['Clés perdues, doubles à refaire', 'Locataire'],
            ['Menues réparations (poignée, gâche)', 'Locataire'],
            ['Serrure vétuste ou défectueuse d’origine', 'Bailleur'],
            ['Serrure forcée lors d’une effraction', 'Assurance, selon les contrats'],
            ['Mise aux normes imposée par une règle nouvelle', 'Bailleur'],
          ],
        },
      },
      {
        title: 'Le locataire peut-il changer la serrure lui-même ?',
        paragraphs: [
          'Le locataire doit pouvoir verrouiller son logement, et il est en droit de changer le cylindre pour sa propre sécurité, en conservant l’ancien pour le remettre en place au départ. Prévenez le bailleur par écrit : cela évite les litiges à la sortie et les retenues sur le dépôt de garantie.',
        ],
      },
    ],
    sources: [SRC_ANIL, SRC_VOL],
    faq: [
      {
        question: 'Le bailleur peut-il retenir le dépôt de garantie pour une serrure ?',
        answer:
          'Uniquement s’il justifie d’une dégradation imputable au locataire, devis ou facture à l’appui. Une usure normale ou une serrure vétuste ne peut pas être imputée au locataire.',
      },
      {
        question: 'Le locataire peut-il exiger une serrure certifiée A2P ?',
        answer:
          'Il peut la demander ou la financer lui-même s’il le souhaite, mais le bailleur n’est pas tenu d’installer une serrure certifiée, sauf si le logement n’est plus en état d’usage normal.',
      },
    ],
    related: ['changement-cylindre-ou-serrure', 'cle-perdue-que-faire', 'serrure-a2p'],
    reviewed: REVIEWED,
  },

  {
    slug: 'cylindre-cles-protegees',
    question: 'Cylindre à clés protégées : à quoi ça sert ?',
    answer:
      'Un cylindre à clés protégées est un cylindre dont les clés ne peuvent pas être reproduites sans la carte de propriété. C’est ce qui empêche un double perdu, ou une clé prêtée à un ancien locataire, de se transformer en accès permanent : seule la personne qui détient la carte peut commander de nouvelles clés.',
    sections: [
      {
        title: 'Ce que protège la carte',
        paragraphs: [
          'Sur un cylindre standard, n’importe quel serrurier muni d’une machine à tailler peut reproduire une clé en quelques minutes. Sur un cylindre protégé, la reproduction exige la présentation de la carte de propriété, délivrée en même temps que le cylindre.',
          'La protection dépend du brevet du fabricant. Tous ne sont pas équivalents : certains brevets sont expirés, d’autres couvrent encore des décennies. C’est un point à vérifier avant d’investir.',
        ],
      },
      {
        title: 'Quand c’est vraiment utile',
        paragraphs: [
          'Le cas typique est la gestion d’un logement ou d’un petit immeuble : départs de locataires, rotation dans une location meublée, femmes de ménage ou prestataires qui ont eu un accès. Avec une clé standard, chaque départ suppose un nouveau cylindre ; avec une clé protégée, on retire simplement l’accès.',
          'Sur un logement occupé par son propriétaire qui ne prête jamais ses clés, l’intérêt est plus faible : le cylindre standard de bonne qualité et certifié suffit souvent.',
        ],
        list: [
          'Location meublée et rotations fréquentes.',
          'Copropriété avec prestataires multiples.',
          'Locaux professionnels et locaux techniques.',
          'Logements secondaires longtemps inoccupés.',
        ],
      },
      {
        title: 'Ce que ça ne protège pas',
        paragraphs: [
          'Un cylindre protégé ne protège pas la porte. Si le panneau est mince, si le bâti est attaquable ou si la porte est vitrée, l’effraction passera ailleurs. Il ne protège pas non plus contre une clé volée avec sa carte : d’où l’intérêt de conserver la carte dans un lieu distinct des clés.',
        ],
      },
    ],
    sources: [SRC_CNPP, SRC_ANIL],
    faq: [
      {
        question: 'Que faire si la carte de propriété est perdue ?',
        answer:
          'Sans carte, le fabricant ne délivre plus de clés : il faut changer le cylindre. C’est la limite du système, et la raison pour laquelle la carte se conserve séparément des clés.',
      },
      {
        question: 'Peut-on mettre des clés protégées sur un cylindre existant ?',
        answer:
          'La protection est une caractéristique du cylindre lui-même : il faut remplacer le cylindre par un modèle à clés protégées, avec sa carte. La serrure et la porte ne changent pas.',
      },
    ],
    related: ['organigramme-de-cles', 'changement-cylindre-ou-serrure', 'cle-perdue-que-faire'],
    reviewed: REVIEWED,
  },

  {
    slug: 'organigramme-de-cles',
    question: 'Organigramme de clés : comment ça marche pour un immeuble ?',
    answer:
      'Un organigramme de clés est un plan d’accès hiérarchisé : chaque clé ouvre un nombre défini de portes, et une clé de service peut ouvrir toutes les portes d’un même niveau sans ouvrir les logements. Il permet de réduire le nombre de clés en circulation dans un immeuble tout en gardant la maîtrise de qui ouvre quoi.',
    sections: [
      {
        title: 'Le principe de la hiérarchie',
        paragraphs: [
          'Un cylindre hiérarchisé contient plusieurs rangées de goupilles : la clé de chaque niveau n’actionne que les goupilles correspondantes. C’est ce qui permet, avec un seul cylindre par porte, d’avoir une clé qui ouvre la porte d’entrée, les caves et les locaux vélos, mais pas les appartements.',
          'L’organigramme est la carte de ces niveaux : qui détient quelle clé, et ce qu’elle ouvre. Il se met à jour à chaque mouvement de personnel ou de prestataire.',
        ],
      },
      {
        title: 'Ce que ça résout en gestion locative',
        paragraphs: [
          'Pour un bailleur ou un gestionnaire, le bénéfice est direct : plus besoin de changer tout un cylindre quand un prestataire part, il suffit de retirer sa clé du plan et de la désactiver si le système est révocable. Sur un immeuble de plusieurs dizaines de portes, l’économie de cylindres évite de changer à chaque mouvement.',
          'Pour un syndic, cela simplifie aussi la traçabilité : on sait qui a eu accès aux caves, aux locaux techniques ou au local poubelles, et à quelle date.',
        ],
        table: {
          caption: 'Exemple de hiérarchie d’accès dans un immeuble',
          head: ['Niveau', 'Ouvre'],
          rows: [
            ['Clé de gestion', 'Porte d’entrée, caves, locaux techniques, local vélos'],
            ['Clé de prestataire', 'Porte d’entrée et locaux techniques, pas les caves'],
            ['Clé de copropriétaire', 'Porte d’entrée, sa cave, son appartement'],
            [
              'Badge ou clé révocable',
              'Accès temporaire, désactivable sans changement de cylindre',
            ],
          ],
        },
      },
      {
        title: 'Ce qu’il faut décider avant de commander',
        paragraphs: [
          'Un organigramme se conçoit avec le plan de l’immeuble sous les yeux : nombre de portes, niveaux d’accès souhaités, et politique de rotation des intervenants. La commande suit : les cylindres sont livrés déjà accordés, et chaque porte doit être relevée pour éviter toute erreur d’accordage.',
        ],
        list: [
          'Inventaire des portes à équiper et de leur usage.',
          'Niveaux d’accès à créer et titulaires prévus.',
          'Politique de remise des clés et de retour.',
          'Relevé technique des cylindres porte par porte.',
        ],
      },
    ],
    sources: [SRC_CNPP, SRC_AG],
    faq: [
      {
        question: 'Un organigramme oblige-t-il à changer toutes les serrures ?',
        answer:
          'Il faut remplacer les cylindres des portes concernées, en général pas les serrures : un cylindre hiérarchisé se monte sur une serrure compatible. Sur un parc ancien hétérogène, un relevé préalable est nécessaire.',
      },
      {
        question: 'Que se passe-t-il quand un prestataire part ?',
        answer:
          'Avec un système révocable, la clé est désactivée sans intervention. Avec un système mécanique classique, la clé reste physique : c’est la rotation des cylindres du niveau concerné qui rétablit la sécurité.',
      },
    ],
    related: ['cylindre-cles-protegees', 'cle-perdue-que-faire', 'changement-cylindre-ou-serrure'],
    reviewed: REVIEWED,
  },
];
