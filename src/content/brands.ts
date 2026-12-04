// Lock brands we service. Product names must stay factual: check them against the maker's
// catalogue before adding new ones (see NOTES.md).

export type Brand = {
  slug: string;
  name: string;
  /** Country and founding year, as shown on the page. */
  origin: string;
  /** One line for the brand index and the meta description. */
  summary: string;
  intro: string;
  /** Product families we meet on site. */
  products: { title: string; text: string }[];
  /** Where we usually meet the brand in Île-de-France. */
  context: string;
};

// Flat URL: a /marques/ folder next to marques.html would break /marques on GitHub Pages.
export const brandPath = (slug: string) => `/serrure-${slug}`;

export const brands: Brand[] = [
  {
    slug: 'fichet',
    name: 'Fichet',
    origin: 'France, depuis 1825',
    summary: 'Serrures multipoints, cylindres haute sécurité et blocs-portes blindés.',
    intro:
      'Fichet est l’un des noms historiques de la serrurerie française, réputé pour ses serrures de haute sécurité et ses portes blindées. On trouve des serrures Fichet sur de nombreuses portes palières parisiennes, souvent installées depuis plusieurs décennies.',
    products: [
      {
        title: 'Serrures multipoints',
        text: 'Serrures 3 points et plus, en applique ou à larder, souvent montées sur des portes blindées.',
      },
      {
        title: 'Cylindres haute sécurité',
        text: 'Cylindres à clés protégées (gammes F3D, F5S…), reproductibles uniquement sur présentation de la carte de propriété.',
      },
      {
        title: 'Blocs-portes blindés',
        text: 'Portes blindées complètes, avec huisserie renforcée et serrure multipoints intégrée.',
      },
    ],
    context:
      'Très présent dans les immeubles anciens de Paris et de la petite couronne, sur des portes blindées des années 1970 à aujourd’hui.',
  },
  {
    slug: 'vachette',
    name: 'Vachette',
    origin: 'France, depuis 1864',
    summary: 'Cylindres, serrures et quincaillerie très répandus dans les logements.',
    intro:
      'Vachette est une marque française très répandue, du cylindre standard au cylindre de haute sécurité. Ses produits équipent un grand nombre de logements, de copropriétés et de locaux professionnels.',
    products: [
      {
        title: 'Cylindres européens',
        text: 'Du cylindre standard aux gammes de haute sécurité (Radial NT, VIP+…), avec clés protégées sur carte de propriété.',
      },
      {
        title: 'Serrures en applique et à larder',
        text: 'Serrures de portes palières et de portes intérieures, 1 point ou multipoints.',
      },
      {
        title: 'Organigrammes',
        text: 'Combinaisons de cylindres pour gérer plusieurs portes avec un nombre limité de clés.',
      },
    ],
    context:
      'Très courant dans les copropriétés et chez les bailleurs : portes palières, portes de hall, caves et locaux communs.',
  },
  {
    slug: 'bricard',
    name: 'Bricard',
    origin: 'France, depuis 1782',
    summary:
      'Serrures de portes palières et cylindres de sûreté, classiques des immeubles parisiens.',
    intro:
      'Bricard est une des plus anciennes marques de serrurerie françaises. Ses serrures, notamment la Chifral, équipent depuis des décennies les portes palières des immeubles parisiens.',
    products: [
      {
        title: 'Serrures de portes palières',
        text: 'Serrures en applique et multipoints, dont la gamme Chifral très présente à Paris.',
      },
      {
        title: 'Cylindres de sûreté',
        text: 'Cylindres à clés protégées, reproductibles sur présentation de la carte de propriété.',
      },
      {
        title: 'Verrous et serrures complémentaires',
        text: 'Verrous de sûreté pour doubler une serrure existante sans changer la porte.',
      },
    ],
    context:
      'Omniprésent dans les immeubles haussmanniens et anciens de Paris, souvent sur des portes en bois massif.',
  },
  {
    slug: 'picard',
    name: 'Picard',
    origin: 'France, Vimeu (Somme), depuis le XVIIIe siècle',
    summary: 'Serrures multipoints et portes blindées de fabrication française.',
    intro:
      'Picard Serrures est un fabricant français historique du Vimeu, en Picardie, berceau de la serrurerie française. La marque est connue pour ses serrures multipoints et ses portes blindées.',
    products: [
      {
        title: 'Serrures multipoints',
        text: 'Serrures 3, 5 points et plus, pour portes d’appartement et de maison.',
      },
      {
        title: 'Portes blindées',
        text: 'Blocs-portes blindés certifiés, avec serrure multipoints et cylindre haute sécurité.',
      },
      {
        title: 'Cylindres',
        text: 'Cylindres haute sécurité à clés protégées, à remplacer à l’identique ou à faire évoluer.',
      },
    ],
    context: 'Fréquent sur les portes blindées des appartements et les portes d’entrée de maisons.',
  },
  {
    slug: 'heracles',
    name: 'Héraclès',
    origin: 'France',
    summary: 'Blindages de portes, serrures multipoints et cylindres haute sécurité.',
    intro:
      'Héraclès est une marque française spécialisée dans la sécurité de la porte : blindages, serrures multipoints et cylindres. Ses produits sont très utilisés par les serruriers pour renforcer des portes existantes.',
    products: [
      {
        title: 'Blindages de porte',
        text: 'Kits de blindage pour porte existante : plaque d’acier, cornières anti-pince, serrure multipoints.',
      },
      {
        title: 'Serrures multipoints',
        text: 'Serrures en applique 3 points et plus, certifiées A2P selon les modèles.',
      },
      {
        title: 'Cylindres haute sécurité',
        text: 'Cylindres à clés protégées, reproductibles sur carte de propriété.',
      },
    ],
    context: 'Courant sur les portes palières blindées après coup, en appartement comme en maison.',
  },
  {
    slug: 'mul-t-lock',
    name: 'Mul-T-Lock',
    origin: 'Israël, depuis 1973',
    summary: 'Cylindres haute sécurité à clés protégées, très résistants au crochetage.',
    intro:
      'Mul-T-Lock est un spécialiste mondial du cylindre de haute sécurité, connu pour ses clés à goupilles télescopiques. Ses cylindres équipent de nombreuses portes blindées en France.',
    products: [
      {
        title: 'Cylindres haute sécurité',
        text: 'Gammes Interactive+, MT5+ et Classic : clés protégées, résistance au crochetage, au perçage et à l’arrachage selon les modèles.',
      },
      {
        title: 'Serrures et verrous',
        text: 'Verrous et serrures complémentaires pour renforcer une porte existante.',
      },
      {
        title: 'Organigrammes',
        text: 'Organigrammes de clés pour copropriétés et locaux professionnels.',
      },
    ],
    context: 'Souvent monté sur des portes blindées, en remplacement d’un cylindre d’origine.',
  },
  {
    slug: 'abus',
    name: 'ABUS',
    origin: 'Allemagne, depuis 1924',
    summary: 'Cylindres, verrous et cadenas de sécurité.',
    intro:
      'ABUS est un fabricant allemand connu pour ses cadenas, ses cylindres et ses équipements de sécurité. Ses cylindres offrent un bon rapport niveau de sécurité / prix pour les portes d’appartement et de maison.',
    products: [
      {
        title: 'Cylindres',
        text: 'Cylindres européens standard et haute sécurité (gamme Bravus notamment), avec clés protégées.',
      },
      {
        title: 'Verrous',
        text: 'Verrous de porte additionnels pour doubler une serrure existante.',
      },
      {
        title: 'Cadenas',
        text: 'Cadenas pour caves, locaux vélos et portails.',
      },
    ],
    context: 'Courant sur les portes de maisons, de caves et de locaux annexes.',
  },
  {
    slug: 'iseo',
    name: 'ISEO',
    origin: 'Italie, depuis 1969',
    summary: 'Cylindres et serrures multipoints, très présents en copropriété.',
    intro:
      'ISEO est un fabricant italien de cylindres, de serrures et de solutions de contrôle d’accès. Ses cylindres équipent de nombreuses portes palières et portes de parties communes.',
    products: [
      {
        title: 'Cylindres',
        text: 'Cylindres européens standard et haute sécurité (gammes R6, R9…), avec clés protégées.',
      },
      {
        title: 'Serrures multipoints',
        text: 'Serrures pour portes palières et portes blindées.',
      },
      {
        title: 'Organigrammes',
        text: 'Organigrammes pour copropriétés, bureaux et locaux techniques.',
      },
    ],
    context: 'Fréquent dans les copropriétés récentes et sur les portes de parties communes.',
  },
  {
    slug: 'kaba',
    name: 'Kaba',
    origin: 'Suisse, depuis 1862 (aujourd’hui dormakaba)',
    summary: 'Cylindres à clés réversibles et organigrammes pour copropriétés et entreprises.',
    intro:
      'Kaba, aujourd’hui intégré au groupe dormakaba, est une référence du cylindre à clés réversibles et des organigrammes. On le trouve beaucoup dans les immeubles de bureaux, les établissements publics et les copropriétés.',
    products: [
      {
        title: 'Cylindres à clés réversibles',
        text: 'Cylindres à clés protégées (gammes Kaba Gemini, Kaba expert…), reproductibles sur carte de propriété.',
      },
      {
        title: 'Organigrammes',
        text: 'Organigrammes de clés pour gérer de nombreuses portes avec des niveaux d’accès différents.',
      },
      {
        title: 'Remplacement à l’identique',
        text: 'Remplacement d’un cylindre intégré à un organigramme existant, en conservant les clés des autres portes.',
      },
    ],
    context:
      'Courant dans les bureaux, les copropriétés avec organigramme et les locaux professionnels.',
  },
  {
    slug: 'dom',
    name: 'DOM',
    origin: 'Allemagne, depuis 1936',
    summary: 'Cylindres haute sécurité et organigrammes.',
    intro:
      'DOM est un fabricant allemand de cylindres de haute sécurité et de systèmes d’organigrammes, présent en France sur des portes d’appartement comme dans les locaux professionnels.',
    products: [
      {
        title: 'Cylindres haute sécurité',
        text: 'Cylindres à clés protégées, résistants au crochetage et au perçage selon les gammes.',
      },
      {
        title: 'Organigrammes',
        text: 'Organigrammes mécaniques pour copropriétés et entreprises.',
      },
      {
        title: 'Remplacement à l’identique',
        text: 'Remplacement d’un cylindre DOM existant avec conservation des clés lorsque c’est possible.',
      },
    ],
    context: 'Rencontré sur des portes blindées et dans des locaux professionnels.',
  },
  {
    slug: 'tesa',
    name: 'TESA',
    origin: 'Espagne, depuis 1941',
    summary: 'Cylindres et serrures pour logements et locaux professionnels.',
    intro:
      'TESA est un fabricant espagnol de cylindres et de serrures, appartenant au groupe ASSA ABLOY. Ses cylindres équipent de nombreuses portes en copropriété et dans les locaux professionnels.',
    products: [
      {
        title: 'Cylindres',
        text: 'Cylindres européens standard et haute sécurité (gamme TX80 notamment), avec clés protégées.',
      },
      {
        title: 'Serrures',
        text: 'Serrures à larder et en applique pour portes d’appartement et locaux.',
      },
      {
        title: 'Organigrammes',
        text: 'Organigrammes de clés pour copropriétés et entreprises.',
      },
    ],
    context: 'Fréquent dans les résidences récentes et les locaux professionnels.',
  },
  {
    slug: 'cisa',
    name: 'CISA',
    origin: 'Italie, depuis 1926',
    summary: 'Serrures, cylindres et ferme-portes pour logements et parties communes.',
    intro:
      'CISA est un fabricant italien de serrures, de cylindres et de ferme-portes, aujourd’hui intégré au groupe Allegion. Ses produits équipent des portes palières, des portes blindées et des portes de parties communes.',
    products: [
      {
        title: 'Cylindres',
        text: 'Cylindres européens standard et haute sécurité, avec clés protégées selon les gammes.',
      },
      {
        title: 'Serrures',
        text: 'Serrures pour portes blindées, portes palières et portes métalliques.',
      },
      {
        title: 'Ferme-portes',
        text: 'Ferme-portes pour portes de hall et de parties communes.',
      },
    ],
    context: 'Rencontré sur des portes blindées et des portes de parties communes.',
  },
  {
    slug: 'mottura',
    name: 'Mottura',
    origin: 'Italie, depuis 1973 (groupe ASSA ABLOY)',
    summary: 'Serrures de portes blindées et cylindres haute sécurité à clés protégées.',
    intro:
      'Mottura est un fabricant italien fondé à Turin en 1973, spécialisé dans les serrures de haute sécurité pour portes en bois, portes blindées et coffres. Ses cylindres à clés protégées équipent de nombreuses portes blindées en Île-de-France.',
    products: [
      {
        title: 'Cylindres haute sécurité',
        text: 'Cylindres Champions (C38, C43…) à clés protégées, reproductibles uniquement sur présentation de la carte de propriété.',
      },
      {
        title: 'Serrures de portes blindées',
        text: 'Serrures en applique ou à larder pour portes blindées, parfois à deux cylindres.',
      },
      {
        title: 'Verrous et protections de cylindre',
        text: 'Verrous de sûreté et protections de cylindre pour compléter une fermeture existante.',
      },
    ],
    context:
      'Sur les portes blindées d’appartements, en particulier celles installées par des fabricants italiens.',
  },
  {
    slug: 'pollux',
    name: 'Pollux',
    origin: 'France, depuis 1929',
    summary: 'Serrures mécaniques et électroniques fabriquées en France, et contrôle d’accès.',
    intro:
      'Pollux est un fabricant français de serrures mécaniques et électroniques installé à Palaiseau, dans l’Essonne. L’entreprise familiale, créée en 1929, conçoit et fabrique en France des serrures de portes palières et des systèmes de contrôle d’accès.',
    products: [
      {
        title: 'Serrures de portes palières',
        text: 'Serrures mécaniques en applique, à un ou plusieurs points, pour portes d’appartement et de parties communes.',
      },
      {
        title: 'Contrôle d’accès',
        text: 'Solution de contrôle d’accès autonome, sans câblage, où la clé est remplacée par un badge ou un smartphone.',
      },
      {
        title: 'Organigrammes',
        text: 'Organigrammes mécaniques ou électroniques pour gérer les accès d’un immeuble.',
      },
    ],
    context:
      'Sur des portes palières et des portes de hall de copropriété, surtout en Île-de-France où le fabricant est implanté.',
  },
  {
    slug: 'jpm',
    name: 'JPM',
    origin: 'France, depuis 1645',
    summary: 'Serrures à larder et en applique, cylindres et organigrammes.',
    intro:
      'JPM est une marque française de serrurerie dont l’origine remonte à 1645, selon son historique officiel. Aujourd’hui basée à Montrouge, elle couvre les serrures à larder, les serrures en applique, les cylindres et les organigrammes pour les bâtiments résidentiels et tertiaires.',
    products: [
      {
        title: 'Serrures à larder',
        text: 'Serrures monopoints à larder pour portes intérieures et extérieures, certaines compatibles avec les blocs-portes coupe-feu.',
      },
      {
        title: 'Serrures en applique',
        text: 'Serrures pour portes en rénovation, grilles et portails.',
      },
      {
        title: 'Cylindres et organigrammes',
        text: 'Cylindres conformes à la norme EN 1303, permettant de constituer des organigrammes complexes.',
      },
    ],
    context:
      'Dans les immeubles de bureaux, les établissements recevant du public et les copropriétés.',
  },
  {
    slug: 'dierre',
    name: 'Dierre',
    origin: 'Italie, depuis 1975 (filiale française depuis 1998)',
    summary: 'Portes blindées et serrures de sécurité produites par le fabricant.',
    intro:
      'Dierre est un fabricant italien de portes blindées et de fermetures de sécurité, créé en 1975 par les frères De Robertis. Présente en France depuis 1998 via Dierre France, la marque fabrique elle-même ses serrures dans ses usines.',
    products: [
      {
        title: 'Portes blindées',
        text: 'Blocs-portes blindés pour appartements et maisons, avec serrure de sécurité intégrée.',
      },
      {
        title: 'Serrures de sécurité',
        text: 'Serrures et cylindres produits par le fabricant pour équiper ses portes.',
      },
      {
        title: 'Portes intérieures et de garage',
        text: 'Portes intérieures, portes de garage et fermetures de sécurité de la même gamme.',
      },
    ],
    context: 'Sur des portes blindées d’appartements, notamment en résidence récente.',
  },
  {
    slug: 'stremler',
    name: 'Stremler',
    origin: 'France',
    summary: 'Serrures multipoints, serrures à larder et systèmes de tringles.',
    intro:
      'Stremler est une marque historique de serrurerie française, issue d’une activité industrielle développée à la fin du XIXe siècle. Elle est spécialisée dans les mécanismes de fermeture pour l’habitat et le bâtiment : serrures à larder, serrures multipoints et systèmes de tringles.',
    products: [
      {
        title: 'Serrures multipoints',
        text: 'Serrures 3 points et plus pour portes d’entrée et portes palières.',
      },
      {
        title: 'Serrures à larder',
        text: 'Serrures monopoints pour portes en bois, en rénovation comme en construction.',
      },
      {
        title: 'Tringles et accessoires',
        text: 'Systèmes de tringles et équipements de fermeture pour portes et menuiseries.',
      },
    ],
    context: 'Sur des portes d’entrée et des portes palières d’immeubles récents ou rénovés.',
  },
  {
    slug: 'metalux',
    name: 'Metalux',
    origin: 'France, depuis 1830 (groupe DOM Security)',
    summary: 'Serrures pour profil étroit et portes métalliques, cylindres et barres anti-panique.',
    intro:
      'Metalux est une marque française du groupe DOM Security, dont les ateliers sont à Saint-Dizier. Son origine est revendiquée en 1830. Elle est réputée pour ses serrures de profils métalliques étroits, très utilisées sur les portes métalliques et les portes de parties communes.',
    products: [
      {
        title: 'Serrures pour profil étroit',
        text: 'La serrure n°7 et les gammes destinées aux portes métalliques à profil étroit.',
      },
      {
        title: 'Serrures en applique et à larder',
        text: 'Serrures pour portes bois, portes métalliques et portes vitrées.',
      },
      {
        title: 'Barres anti-panique et gâches',
        text: 'Barres anti-panique, gâches électriques et cylindres pour les bâtiments recevant du public.',
      },
    ],
    context: 'Sur les portes métalliques de halls, de caves et de locaux techniques.',
  },
  {
    slug: 'vak',
    name: 'VAK',
    origin: 'France, marque de Picard Serrures',
    summary:
      'Serrures de haute sécurité en applique et clés protégées, fabriquées par Picard Serrures.',
    intro:
      'VAK est la marque de serrures de haute sécurité de Picard Serrures, fabricant français du Vimeu. Ses serrures en applique équipent des portes d’appartement et des portes blindées, avec des clés dont la reproduction est réservée au fabricant.',
    products: [
      {
        title: 'Serrures en applique',
        text: 'Serrures de sécurité en applique, dont la gamme Sérénis, certifiées A2P selon les modèles.',
      },
      {
        title: 'Jeux de pompes et clés',
        text: 'Blocs et jeux de pompes à clés protégées (Vakmobil…), dont la copie passe obligatoirement par le fabricant.',
      },
      {
        title: 'Portes blindées équipées',
        text: 'Serrures VAK montées d’origine sur des portes blindées du même fabricant.',
      },
    ],
    context:
      'Sur des portes palières et des portes blindées installées par des serruriers du réseau Picard.',
  },
  {
    slug: 'muel',
    name: 'Muel',
    origin: 'France, depuis 1896 (groupe Tordjman Métal)',
    summary: 'Serrures en applique de 1 à 7 points, fabriquées en France.',
    intro:
      'Muel est une marque historique de serrurerie française, issue d’une entreprise créée en 1896 et acquise par le groupe Tordjman Métal en 2011. Elle propose une large gamme de serrures en applique et encastrées, du simple point au 7 points.',
    products: [
      {
        title: 'Serrures multipoints en applique',
        text: 'Serrures 3, 5 et 7 points en applique, certifiées A2P selon les modèles.',
      },
      {
        title: 'Serrures encastrées',
        text: 'Serrures intégrées à l’intérieur de la porte, pour les menuiseries bois.',
      },
      {
        title: 'Cylindres',
        text: 'Serrures à un ou deux cylindres, avec cylindres de sécurité à clés protégées.',
      },
    ],
    context:
      'Sur des portes palières et des portes d’entrée d’appartement, souvent après blindage.',
  },
  {
    slug: 'reelax',
    name: 'Reelax',
    origin: 'France, marque du groupe Tordjman Métal depuis 1998',
    summary: 'Serrures de sécurité, blindages et portes blindées fabriqués en France.',
    intro:
      'Reelax est la marque de serrures du groupe Tordjman Métal, qui a acquis en 1998 la marque Reel et l’a renommée Reelax. Elle couvre la sécurité de la porte : serrures de sécurité, blindages et portes blindées, avec des mécanismes fabriqués par le groupe.',
    products: [
      {
        title: 'Serrures de sécurité',
        text: 'Serrures en applique et encastrées pour portes d’appartement et portes blindées.',
      },
      {
        title: 'Blindages de porte',
        text: 'Kits de blindage pour renforcer une porte existante : plaque d’acier, cornières anti-pince, serrure multipoints.',
      },
      {
        title: 'Portes blindées',
        text: 'Blocs-portes blindés fabriqués en France, équipés des serrures de la marque.',
      },
    ],
    context: 'Sur des portes blindées et des portes palières installées en Île-de-France.',
  },
  {
    slug: 'locinox',
    name: 'Locinox',
    origin: 'Belgique, depuis 1988',
    summary: 'Serrures et quincaillerie pour portails, portillons et clôtures.',
    intro:
      'Locinox est un fabricant belge fondé en 1988, spécialisé dans les équipements de verrouillage et de contrôle d’accès pour portails, portillons et clôtures : serrures, ferme-portes, charnières et accessoires. Ses produits sont conçus pour l’extérieur et pour un montage rapide.',
    products: [
      {
        title: 'Serrures de portail',
        text: 'Serrures et verrous pour portails et portillons, réversibles gauche/droite selon les modèles.',
      },
      {
        title: 'Ferme-portes',
        text: 'Ferme-portes hydrauliques pour portails et portillons battants.',
      },
      {
        title: 'Charnières et accessoires',
        text: 'Charnières réglables, butées et fixations rapides pour portails.',
      },
    ],
    context: 'Sur les portails et portillons de maisons et de copropriétés.',
  },
  {
    slug: 'decayeux',
    name: 'Decayeux',
    origin: 'France, depuis 1872',
    summary: 'Boîtes aux lettres, portes de hall et serrures fabriquées en France.',
    intro:
      'Decayeux est une entreprise familiale française fondée en 1872, spécialisée dans les boîtes aux lettres, les portes de hall et les serrures. Elle équipe les halls d’immeubles et les parties communes depuis un siècle et demi.',
    products: [
      {
        title: 'Boîtes aux lettres et à colis',
        text: 'Boîtes aux lettres normalisées et boîtes à colis pour halls d’immeubles.',
      },
      {
        title: 'Portes de hall et palières',
        text: 'Portes de hall, portes palières et portes sécurisées.',
      },
      {
        title: 'Serrures et cylindres',
        text: 'Serrures, cylindres et coffres-forts pour logements et parties communes.',
      },
    ],
    context: 'Sur les portes de hall et les boîtes aux lettres des copropriétés.',
  },
  {
    slug: 'marc',
    name: 'MARC',
    origin: 'Portugal, depuis 1966 (groupe ASSA ABLOY depuis 2021)',
    summary: 'Serrures, cylindres et batteuses pour portes bois, aluminium et métalliques.',
    intro:
      'MARC est une marque portugaise de serrures et de fermetures, fondée en 1966 à Águeda et rattachée au groupe ASSA ABLOY depuis 2021. Elle produit des serrures, des cylindres et des batteuses pour portes en bois, en aluminium et métalliques.',
    products: [
      {
        title: 'Serrures en applique et à larder',
        text: 'Serrures pour portes bois, portes métalliques et profilés aluminium.',
      },
      {
        title: 'Cylindres',
        text: 'Cylindres européens, avec organigrammes de clés selon les gammes.',
      },
      {
        title: 'Batteuses',
        text: 'Batteuses et fermetures complémentaires pour portes.',
      },
    ],
    context: 'Sur des portes d’entrée et des portes de locaux, notamment en construction neuve.',
  },
];

// What we do on any brand: shown on every brand page.
export const brandServices = [
  {
    title: 'Dépannage',
    text: 'Serrure bloquée, clé cassée, porte claquée : ouverture et remise en service, en privilégiant les techniques sans dégât.',
  },
  {
    title: 'Remplacement à l’identique',
    text: 'Remplacement d’un cylindre ou d’une serrure par un modèle compatible, sans modifier la porte.',
  },
  {
    title: 'Montée en gamme',
    text: 'Passage à un cylindre de haute sécurité ou à une serrure multipoints certifiée A2P, adaptés à la porte.',
  },
  {
    title: 'Clés sur carte de propriété',
    text: 'Commande de clés supplémentaires auprès du fabricant sur présentation de la carte de propriété et d’une pièce d’identité.',
  },
];
