// Hand-written local content for each city page. Every page must say something specific
// about its town (Google penalises near-duplicate "doorway" pages). Keep the keys in sync
// with `cityFacts` (src/content/city-facts.ts); a missing entry fails the build.

export type Housing =
  'pavillons' | 'haussmannien' | 'faubourien' | 'grands-ensembles' | 'recent' | 'locaux-pro';

export type CityText = {
  /** 2–3 sentences on the town itself and what it means for doors and locks. */
  intro: string;
  /** Neighbourhoods and landmarks. Only well-known, verifiable names. */
  districts: string[];
  /** Dominant building types, most common first. Drives the advice blocks. */
  housing: Housing[];
  /** The typical local request, in one short paragraph. */
  focus: string;
  /** A second local angle ("bon à savoir"): building era, access, local constraint. */
  details: string;
};

export const cityTexts: Record<string, CityText> = {
  'paris-1': {
    intro:
      'Le 1er arrondissement concentre le Louvre, le Palais-Royal, les Halles et la place Vendôme. C’est un arrondissement de passage, très touristique, où les logements sont souvent des pied-à-terre et des appartements de fonction.',
    districts: ['Louvre', 'Palais-Royal', 'Les Halles', 'Place Vendôme', 'Saint-Honoré'],
    housing: ['haussmannien'],
    focus:
      'Nos interventions y concernent surtout des portes palières d’immeubles haussmanniens et des portes d’appartements loués en courte durée : cylindres à changer entre deux occupants et serrures de portes de service.',
    details:
      'Beaucoup d’appartements du 1er sont des résidences secondaires ou des locations meublées, souvent inoccupées : une porte palière solide et un cylindre à clés protégées évitent de dépendre d’une clé qui circule. Les accès en cour et les entrées sur rue piétonne compliquent le stationnement.',
  },
  'paris-2': {
    intro:
      'Le 2e arrondissement est celui de la Bourse, du Sentier, de la rue Montorgueil et des Grands-Boulevards. Le tissu est dense, mêlant immeubles haussmanniens, anciens ateliers de confection et commerces en rez-de-chaussée.',
    districts: ['Bourse', 'Sentier', 'Montorgueil', 'Grands-Boulevards', 'Rue Vivienne'],
    housing: ['haussmannien', 'faubourien'],
    focus:
      'Les demandes portent sur les portes palières des immeubles anciens, les portes de commerces et de réserves du Sentier, et les serrures de locaux professionnels hérités des anciens ateliers.',
    details:
      'Le Sentier conserve beaucoup d’immeubles d’atelier où les plateaux ont été découpés en bureaux et en logements : il y a souvent plusieurs portes sur un même palier, et chacune est un accès. Nous relevons le nombre d’accès avant de proposer une solution.',
  },
  'paris-3': {
    intro:
      'Le 3e arrondissement, le Haut-Marais, est composé d’immeubles anciens, d’hôtels particuliers et d’anciens ateliers devenus logements, galeries ou boutiques, autour des Arts-et-Métiers, du Temple et de la rue de Bretagne.',
    districts: [
      'Haut-Marais',
      'Arts-et-Métiers',
      'Temple',
      'Enfants-Rouges',
      'Rue de Bretagne',
      'Archives',
    ],
    housing: ['faubourien', 'haussmannien', 'locaux-pro'],
    focus:
      'Portes anciennes à renforcer avec discrétion, portes de cours et cochères pour les syndics, ateliers et boutiques à équiper de serrures et cylindres de haute sécurité.',
    details:
      'Dans le Haut-Marais, les hôtels particuliers et immeubles anciens ont souvent des portes cochères monumentales et des cours partagées entre plusieurs bâtiments. La gestion des clés entre copropriétaires, commerces et ateliers devient vite complexe : un organigramme permet de donner à chacun les bons accès.',
  },
  'paris-4': {
    intro:
      'Le 4e arrondissement, du Marais à l’île Saint-Louis et à l’Hôtel de Ville, compte de nombreux immeubles très anciens, souvent des XVIIe et XVIIIe siècles, avec portes cochères, cours et escaliers d’origine.',
    districts: [
      'Marais',
      'Île Saint-Louis',
      'Île de la Cité',
      'Saint-Paul',
      'Hôtel de Ville',
      'Arsenal',
    ],
    housing: ['haussmannien', 'faubourien', 'locaux-pro'],
    focus:
      'Portes anciennes en bois massif à renforcer sans les dénaturer, serrures en applique à remplacer ou doubler, portes cochères pour les syndics, boutiques du Marais. Nous privilégions des solutions discrètes compatibles avec le caractère patrimonial des immeubles.',
    details:
      'Dans le Marais et sur l’île Saint-Louis, les immeubles anciens ont parfois des portes et des serrures elles-mêmes anciennes, de grande qualité. Nous privilégions leur conservation : remise en état, doublage par un verrou de haute sécurité ou blindage invisible depuis le palier. Les boutiques du quartier demandent des serrures robustes et discrètes.',
  },
  'paris-5': {
    intro:
      'Le 5e arrondissement, c’est le Quartier latin, la montagne Sainte-Geneviève, le jardin des Plantes et la rue Mouffetard. Les immeubles anciens y côtoient les établissements universitaires et les petits commerces.',
    districts: [
      'Quartier latin',
      'Rue Mouffetard',
      'Jardin des Plantes',
      'Val-de-Grâce',
      'Sorbonne',
    ],
    housing: ['haussmannien'],
    focus:
      'Nous intervenons sur des portes palières anciennes, souvent en bois massif avec une serrure en applique, et sur les portes d’appartements loués à des étudiants, où le changement de cylindre entre deux locations est fréquent.',
    details:
      'Les immeubles du Quartier latin sont souvent étroits, avec une cage d’escalier en vis et des portes palières peu profondes : tous les modèles de serrure ne rentrent pas. Un relevé sur place est indispensable avant de commander.',
  },
  'paris-6': {
    intro:
      'Le 6e arrondissement s’organise autour de Saint-Germain-des-Prés, de l’Odéon et du jardin du Luxembourg. Le bâti est ancien et de standing, avec de nombreux rez-de-chaussée commerciaux et des appartements de grande surface.',
    districts: ['Saint-Germain-des-Prés', 'Odéon', 'Luxembourg', 'Notre-Dame-des-Champs'],
    housing: ['haussmannien'],
    focus:
      'Les demandes concernent des portes palières de standing et des portes d’appartements anciens : blindage discret, cylindres à clés protégées et serrures certifiées, avec un rendu impeccable côté palier.',
    details:
      'Dans les immeubles du 6e, les portes palières d’origine sont souvent protégées par le règlement de copropriété et ne peuvent pas être remplacées. Le renforcement se fait par l’intérieur, avec un habillage qui conserve l’aspect et les moulures d’origine.',
  },
  'paris-7': {
    intro:
      'Le 7e arrondissement abrite les Invalides, le Gros-Caillou, l’École militaire et une partie des ministères. C’est un arrondissement calme, avec de grands appartements et un bâti haussmannien très homogène.',
    districts: ['Invalides', 'Gros-Caillou', 'École-Militaire', 'Saint-Thomas-d’Aquin'],
    housing: ['haussmannien'],
    focus:
      'Nos interventions portent sur des portes palières haussmanniennes et sur les portes de locaux d’activité, cabinets et sièges d’associations : cylindres, blindages et organigrammes de clés.',
    details:
      'Les immeubles du 7e ont souvent un hall avec concierge et un contrôle d’accès déjà en place : la porte palière reste la seule barrière propre au logement. C’est là que nous concentrons le conseil, plutôt que sur des dispositifs électroniques redondants.',
  },
  'paris-8': {
    intro:
      'Le 8e arrondissement réunit les Champs-Élysées, la Madeleine, le faubourg Saint-Honoré, l’Europe et le parc Monceau. Il combine bureaux, commerces de luxe et appartements de très grande surface.',
    districts: ['Champs-Élysées', 'La Madeleine', 'Faubourg-Saint-Honoré', 'Europe', 'Monceau'],
    housing: ['haussmannien', 'locaux-pro'],
    focus:
      'Les demandes concernent des portes d’appartements de standing, des portes de bureaux et de commerces, et des accès de locaux techniques : cylindres à clés protégées, organigrammes et serrures certifiées.',
    details:
      'Sur les Champs-Élysées et autour de la Madeleine, les immeubles mêlent souvent bureaux et logements avec des accès distincts sur la même façade. Il faut identifier le bon escalier avant de se déplacer : un hall de bureaux ne mène pas toujours aux appartements.',
  },
  'paris-9': {
    intro:
      'Le 9e arrondissement s’étend de l’Opéra à Pigalle, en passant par la Trinité, Saint-Georges et la rue Cadet. Le bâti est dense et ancien, avec une forte proportion d’immeubles haussmanniens et de faubourgs.',
    districts: ['Opéra', 'Pigalle', 'La Trinité', 'Saint-Georges', 'Rue Cadet'],
    housing: ['haussmannien', 'faubourien'],
    focus:
      'Nous intervenons sur des portes palières d’immeubles anciens sans gardien, sur des portes de commerces et sur les portes d’appartements meublés de Pigalle et de Saint-Georges.',
    details:
      'Beaucoup d’immeubles du 9e ont une porte de hall abîmée ou laissée ouverte, et une porte palière d’origine en bois plein : c’est cette dernière qui protège réellement le logement. Un cylindre certifié et un renfort de bâti y sont prioritaires.',
  },
  'paris-10': {
    intro:
      'Le 10e arrondissement, entre les gares du Nord et de l’Est, le canal Saint-Martin et le faubourg Saint-Denis, est fait d’immeubles haussmanniens et de faubourg, de cours et de passages, avec beaucoup de commerces et de petits bureaux.',
    districts: [
      'Canal Saint-Martin',
      'Gare du Nord',
      'Gare de l’Est',
      'Faubourg Saint-Denis',
      'Château-d’Eau',
      'Porte Saint-Martin',
    ],
    housing: ['haussmannien', 'faubourien', 'locaux-pro'],
    focus:
      'Portes palières anciennes à renforcer, portes cochères et portes de cours pour les syndics, serrures de boutiques et de bureaux. Les petites surfaces louées meublées nous demandent souvent des changements de cylindres entre deux occupants.',
    details:
      'Le 10e compte de nombreuses cours intérieures et passages couverts, avec des portes de cour donnant directement sur la rue. Pour les syndics, ces accès communs sont prioritaires. Les commerces des faubourgs Saint-Denis et Saint-Martin nous demandent aussi des serrures robustes pour leurs réserves et portes arrière.',
  },
  'paris-11': {
    intro:
      'Le 11e est l’un des arrondissements les plus denses de Paris : immeubles haussmanniens autour de République et Voltaire, immeubles de faubourg et passages autour d’Oberkampf, de la rue de la Roquette et du Faubourg Saint-Antoine.',
    districts: [
      'Oberkampf',
      'Roquette',
      'Folie-Méricourt',
      'Sainte-Marguerite',
      'Voltaire',
      'Bastille',
    ],
    housing: ['haussmannien', 'faubourien'],
    focus:
      'Beaucoup de petits logements en étage avec des portes palières anciennes, peu résistantes : blindage, cylindre de haute sécurité ou serrure multipoints selon le budget. Les portes de cours et de caves des immeubles de faubourg sont aussi des points faibles que nous traitons pour les syndics.',
    details:
      'Le 11e compte beaucoup de petits logements loués, meublés ou non, où les clés changent souvent de mains. Changer le cylindre entre deux locataires est la seule façon d’être sûr qu’aucune ancienne clé ne circule. Avec un cylindre à clés protégées, le propriétaire garde la carte et contrôle les doubles.',
  },
  'paris-12': {
    intro:
      'Du faubourg Saint-Antoine à Bercy et à la Porte Dorée, le 12e arrondissement mêle immeubles haussmanniens, cours d’artisans du Faubourg, résidences des années 1970 et immeubles récents de Bercy. Le cours de Vincennes et l’avenue Daumesnil en sont les grands axes.',
    districts: [
      'Faubourg Saint-Antoine',
      'Aligre',
      'Daumesnil',
      'Bel-Air',
      'Picpus',
      'Bercy',
      'Porte Dorée',
    ],
    housing: ['haussmannien', 'faubourien', 'recent'],
    focus:
      'Portes palières anciennes dans les immeubles du Faubourg et de Daumesnil, souvent avec une serrure en applique d’origine ; portes blindées d’origine dans les résidences plus récentes, dont il faut remplacer le cylindre. Nous travaillons aussi pour les syndics sur les portes cochères et de caves.',
    details:
      'Autour du marché d’Aligre et du Faubourg Saint-Antoine, de nombreux immeubles abritent encore des cours d’anciens ateliers d’ébénistes, avec des portes de cour donnant sur la rue. Pour les syndics, nous sécurisons ces accès communs. Vers Bercy et la Porte Dorée, les immeubles plus récents ont des portes blindées d’origine à mettre à niveau.',
  },
  'paris-13': {
    intro:
      'Le 13e arrondissement associe la Butte-aux-Cailles et ses petites maisons, les tours des Olympiades et du quartier asiatique, les immeubles haussmanniens des Gobelins et le quartier neuf de Paris Rive Gauche.',
    districts: [
      'Butte-aux-Cailles',
      'Gobelins',
      'Olympiades',
      'Place d’Italie',
      'Paris Rive Gauche',
      'Maison-Blanche',
    ],
    housing: ['grands-ensembles', 'haussmannien', 'recent'],
    focus:
      'Tours et grandes copropriétés (portes palières, caves, organigrammes pour les syndics), immeubles anciens des Gobelins (blindage de portes), immeubles neufs de Paris Rive Gauche (cylindres et clés protégées).',
    details:
      'Les tours des Olympiades et des grands ensembles du 13e ont des parties communes complexes : halls, ascenseurs, caves, parkings. Les syndics y gèrent de nombreuses clés ; un organigramme bien conçu simplifie cette gestion. À la Butte-aux-Cailles, les petites maisons demandent plutôt des serrures de porte d’entrée.',
  },
  'paris-14': {
    intro:
      'Le 14e arrondissement va de Montparnasse à Denfert-Rochereau, en passant par Plaisance, Pernety et Alésia. Le bâti mêle immeubles haussmanniens, faubourgs et résidences des années 1970.',
    districts: ['Montparnasse', 'Denfert-Rochereau', 'Plaisance', 'Pernety', 'Alésia'],
    housing: ['haussmannien', 'faubourien', 'recent'],
    focus:
      'Les demandes portent sur les portes palières des immeubles anciens de Plaisance et de Pernety, les portes de commerces d’Alésia et les cylindres des résidences autour de Montparnasse.',
    details:
      'Autour de la gare Montparnasse, les immeubles des années 1960-1970 ont des portes palières standardisées avec le même cylindre d’un étage à l’autre. Le remplacer par un modèle à clés protégées est rapide et change réellement le niveau de sécurité.',
  },
  'paris-15': {
    intro:
      'Le 15e est l’arrondissement le plus peuplé de Paris : il s’étend de Vaugirard et Grenelle jusqu’à Javel et Beaugrenelle, avec un mélange d’immeubles haussmanniens, de résidences des années 1970 et de tours récentes.',
    districts: ['Vaugirard', 'Grenelle', 'Javel', 'Convention', 'Beaugrenelle'],
    housing: ['haussmannien', 'recent'],
    focus:
      'Nous intervenons sur les portes palières des immeubles anciens de Vaugirard et de Grenelle, sur les résidences collectives de Beaugrenelle et de Javel, et sur les portes de caves de grandes copropriétés.',
    details:
      'Les grandes copropriétés du front de Seine ont des sous-sols étendus avec des portes de caves et de parking souvent forcées. Sécuriser ces accès est parfois plus utile, et moins coûteux, que de blinder chaque porte palière.',
  },
  'paris-16': {
    intro:
      'Le 16e arrondissement s’étend de Chaillot et du Trocadéro à Passy, La Muette et Auteuil, jusqu’au bois de Boulogne. Le bâti est haussmannien et de standing, avec de nombreux immeubles de pierre de taille et des hôtels particuliers.',
    districts: ['Chaillot', 'Trocadéro', 'Passy', 'La Muette', 'Auteuil'],
    housing: ['haussmannien'],
    focus:
      'Les demandes concernent des portes palières de haut standing et des portes d’entrée d’hôtels particuliers : blindage discret, cylindres à clés protégées et serrures certifiées, avec un rendu soigné côté palier.',
    details:
      'Dans le 16e, les portes palières sont souvent en bois précieux et protégées par la copropriété : le remplacement est rarement autorisé. Le blindage intérieur, invisible depuis le palier, permet d’améliorer fortement la résistance sans toucher à l’existant.',
  },
  'paris-17': {
    intro:
      'Le 17e arrondissement va des Batignolles et des Épinettes aux Ternes et à Wagram, avec un bâti haussmannien au sud et des faubourgs plus populaires au nord.',
    districts: ['Batignolles', 'Ternes', 'Épinettes', 'Monceau', 'Wagram'],
    housing: ['haussmannien', 'faubourien'],
    focus:
      'Nous intervenons sur les portes palières des immeubles haussmanniens des Ternes et de Wagram, sur celles des faubourgs des Épinettes et des Batignolles, et sur les portes de commerces de quartier.',
    details:
      'Entre le sud et le nord de l’arrondissement, le bâti n’a rien à voir : portes haussmanniennes épaisses au sud, portes de faubourg plus légères et souvent en applique au nord. La solution technique et le budget ne sont pas les mêmes.',
  },
  'paris-18': {
    intro:
      'Le 18e arrondissement, de Montmartre à la Goutte-d’Or et à la Porte de la Chapelle, offre une grande variété d’immeubles : anciens immeubles de faubourg, immeubles haussmanniens, villas et résidences plus récentes.',
    districts: [
      'Montmartre',
      'Abbesses',
      'Goutte-d’Or',
      'Jules-Joffrin',
      'La Chapelle',
      'Porte de Clignancourt',
    ],
    housing: ['haussmannien', 'faubourien', 'grands-ensembles'],
    focus:
      'Beaucoup de petits appartements en étage aux portes peu résistantes, souvent avec une serrure ancienne en applique : blindage, cylindre haute sécurité ou serrure multipoints. Pour les syndics, portes de hall, cours et caves.',
    details:
      'Sur la butte Montmartre, les immeubles sont anciens et les escaliers étroits : l’accès du matériel est parfois compliqué, ce qui oriente le choix vers un blindage de la porte existante plutôt qu’un bloc-porte complet. Côté Goutte-d’Or et La Chapelle, les syndics nous sollicitent pour les portes de hall et de caves.',
  },
  'paris-19': {
    intro:
      'Le 19e arrondissement va des Buttes-Chaumont au bassin de la Villette, avec des immeubles haussmanniens, des villas pavillonnaires de la Mouzaïa et de grands ensembles vers la Porte de Pantin et Flandre. C’est l’un des arrondissements les plus contrastés de Paris.',
    districts: [
      'Buttes-Chaumont',
      'Bassin de la Villette',
      'Mouzaïa',
      'Belleville',
      'Flandre',
      'Porte de Pantin',
    ],
    housing: ['haussmannien', 'grands-ensembles', 'faubourien'],
    focus:
      'Portes palières anciennes à blinder près des Buttes-Chaumont, portes de maisons de la Mouzaïa à sécuriser, parties communes de grandes résidences pour les bailleurs. Nous intervenons aussi sur les portes de caves souvent visées dans les immeubles anciens.',
    details:
      'Dans les villas de la Mouzaïa, les maisons sont petites et anciennes, avec des portes d’entrée en bois donnant directement sur des ruelles pavées. Le blindage doit rester discret pour respecter le caractère du quartier. Autour du bassin de la Villette, les immeubles plus récents ont des portes blindées dont il suffit souvent de changer le cylindre.',
  },
  'paris-20': {
    intro:
      'Le 20e arrondissement, de Belleville à la Porte de Montreuil, est un arrondissement de collines et de ruelles. On y trouve des immeubles de faubourg, des villas et cités pavillonnaires (Campagne à Paris, Saint-Blaise), des immeubles haussmanniens autour de Gambetta et des résidences des années 1970.',
    districts: [
      'Belleville',
      'Ménilmontant',
      'Gambetta',
      'Père-Lachaise',
      'Saint-Blaise',
      'Campagne à Paris',
      'Porte de Montreuil',
    ],
    housing: ['faubourien', 'haussmannien', 'grands-ensembles'],
    focus:
      'Portes palières anciennes à renforcer, petites maisons des villas à sécuriser, parties communes des résidences pour les bailleurs. Les petites rues de Saint-Blaise et de la Campagne à Paris demandent souvent des solutions sur mesure.',
    details:
      'Dans les villas pavillonnaires du 20e, les maisons sont anciennes et souvent rénovées par étapes : la porte d’entrée a parfois été changée, mais pas la porte de service ou l’accès au jardin. Côté Belleville et Ménilmontant, les immeubles de faubourg demandent un renforcement des portes palières et des portes de caves.',
  },
  paris: {
    intro:
      'Paris réunit vingt arrondissements aux bâti très différents : pierre de taille haussmannienne à l’ouest, immeubles de faubourg et anciens ateliers à l’est, résidences récentes sur les anciennes emprises industrielles. Chaque arrondissement a ses contraintes d’accès, ses règlements de copropriété et ses serrures.',
    districts: [
      'Le Marais',
      'Montmartre',
      'Bastille',
      'Quartier latin',
      'Champs-Élysées',
      'Butte-aux-Cailles',
      'Batignolles',
    ],
    housing: ['haussmannien', 'faubourien', 'recent'],
    focus:
      'Nos interventions parisiennes vont de l’ouverture de porte palière dans un immeuble haussmannien au blindage d’une porte d’atelier du 11e, en passant par les portes de hall et de caves pour les syndics. Le stationnement et les accès en cour imposent souvent de prévoir le matériel en conséquence.',
    details:
      'Beaucoup d’immeubles parisiens ont une porte palière en bois d’origine, avec une serrure en applique et parfois une simple targette : le blindage de la porte existante est alors plus adapté qu’un remplacement complet, et il respecte les moulures comme le règlement de copropriété. Les rues piétonnes et les cours intérieures allongent le temps d’accès : nous prévoyons la visite en conséquence.',
  },
  'bussy-saint-georges': {
    intro:
      'Bussy-Saint-Georges, ville nouvelle du secteur du Val de Bussy, s’est construite en grande partie depuis les années 1990 : résidences récentes, maisons de lotissement, et un quartier d’affaires près de la gare RER A.',
    districts: [
      'Centre-ville',
      'Gare de Bussy-Saint-Georges',
      'Sycomore',
      'Génitoy',
      'Lac de la Brosse',
    ],
    housing: ['recent', 'pavillons', 'locaux-pro'],
    focus:
      'Portes de maisons de lotissement souvent équipées de serrures standard à renforcer, copropriétés récentes avec cylindres européens à remplacer ou à passer sur clés protégées, bureaux du quartier de la gare.',
    details:
      'Dans une ville construite en grande partie récemment, les maisons de lotissement sont souvent équipées de portes d’entrée standard, avec des serrures d’entrée de gamme. Les remplacer par une serrure multipoints certifiée et un cylindre à clés protégées est une amélioration rapide, sans changer la porte.',
  },
  'champs-sur-marne': {
    intro:
      'Champs-sur-Marne, connue pour son château et pour la cité Descartes, pôle universitaire et de recherche, combine un vieux bourg, des quartiers pavillonnaires et des résidences étudiantes et récentes.',
    districts: ['Vieux bourg', 'Château de Champs', 'Cité Descartes', 'Bois de Grâce'],
    housing: ['pavillons', 'recent', 'locaux-pro'],
    focus:
      'Maisons du bourg et des lotissements (serrures, renforcements), résidences récentes (cylindres, clés protégées), locaux de la cité Descartes (organigrammes et portes de locaux techniques).',
    details:
      'La présence de l’université et des écoles de la cité Descartes entraîne de nombreux logements étudiants, où les occupants changent chaque année. Changer le cylindre entre deux locataires est indispensable. Pour les établissements et laboratoires, nous gérons des organigrammes avec des niveaux d’accès différents.',
  },
  chelles: {
    intro:
      'Chelles, aux portes de la Seine-et-Marne, est une grande ville pavillonnaire avec un centre ancien autour de l’abbaye et des résidences vers la gare RER E et les Coudreaux.',
    districts: [
      'Centre-ville',
      'Abbaye',
      'Gare de Chelles-Gournay',
      'Coudreaux',
      'Chantereine',
      'Mont-Chalâts',
    ],
    housing: ['pavillons', 'recent', 'grands-ensembles'],
    focus:
      'Maisons à sécuriser, serrures 3 ou 5 points à remplacer, cylindres de copropriétés à changer.',
    details:
      'Chelles compte beaucoup de maisons familiales avec garage et jardin, ainsi que des résidences récentes autour de la gare. Pour les maisons, nous conseillons une serrure de porte d’entrée multipoints et la sécurisation de la porte de garage. Pour les copropriétés, nous intervenons sur les portes palières et parties communes.',
  },
  fontainebleau: {
    intro:
      'Fontainebleau s’organise autour de son château et de la forêt qui l’entoure, avec un centre historique dense, des quartiers pavillonnaires et une population étudiante liée à l’INSEAD. Ville touristique, elle compte aussi beaucoup de résidences secondaires.',
    districts: [
      'Centre historique',
      'Château',
      'Rue Grande',
      'Quartier des Sablons',
      'Forêt de Fontainebleau',
    ],
    housing: ['haussmannien', 'pavillons', 'recent'],
    focus:
      'Sur les maisons du pourtour de la forêt, ce sont surtout des remplacements de serrures de porte d’entrée et des renforts après effraction. Dans le centre, les appartements anciens demandent plutôt un cylindre anti-crochetage ou un blindage de porte palière.',
    details:
      'Les résidences secondaires restent souvent inoccupées plusieurs semaines : une porte d’entrée visiblement solide reste la meilleure dissuasion. Sur les pavillons en lisière de forêt, les portes de garage et de dépendances sont aussi fréquemment attaquées et méritent le même niveau de protection que l’entrée.',
  },
  'magny-le-hongre': {
    intro:
      'Magny-le-Hongre est l’une des communes les plus récentes du secteur de Val d’Europe, à côté de Disneyland Paris. Le bourg ancien côtoie des lotissements neufs et des résidences construites ces vingt dernières années.',
    districts: ['Le Bourg', 'Val d’Europe', 'Forêt de Ferrières'],
    housing: ['recent', 'pavillons'],
    focus:
      'Ici, l’essentiel des demandes porte sur les copropriétés récentes : cylindre standard à remplacer par un modèle à clés protégées, serrure de porte d’entrée de maison de lotissement, et sécurisation après emménagement.',
    details:
      'Dans les constructions récentes, les portes palières sont déjà renforcées mais les cylindres installés par le promoteur restent souvent basiques et interchangeables. Le remplacement du seul cylindre, avec des clés sur carte de propriété, suffit souvent à changer complètement le niveau de sécurité.',
  },
  meaux: {
    intro:
      'Meaux est la sous-préfecture de Seine-et-Marne, organisée autour de sa cathédrale et de son centre ancien, avec les quartiers de Beauval et de la Pierre-Collinet et de vastes zones pavillonnaires.',
    districts: ['Centre-ville', 'Cathédrale', 'Beauval', 'La Pierre-Collinet', 'Saint-Faron'],
    housing: ['haussmannien', 'pavillons', 'recent'],
    focus:
      'Les demandes vont des portes palières du centre ancien aux portes d’entrée de pavillons de la périphérie, en passant par les portes de hall des ensembles de Beauval et de la Pierre-Collinet.',
    details:
      'Le centre ancien de Meaux a des portes étroites et parfois cintrées, dans des immeubles de brique : les modèles de serrure standard ne rentrent pas toujours. Nous prenons les mesures sur place avant de commander.',
  },
  montevrain: {
    intro:
      'Montévrain s’est développé très vite avec Val d’Europe, entre le bourg ancien, les résidences récentes et les zones d’activité proches de la gare. C’est une commune jeune, où les logements collectifs dominent largement.',
    districts: ['Centre-bourg', 'Val d’Europe', 'Gare de Val d’Europe'],
    housing: ['recent', 'pavillons'],
    focus:
      'Les demandes concernent surtout les appartements en copropriété récente : changement de cylindre à l’arrivée dans un logement, remplacement de serrure après perte de clés, et mise en sécurité des portes de locaux vélos et de caves.',
    details:
      'Sur ces résidences, les portes de hall et de garage sont souvent équipées de serrures à organigramme gérées par le syndic : toute intervention sur une porte commune demande l’accord du gestionnaire. Pour les logements, un cylindre à clés protégées évite la multiplication des doubles non contrôlés.',
  },
  'ozoir-la-ferriere': {
    intro:
      'Ozoir-la-Ferrière associe un vieux village, le quartier d’Armainvilliers et des lotissements pavillonnaires posés en lisière de la forêt d’Armainvilliers. La ville est desservie par le RER E.',
    districts: ['Vieux Village', 'Armainvilliers', 'Belle-Croix', 'La Doutre', 'Gare'],
    housing: ['pavillons', 'recent'],
    focus:
      'Le remplacement de serrures de portes d’entrée de pavillons représente l’essentiel de notre activité locale, avec les renforts de portes après une tentative d’effraction et les portes de garage.',
    details:
      'Beaucoup de pavillons des années 1970-1990 ont gardé leur serrure d’origine, souvent une simple serrure à cylindre européen sans protection contre le crochetage. La remplacer par une serrure 5 points certifiée A2P est l’amélioration la plus rentable avant d’envisager un blindage complet.',
  },
  'pontault-combault': {
    intro:
      'Pontault-Combault, au nord de la Seine-et-Marne, est une ville résidentielle avec un très grand nombre de pavillons, quelques résidences autour du centre et de la gare RER E Émerainville–Pontault-Combault, et des zones commerciales le long de la RN4.',
    districts: [
      'Centre-ville',
      'Combault',
      'Pontault',
      'Gare d’Émerainville–Pontault-Combault',
      'RN4',
    ],
    housing: ['pavillons', 'recent'],
    focus:
      'Maisons à sécuriser, remplacements de serrures de portes d’entrée, cylindres à changer après une perte de clés.',
    details:
      'La ville compte de très nombreuses maisons individuelles, souvent construites dans les années 1970 à 1990, dont les portes d’entrée sont d’origine. Une serrure multipoints et un cylindre anti-crochetage améliorent nettement la sécurité. Pour les commerces le long de la RN4, nous intervenons aussi sur les portes de réserves.',
  },
  'vaires-sur-marne': {
    intro:
      'Vaires-sur-Marne est connue pour sa base nautique et son lac, aménagés pour les épreuves d’aviron et de canoë des Jeux de 2024. Autour du plan d’eau, la ville garde un centre ancien et des quartiers pavillonnaires le long de la Marne.',
    districts: [
      'Centre-ville',
      'Base nautique',
      'Lac de Vaires',
      'Bords de Marne',
      'Quartier de la Gare',
    ],
    housing: ['pavillons', 'recent'],
    focus:
      'Sur les pavillons des bords de Marne, nous intervenons surtout pour des portes d’entrée et des portes de jardin exposées. Le secteur de la base nautique compte aussi des locaux techniques et des équipements publics à sécuriser.',
    details:
      'Les maisons en bord de Marne ont souvent une entrée côté rue peu visible depuis la voie et une façade arrière donnant sur le jardin : c’est presque toujours cette façade arrière qui est la plus vulnérable. Nous vérifions les deux accès avant de proposer une solution.',
  },
  villeparisis: {
    intro:
      'Villeparisis, en limite de la Seine-Saint-Denis et de la Seine-et-Marne, est une ville très pavillonnaire, avec un centre commerçant, la gare RER B Villeparisis–Mitry-le-Neuf et quelques résidences récentes.',
    districts: ['Centre-ville', 'Gare de Villeparisis–Mitry-le-Neuf', 'Canal de l’Ourcq'],
    housing: ['pavillons', 'recent'],
    focus:
      'Portes d’entrée de maisons, portes de garage communicantes et portes de service : nous sécurisons l’ensemble des accès et remplaçons les serrures usées.',
    details:
      'À Villeparisis, la plupart des maisons ont un garage intégré ou attenant, communiquant avec l’intérieur. C’est souvent l’accès le plus faible de la maison. Nous sécurisons cette porte communicante, ainsi que les portes de service, avec des serrures et verrous adaptés.',
  },
  bougival: {
    intro:
      'Bougival occupe une boucle de la Seine entre les coteaux boisés et les quais, sur les traces des impressionnistes qui y ont peint la Machine de Marly. Les propriétés y sont rares et souvent anciennes.',
    districts: ['Bord de Seine', 'Les Quais', 'Les Hauts de Bougival', 'Centre-ville Jonchère'],
    housing: ['pavillons'],
    focus:
      'Les demandes portent sur les maisons et les propriétés des coteaux : portes d’entrée anciennes à renforcer, portes de dépendances et de garages, souvent en bois et exposées depuis la rue ou depuis un jardin en pente.',
    details:
      'Les maisons de caractère du centre et des hauts de Bougival ont fréquemment des portes en chêne massif équipées d’une serrure d’origine en applique. Plutôt que de remplacer la porte, nous renforçons le bâti existant et adaptons la serrure, en gardant l’aspect d’origine.',
  },
  'carrieres-sur-seine': {
    intro:
      'Carrières-sur-Seine conserve un village ancien autour de son église, des quais de Seine et des quartiers pavillonnaires construits sur les anciennes carrières. La ville est reliée à Paris par la ligne L et le RER A.',
    districts: ['Le Village', 'Les Alouettes', 'Les Bords de Seine', 'Les Hauts de Carrières'],
    housing: ['pavillons', 'recent'],
    focus:
      'Notre activité locale porte sur les pavillons : remplacement de serrure de porte d’entrée, réglage de portes qui forcent avec l’humidité de la Seine, et renforcement après effraction sur les portes de garage et de jardin.',
    details:
      'Sur les terrains d’anciennes carrières, certaines maisons ont travaillé et les portes se sont mises d’aplomb différemment : avant de changer une serrure, il faut vérifier l’alignement de la porte et de la gâche, sinon la meilleure serrure forcera elle aussi.',
  },
  chatou: {
    intro:
      'Chatou est bordée par la Seine et reliée à Paris par le RER A, avec l’île des Impressionnistes et la Maison Fournaise sur la commune. Le centre ancien, les bords de Seine et les quartiers résidentiels du nord alternent maisons de ville et immeubles.',
    districts: [
      'Centre-ville',
      'Île des Impressionnistes',
      'Les Landes',
      'La Pièce d’Eau',
      'Les Marolles',
    ],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Sur l’île et le long des quais, les maisons de ville et les anciennes guinguettes demandent des portes et des serrures adaptées à l’humidité. Ailleurs, ce sont les remplacements de serrures de portes d’entrée et les cylindres de copropriété.',
    details:
      'En bord de Seine, l’air humide gonfle les portes en bois et fait gripper les serrures : un graissage régulier et une serrure correctement axée évitent bien des blocages. Sur les bâtiments anciens de l’île, nous privilégions des solutions qui ne modifient pas les menuiseries.',
  },
  'conflans-sainte-honorine': {
    intro:
      'Conflans-Sainte-Honorine est la capitale de la batellerie française : le confluent de la Seine et de l’Oise, le musée de la batellerie et le village ancien dominent les quais. La ville s’étend ensuite sur un plateau résidentiel.',
    districts: [
      'Vieille Ville',
      'Centre-ville',
      'Les Roches',
      'Fin d’Oise',
      'Chennevières',
      'Romagne',
    ],
    housing: ['pavillons', 'haussmannien', 'recent'],
    focus:
      'Dans la vieille ville, les maisons de bateliers et les immeubles anciens demandent des serrures adaptées aux portes étroites et aux escaliers extérieurs. Sur le plateau, ce sont surtout des portes d’entrée de pavillons et des portes de garage.',
    details:
      'Les ruelles pentues de la Vieille Ville compliquent l’accès avec du matériel lourd, et beaucoup de maisons ont leur entrée à l’arrière, côté cour. Nous demandons toujours une description de l’accès avant de fixer le rendez-vous.',
  },
  'croissy-sur-seine': {
    intro:
      'Croissy-sur-Seine est connue pour La Grenouillère, immortalisée par Renoir, et pour ses bords de Seine aménagés en promenade. Le reste de la commune est résidentiel, avec de grandes propriétés et des maisons de ville.',
    districts: ['Centre-ville', 'Bords de Seine', 'La Grenouillère', 'Route de Versailles'],
    housing: ['pavillons'],
    focus:
      'Nos interventions concernent principalement les maisons : portes d’entrée anciennes, portes de service, portails et portes de dépendances. Les propriétés de bord de Seine ont souvent plusieurs accès à sécuriser.',
    details:
      'Sur les propriétés de bord de Seine, le jardin est souvent le point d’entrée le plus simple pour un intrus, plus que la porte sur rue. Nous proposons de traiter les accès dans l’ordre de vulnérabilité réelle plutôt que de tout blinder d’un coup.',
  },
  houilles: {
    intro:
      'Houilles est une ville dense et commerçante du nord des Yvelines, desservie par le RER A et la ligne L, avec un centre ancien, des faubourgs et des quartiers pavillonnaires. Elle est l’une des communes les plus peuplées du département.',
    districts: [
      'Centre-ville',
      'Le Vieux Pays',
      'Les Coteaux',
      'Bords de Seine',
      'Quartier de la Gare',
    ],
    housing: ['haussmannien', 'pavillons', 'recent'],
    focus:
      'Dans le centre, les immeubles anciens demandent surtout des cylindres anti-crochetage et des blindages de portes palières. Dans les quartiers de pavillons, ce sont les portes d’entrée et de garage qui nous sont confiées.',
    details:
      'Beaucoup d’immeubles du centre datent de l’entre-deux-guerres : les portes palières sont en bois plein, souvent avec des serrures en applique faciles à forcer. Le blindage sur place, avec un habillage discret, est alors plus simple qu’un remplacement de porte.',
  },
  'la-celle-saint-cloud': {
    intro:
      'La Celle-Saint-Cloud est une commune résidentielle de l’ouest francilien, entre la forêt de Fausses-Reposes et les coteaux, desservie par la ligne L. Elle mêle de grandes propriétés, des pavillons et quelques résidences collectives.',
    districts: [
      'Le Bourg',
      'Beauregard',
      'La Châtaigneraie',
      'Les Gressets',
      'Étang de Beauregard',
    ],
    housing: ['pavillons'],
    focus:
      'Les demandes portent presque exclusivement sur les maisons : blindage ou remplacement de porte d’entrée, serrures de portes de service et de portails, sécurisation de dépendances.',
    details:
      'Beaucoup de propriétés ont une entrée en rez-de-jardin ou un accès par une allée latérale peu visible depuis la rue. Ce sont souvent les portes les plus faibles de la maison, et celles que nous renforçons en priorité.',
  },
  'le-chesnay-rocquencourt': {
    intro:
      'Née de la fusion du Chesnay et de Rocquencourt, la commune réunit un centre très commerçant autour de Parly 2, des quartiers pavillonnaires et le bois de Rocquencourt. Elle est desservie par la ligne L.',
    districts: ['Le Chesnay', 'Parly 2', 'Glatigny', 'Rocquencourt', 'Saint-Antoine'],
    housing: ['pavillons', 'recent'],
    focus:
      'Autour de Parly 2, les demandes viennent des commerces et des cabinets : cylindres à changer au départ d’un salarié, organigrammes et portes de réserves. Dans les lotissements, ce sont les portes d’entrée de pavillons.',
    details:
      'Les pavillons du Chesnay construits dans les années 1970 ont souvent une porte d’entrée en bois avec un simple cylindre européen. C’est exactement le modèle le plus rapidement crocheté : le remplacer par un cylindre certifié change le niveau de protection sans toucher à la porte.',
  },
  'le-pecq': {
    intro:
      'Le Pecq s’étire entre la Seine et la forêt de Saint-Germain, avec un centre ancien, des coteaux résidentiels et le château de Monte-Cristo tout proche. Le RER A dessert la commune.',
    districts: ['Centre-ville', 'Bords de Seine', 'Les Coteaux', 'Forêt de Saint-Germain'],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Sur les coteaux, les maisons demandent surtout des portes d’entrée solides et des serrures de portes de jardin. En centre-ville, ce sont les portes palières des immeubles anciens qui nous sont confiées.',
    details:
      'Les maisons des coteaux sont souvent accessibles par un escalier extérieur ou une ruelle piétonne, loin du regard. Une porte d’entrée en retrait est plus exposée qu’elle ne le paraît : nous regardons systématiquement la visibilité de chaque accès depuis l’espace public.',
  },
  'le-vesinet': {
    intro:
      'Le Vésinet est une ville-parc : de grandes propriétés, des pelouses classées et des allées arborées, sans véritable centre dense. Le bâti est presque exclusivement pavillonnaire, sur de vastes parcelles.',
    districts: ['Le Vésinet-Centre', 'Les Ibis', 'Le Grand Veneur', 'La Plaine'],
    housing: ['pavillons'],
    focus:
      'Notre travail local porte sur les maisons de caractère : portes d’entrée en bois, portes de service, portails, et sécurisation des dépendances et des sous-sols. Le blindage doit rester discret sur des façades soignées.',
    details:
      'Les règlements d’urbanisme du Vésinet encadrent l’aspect des façades, et beaucoup de maisons sont inscrites dans un environnement paysager protégé : toute solution visible depuis la rue doit être validée. Nous privilégions des renforcements intérieurs et des habillages qui respectent l’existant.',
  },
  'maisons-laffitte': {
    intro:
      'Maisons-Laffitte est dominée par son château et son parc, l’un des plus vastes d’Île-de-France, autour duquel s’organise une ville de maisons et d’immeubles de caractère. Les courses et les écuries font partie du paysage local.',
    districts: ['Le Château', 'Le Parc', 'Centre-ville', 'Les Bords de Seine'],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Les demandes concernent les maisons du parc et du centre : portes d’entrée anciennes à renforcer, portes de boxes et d’écuries, portails et portes de service.',
    details:
      'Dans le parc, de nombreuses propriétés ont des dépendances, des boxes et des portes de service en plus de l’entrée principale : chacune est un point d’entrée potentiel. Nous en faisons le tour avant de proposer un plan de sécurisation.',
  },
  'marly-le-roi': {
    intro:
      'Marly-le-Roi garde le souvenir du château de Marly et de son parc, aujourd’hui disparu, dont l’axe persiste dans le paysage. La commune mêle un centre ancien, des coteaux boisés et des quartiers pavillonnaires.',
    districts: ['Centre-ville', 'Parc de Marly', 'Forêt de Marly', 'Les Coteaux de la Seine'],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Sur les maisons des coteaux et du village, nous remplaçons surtout des serrures de porte d’entrée et renforçons des portes anciennes. En centre-ville, les immeubles demandent des cylindres et des blindages de portes palières.',
    details:
      'Les maisons anciennes du village ont souvent des portes étroites, parfois cintrées, qui n’acceptent pas tous les modèles de serrure. Nous prenons les mesures sur place avant de commander quoi que ce soit.',
  },
  montesson: {
    intro:
      'Montesson a conservé une vaste plaine agricole, rare en petite couronne, entre le village ancien, les bords de Seine et des lotissements pavillonnaires. La commune reste très résidentielle.',
    districts: ['Centre-ville', 'La Plaine de Montesson', 'Bords de Seine'],
    housing: ['pavillons', 'recent'],
    focus:
      'Notre activité locale est presque entièrement pavillonnaire : portes d’entrée, portes de garage, portails et portes de jardin. Les maisons isolées en limite de plaine demandent une attention particulière.',
    details:
      'Les maisons en lisière de la plaine ont souvent un accès arrière par un chemin ou un champ, sans vis-à-vis : c’est un point d’entrée discret. Une porte de jardin correctement équipée y est aussi importante que la porte d’entrée elle-même.',
  },
  'montigny-le-bretonneux': {
    intro:
      'Montigny-le-Bretonneux est l’une des communes centrales de la ville nouvelle de Saint-Quentin-en-Yvelines, organisée autour du village ancien, de la Sourderie et du pôle de la gare. Le bâti y est majoritairement récent.',
    districts: ['Le Village', 'La Sourderie', 'Le Pas du Lac', 'Plan de l’Église', 'Les Prés'],
    housing: ['recent', 'pavillons'],
    focus:
      'Les résidences collectives récentes représentent l’essentiel des demandes : changement de cylindre à l’entrée dans un logement, serrures de portes de hall et de caves pour les bailleurs, mise en sécurité de locaux vélos.',
    details:
      'Dans ces résidences des années 1980-2000, les portes palières sont souvent équipées de serrures à cylindre standard identiques d’un logement à l’autre. Un cylindre à clés protégées, avec carte de propriété, évite qu’un ancien occupant puisse faire refaire une clé.',
  },
  rambouillet: {
    intro:
      'Rambouillet est une ville moyenne au cœur de la forêt, connue pour son château, sa Bergerie nationale et son territoire de chasse. Le centre ancien est dense, entouré de quartiers pavillonnaires et de hameaux.',
    districts: [
      'Centre historique',
      'Château',
      'Forêt de Rambouillet',
      'Bergerie nationale',
      'Quartier de la Gare',
    ],
    housing: ['haussmannien', 'pavillons', 'recent'],
    focus:
      'Dans le centre historique, les immeubles anciens demandent des cylindres anti-crochetage et des blindages de portes palières. Sur les hameaux et les pavillons de la périphérie, ce sont les portes d’entrée et de dépendances.',
    details:
      'Les maisons isolées en forêt ou en hameau restent parfois vides plusieurs semaines, et la distance au voisinage rend la dissuasion plus difficile. Dans ce cas, la solidité de la porte et la discrétion des accès secondaires comptent plus que le nombre de serrures.',
  },
  'saint-cyr-l-ecole': {
    intro:
      'Saint-Cyr-l’École s’étend entre la plaine de Versailles, le parc du château et les quartiers pavillonnaires, à la limite des Yvelines et des Hauts-de-Seine. La ville est desservie par le RER C et la ligne N.',
    districts: ['Centre-ville', 'Quartier de la Gare', 'Le Plateau', 'Plaine de Versailles'],
    housing: ['pavillons', 'recent'],
    focus:
      'Les demandes concernent les pavillons et les petites copropriétés : remplacement de serrures de portes d’entrée, réglages de portes de garage, cylindres de portes palières.',
    details:
      'Beaucoup de maisons du plateau ont une porte d’entrée en bois verni avec un cylindre européen d’origine, souvent le même depuis la construction. Un cylindre certifié A2P et une serrure 5 points suffisent généralement à passer d’un niveau très faible à un niveau correct.',
  },
  'saint-germain-en-laye': {
    intro:
      'Saint-Germain-en-Laye est adossée au château et à la forêt, avec une ville ancienne en pente vers la Seine, un centre commerçant dense et de vastes quartiers résidentiels. Les propriétés y sont anciennes et souvent de standing.',
    districts: ['Centre-ville', 'Le Château', 'Bel-Air', 'Forêt de Saint-Germain', 'La Terrasse'],
    housing: ['haussmannien', 'pavillons', 'recent'],
    focus:
      'Dans le centre ancien, les portes palières en bois et les serrures en applique sont fréquentes. Dans les quartiers résidentiels, ce sont les portes d’entrée de maisons et les portes de dépendances qui nous sont confiées.',
    details:
      'Les rues du centre sont étroites et souvent en pente, avec des cours intérieures où l’accès en véhicule est impossible : prévoyez de nous le signaler. Pour les meubles anciens et les portes classées, nous étudions une solution réversible avant d’intervenir.',
  },
  sartrouville: {
    intro:
      'Sartrouville est l’une des plus grandes villes des Yvelines, avec un centre commerçant, des quais de Seine, un grand quartier du Vieux Pays et de vastes ensembles collectifs. Le RER A et la ligne L la relient à Paris.',
    districts: [
      'Le Vieux Pays',
      'Les Indes',
      'Les Quatre Chemins',
      'La Plaine',
      'Le Val',
      'La Croix Blanche',
    ],
    housing: ['haussmannien', 'pavillons', 'recent'],
    focus:
      'Les demandes couvrent tout le spectre local : portes palières d’immeubles collectifs, portes d’entrée de pavillons, et portes de hall ou de caves pour les bailleurs des grands ensembles.',
    details:
      'Sur les ensembles collectifs, les portes de hall et de caves sont souvent dégradées par un usage intensif : une serrure d’appartement y est inadaptée. Nous proposons des modèles conçus pour des centaines de cycles par jour, avec des pièces d’usure remplaçables.',
  },
  vernouillet: {
    intro:
      'Vernouillet est une commune résidentielle des bords de Seine, entre Verneuil et Triel, composée d’un bourg ancien sur les hauteurs et de quartiers descendus vers le fleuve.',
    districts: ['Le Bourg', 'Les Hauts', 'Bords de Seine'],
    housing: ['pavillons'],
    focus:
      'Notre activité y est pavillonnaire : portes d’entrée, portes de garage et de jardin, avec quelques renforts après effraction.',
    details:
      'Entre le bourg sur les hauteurs et les quartiers bas, les maisons ne sont pas exposées de la même façon : celles qui longent la Seine et les chemins de halage ont souvent une façade arrière accessible. Nous en tenons compte dans le diagnostic.',
  },
  versailles: {
    intro:
      'Versailles est organisée autour du château et du parc, avec un centre historique classé, des quartiers très différents — Notre-Dame, Saint-Louis, les Chantiers, Montreuil — et de vastes quartiers pavillonnaires. Le bâti ancien y côtoie des résidences récentes.',
    districts: ['Notre-Dame', 'Saint-Louis', 'Les Chantiers', 'Montreuil', 'Clagny', 'Jussieu'],
    housing: ['haussmannien', 'pavillons', 'recent'],
    focus:
      'Les demandes versaillaises portent sur les portes palières des immeubles anciens du centre, sur les portes d’entrée des pavillons du quartier de Clagny ou de Montreuil, et sur les parties communes des copropriétés.',
    details:
      'Dans le secteur sauvegardé, les menuiseries et les ferrures anciennes sont protégées : un remplacement de porte y est rarement autorisé. Le blindage intérieur et le remplacement du seul cylindre permettent d’améliorer la sécurité sans toucher à l’aspect extérieur.',
  },
  villepreux: {
    intro:
      'Villepreux est un village devenu commune résidentielle, avec un bourg ancien, des hameaux et des lotissements pavillonnaires sur le plateau, entre la plaine de Versailles et la forêt.',
    districts: ['Le Village', 'Val Joyeux', 'Haie-Bergerie'],
    housing: ['pavillons'],
    focus:
      'Les demandes sont essentiellement des remplacements de serrures de portes d’entrée de maisons, des réglages de portes de garage et des sécurisations de portails.',
    details:
      'Dans les lotissements des années 1980, la porte d’entrée et la porte de garage sont souvent les deux seuls accès et toutes deux d’origine. Faire évoluer la serrure de l’entrée sans toucher au garage laisse une porte faible : nous traitons les deux ensemble.',
  },
  viroflay: {
    intro:
      'Viroflay se partage entre la rive gauche autour de la gare, la rive droite plus résidentielle et le plateau boisé, à la limite de Versailles et de Vélizy. Le bâti est ancien et pavillonnaire.',
    districts: ['Rive Gauche', 'Rive Droite', 'Le Haras', 'La Ville au Bois', 'Les Arcades'],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Notre travail local concerne les maisons de la rive droite et du plateau : portes d’entrée, portes de service et portails. Côté rive gauche, les immeubles anciens demandent des cylindres et des blindages.',
    details:
      'Le passage à niveau et la topographie de Viroflay rendent certains accès compliqués en voiture. Pour les maisons du plateau, nous demandons l’adresse exacte et le côté de la rue avant de fixer l’intervention.',
  },
  'voisins-le-bretonneux': {
    intro:
      'Voisins-le-Bretonneux fait partie de la ville nouvelle de Saint-Quentin-en-Yvelines et conserve un village ancien autour de son église, entouré de quartiers pavillonnaires et de petits collectifs.',
    districts: ['Centre Village', 'Chamfleury', 'Port-Royal', 'La Gravière'],
    housing: ['pavillons', 'recent'],
    focus:
      'Les interventions portent sur les maisons et les petites copropriétés : portes d’entrée, portes de garage, cylindres de portes palières et serrures de locaux communs.',
    details:
      'Le village ancien et les quartiers de la ville nouvelle n’ont pas le même bâti : au centre, les portes sont anciennes et parfois peu profondes ; dans les lotissements, tout est en place d’origine. La solution technique n’est pas la même dans les deux cas.',
  },
  'velizy-villacoublay': {
    intro:
      'Vélizy-Villacoublay associe une importante zone d’activité et de commerces, des quartiers résidentiels en collectif et le village de Villacoublay avec ses maisons et son aérodrome. La ville est desservie par le tramway T6.',
    districts: ['Vélizy-Bas', 'Le Mail', 'Mozart', 'Fronval', 'Louvois', 'Villacoublay'],
    housing: ['recent', 'pavillons', 'locaux-pro'],
    focus:
      'Les entreprises et les commerces de la zone d’activité nous confient surtout des cylindres à changer, des organigrammes de clés et des portes de locaux techniques. Côté logements, ce sont les résidences collectives et les pavillons de Villacoublay.',
    details:
      'En zone d’activité, le départ d’un salarié qui garde ses clés est le risque le plus courant : un organigramme avec cylindres à clés protégées permet de retirer un accès sans changer toutes les serrures. Nous pouvons intervenir en dehors des heures d’ouverture.',
  },
  'bures-sur-yvette': {
    intro:
      'Bures-sur-Yvette occupe la vallée de l’Yvette, entre la vallée de Chevreuse et le campus d’Orsay. Le village ancien, les hameaux sur les coteaux et les pavillons en lisière de bois composent une commune très résidentielle.',
    districts: ['Le Centre', 'La Guyonnerie', 'L’Hacquinière', 'Montjoy'],
    housing: ['pavillons'],
    focus:
      'Notre activité locale est pavillonnaire : portes d’entrée en bois ou en PVC, portes de service et de garage, souvent exposées côté jardin.',
    details:
      'Sur les coteaux, beaucoup de maisons ont une entrée au niveau de la rue et un rez-de-jardin en contrebas, accessible depuis le bois. C’est presque toujours cette partie basse qui est la plus vulnérable, et celle que nous vérifions en premier.',
  },
  'corbeil-essonnes': {
    intro:
      'Corbeil-Essonnes occupe les deux rives de l’Essonne et de la Seine, avec un centre ancien, les quartiers des Tarterêts et de Montconseil et des zones pavillonnaires. C’est l’une des plus grandes villes du département.',
    districts: ['Centre-ville', 'Les Tarterêts', 'La Nacelle', 'Montconseil', 'Rive-Droite'],
    housing: ['faubourien', 'grands-ensembles', 'pavillons'],
    focus:
      'Nous intervenons sur les portes palières des immeubles de faubourg du centre, sur les portes de hall et de caves des résidences des Tarterêts et de Montconseil, et sur les portes d’entrée de pavillons.',
    details:
      'Entre les deux rives et les différents quartiers, les temps d’accès varient beaucoup. Précisez la rive et le quartier dès l’appel : cela évite un déplacement inutile, notamment pour les rues en impasse du centre ancien.',
  },
  'gif-sur-yvette': {
    intro:
      'Gif-sur-Yvette s’étire le long de l’Yvette, de la vallée jusqu’au plateau du Moulon, avec le campus et les quartiers de Chevry. Le bâti mêle village ancien, pavillons et résidences récentes.',
    districts: ['Chevry', 'Le Moulon', 'Courcelles', 'L’Abbaye', 'Coudraies'],
    housing: ['pavillons', 'recent'],
    focus:
      'Sur les pavillons de Chevry et de la vallée, ce sont les portes d’entrée et de garage. Sur le plateau du Moulon, les résidences récentes et les locaux du campus demandent plutôt des cylindres et des organigrammes.',
    details:
      'Les maisons de la vallée ont souvent été construites en plusieurs étapes, avec des extensions dont la porte est moins protégée que l’entrée d’origine. Nous demandons toujours si la maison a été agrandie avant de proposer une solution.',
  },
  igny: {
    intro:
      'Igny est une petite commune résidentielle de la vallée de la Bièvre, entre coteaux boisés et lotissements pavillonnaires, desservie par le RER C.',
    districts: ['Centre-ville', 'Vallée de la Bièvre', 'Les Coteaux'],
    housing: ['pavillons'],
    focus:
      'Les demandes concernent les maisons : portes d’entrée, portes de jardin, portails et portes de garage, avec quelques renforts après effraction.',
    details:
      'La Bièvre traverse la commune et certaines parcelles sont en zone humide : les portes en bois y travaillent plus qu’ailleurs et les serrures se dérèglent. Un réglage et un graissage suffisent souvent à éviter un remplacement.',
  },
  massy: {
    intro:
      'Massy est un pôle économique et ferroviaire du sud francilien, avec un centre récent autour d’Atlantis, le Vieux-Village, Vilmorin et des quartiers résidentiels. Le RER B, le RER C et le TGV s’y croisent.',
    districts: ['Centre-ville', 'Atlantis', 'Vilmorin', 'Les Graviers', 'Vieux-Villaine'],
    housing: ['recent', 'pavillons', 'locaux-pro'],
    focus:
      'Nous intervenons sur les résidences récentes du centre et des Graviers, sur les pavillons de Vilmorin et du Vieux-Village, et sur les locaux professionnels du pôle d’affaires.',
    details:
      'Autour d’Atlantis, beaucoup de bureaux fonctionnent par badge mais gardent des portes de réserves et de locaux techniques sur clé. C’est là que les accès se perdent : un organigramme écrit évite de changer toutes les serrures au départ d’un salarié.',
  },
  orsay: {
    intro:
      'Orsay s’organise autour de son centre, du campus universitaire et des quartiers résidentiels en pente vers la vallée de l’Yvette. La population est marquée par la présence étudiante et scientifique.',
    districts: ['Centre-ville', 'Le Guichet', 'Mondétour', 'Le Viaduc', 'Campus d’Orsay'],
    housing: ['pavillons', 'recent'],
    focus:
      'Sur les pavillons de Mondétour et du Guichet, nous remplaçons surtout des serrures d’entrée. Près du campus, ce sont les portes d’appartements en résidence et les locaux associatifs ou techniques.',
    details:
      'Dans un campus et des résidences étudiantes, le turn-over est élevé et les clés circulent beaucoup : un cylindre à clés protégées avec carte de propriété permet de reprendre le contrôle des accès sans changer la serrure à chaque départ.',
  },
  palaiseau: {
    intro:
      'Palaiseau est la sous-préfecture de l’Essonne et accueille l’École polytechnique sur le plateau. La commune réunit un centre ancien dans la vallée de l’Yvette, des quartiers résidentiels et des zones d’activité.',
    districts: ['Centre-ville', 'Lozère', 'Quartier de la Gare', 'École polytechnique'],
    housing: ['pavillons', 'recent', 'locaux-pro'],
    focus:
      'Les demandes sont mixtes : portes d’entrée de pavillons dans la vallée, cylindres et portes de hall dans les résidences, et sécurisation de locaux techniques ou de bureaux sur le plateau.',
    details:
      'Entre la vallée et le plateau, les temps d’accès varient beaucoup : un rendez-vous à Lozère ou sur le plateau ne se prépare pas comme une intervention en centre-ville. Précisez le quartier dès l’appel, cela nous fait gagner un déplacement.',
  },
  'verrieres-le-buisson': {
    intro:
      'Verrières-le-Buisson est une commune verte, adossée à la forêt de Verrières et à la vallée de la Bièvre, composée presque uniquement de maisons et de propriétés arborées.',
    districts: ['Centre-ville', 'Forêt de Verrières', 'Vallée de la Bièvre'],
    housing: ['pavillons'],
    focus:
      'Notre travail y est exclusivement pavillonnaire : portes d’entrée de maisons de caractère, portes de service, portails et portes de dépendances.',
    details:
      'Les parcelles sont vastes et souvent closes de haies plutôt que de murs : l’intrusibilité se fait par le jardin. Une porte d’entrée très solide ne sert à rien si la porte de service ou la porte de garage communique librement avec la maison.',
  },
  'villebon-sur-yvette': {
    intro:
      'Villebon-sur-Yvette s’étend de la vallée de l’Yvette au plateau de Villebon, avec un centre ancien, des lotissements et une importante zone d’activité, desservie par le RER B et C.',
    districts: ['Centre-ville', 'La Roche', 'Les Casseaux'],
    housing: ['pavillons', 'recent'],
    focus:
      'Les demandes portent sur les pavillons des lotissements et sur les locaux d’activité de la zone : portes d’entrée, portes de garage, cylindres et organigrammes pour les entreprises.',
    details:
      'Sur le plateau, beaucoup de maisons sont construites en limite de lotissement, avec un accès piéton à l’arrière. Ces allées de service, souvent sans portillon fermé, sont un point d’entrée fréquent.',
  },
  'epinay-sur-orge': {
    intro:
      'Épinay-sur-Orge est une commune résidentielle de l’Essonne, entre la vallée de l’Orge et le plateau, avec un centre ancien, des lotissements et des quartiers proches de la gare.',
    districts: ['Centre-ville', 'Les Gares', 'Le Breuil', 'Le Mauregard', 'La Terrasse'],
    housing: ['pavillons', 'recent'],
    focus:
      'Les interventions concernent principalement les maisons : portes d’entrée, portes de garage et portails, ainsi que les cylindres des petits collectifs.',
    details:
      'Les maisons du plateau sont souvent en limite de champ ou de bois, avec un accès arrière peu visible : la porte de jardin y est aussi importante que l’entrée. Nous proposons de la traiter dans le même devis plutôt que dans un second temps.',
  },
  'evry-courcouronnes': {
    intro:
      'Évry-Courcouronnes est la préfecture de l’Essonne et le centre de la ville nouvelle d’Évry, autour de l’Agora, des Pyramides et du village ancien d’Évry. Le bâti est récent et collectif, avec des quartiers pavillonnaires en périphérie.',
    districts: ['Évry-Village', 'Les Pyramides', 'Agora', 'Courcouronnes', 'Bois-Sauvage'],
    housing: ['recent', 'grands-ensembles', 'pavillons'],
    focus:
      'Nous intervenons surtout sur les résidences collectives : cylindres de portes palières, portes de hall et de caves, et mise en sécurité de locaux techniques ou associatifs.',
    details:
      'Sur les grands ensembles évryens, les portes de caves et de sous-sols sont souvent le point faible du bâtiment : une fois dans le sous-sol, on accède à tous les étages par le garage. Les sécuriser protège l’ensemble de la résidence.',
  },
  antony: {
    intro:
      'Antony est la sous-préfecture des Hauts-de-Seine, avec un centre commerçant, le quartier de la Croix de Berny, des zones pavillonnaires et de grands ensembles. Le RER B et le RER C desservent la ville.',
    districts: ['Centre-ville', 'Croix de Berny', 'Les Baconnets', 'Les Rabats'],
    housing: ['pavillons', 'haussmannien', 'recent'],
    focus:
      'Les demandes couvrent les portes palières des immeubles du centre, les portes d’entrée des pavillons et les parties communes des résidences de la Croix de Berny et des Baconnets.',
    details:
      'Sur les ensembles collectifs, les portes de caves et de parking sont souvent oubliées alors qu’elles donnent accès à tous les sous-sols. Les sécuriser coûte souvent moins cher que de traiter chaque porte palière individuellement.',
  },
  'asnieres-sur-seine': {
    intro:
      'Asnières-sur-Seine mêle des quartiers très différents : le centre et la mairie, les Grésillons et leur bâti industriel, Bécon-les-Bruyères et ses immeubles bourgeois, les Champs-Magenta. Les immeubles de faubourg y sont nombreux.',
    districts: ['Centre-ville', 'Les Grésillons', 'Bécon-les-Bruyères', 'Champs-Magenta'],
    housing: ['haussmannien', 'faubourien', 'recent'],
    focus:
      'Dans les immeubles de faubourg des Grésillons et de Champs-Magenta, nous traitons surtout des portes palières légères à renforcer. À Bécon et dans le centre, ce sont des portes anciennes en bois massif qui demandent un blindage discret.',
    details:
      'Beaucoup d’immeubles asniérois n’ont pas de gardien et les portes de hall restent ouvertes en journée : la porte palière est alors la seule barrière réelle. Un cylindre certifié et un renfort de bâti y ont plus d’effet qu’une serrure supplémentaire en haut de porte.',
  },
  'bois-colombes': {
    intro:
      'Bois-Colombes est une commune dense et résidentielle, entre la Seine, l’île Marante et le centre commerçant, desservie par la ligne J. Le bâti est majoritairement ancien, avec des immeubles de ville et des pavillons.',
    districts: ['Centre-ville', 'Île Marante', 'Quartier de la Gare'],
    housing: ['haussmannien', 'pavillons'],
    focus:
      'Les demandes portent sur les portes palières des immeubles anciens du centre, les portes d’entrée de pavillons et les accès aux jardins familiaux et aux berges de Seine.',
    details:
      'Les immeubles de ville du centre ont souvent une porte d’entrée sur rue avec digicode vétuste et une porte palière d’origine : renforcer la porte palière est souvent la seule amélioration réellement efficace à l’échelle d’un logement.',
  },
  'boulogne-billancourt': {
    intro:
      'Boulogne-Billancourt est la plus grande commune des Hauts-de-Seine après Paris intra-muros, marquée par les anciennes usines Renault devenues le Trapèze, un centre dense et des quartiers résidentiels de standing.',
    districts: [
      'Centre-ville',
      'Les Princes-Marmottan',
      'Le Trapèze',
      'Parchamp',
      'Bords de Seine',
    ],
    housing: ['haussmannien', 'recent', 'pavillons'],
    focus:
      'Nous intervenons sur les portes palières des immeubles anciens du centre et de Parchamp, sur les résidences récentes du Trapèze et sur les pavillons des Princes-Marmottan.',
    details:
      'Sur les résidences neuves du Trapèze, les portes sont souvent déjà blindées mais les cylindres fournis en série sont identiques d’un immeuble à l’autre. Le remplacement du cylindre, avec clés sur carte, est l’intervention la plus fréquente.',
  },
  'bourg-la-reine': {
    intro:
      'Bourg-la-Reine est une commune résidentielle au bâti ancien, organisée autour de son centre, du quartier des Blagis et des avenues menant au parc de Sceaux.',
    districts: [
      'Centre-ville',
      'Le Clos du Luxembourg',
      'Le Petit Chambord',
      'Les Blagis',
      'Mirebeau',
    ],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Les demandes concernent les pavillons et les immeubles anciens : portes d’entrée en bois, serrures en applique, portes de garage et de jardins familiaux.',
    details:
      'Sur le secteur des Blagis, l’habitat est plus collectif et les portes palières se ressemblent d’un immeuble à l’autre. Dans les rues anciennes du centre, les portes sont au contraire sur mesure et demandent un relevé avant toute commande.',
  },
  chaville: {
    intro:
      'Chaville se situe à la limite des Yvelines et des Hauts-de-Seine, entre la forêt de Meudon, les coteaux et la vallée du ru d’Arthelon. Le bâti y est ancien et pavillonnaire.',
    districts: ['Centre-ville', 'Quartier de la Gare', 'Forêt de Meudon', 'Les Coteaux'],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Notre activité locale porte sur les maisons : portes d’entrée, portes de service, portails et portes de garage. Quelques immeubles du centre demandent des cylindres et des blindages.',
    details:
      'Les maisons des coteaux ont souvent leur entrée côté rue et leur jardin en contrebas, accessible depuis la forêt. Sur ces parcelles en pente, l’accès arrière est fréquemment plus simple que la façade : nous le vérifions systématiquement.',
  },
  'chatenay-malabry': {
    intro:
      'Châtenay-Malabry est connue pour la Vallée-aux-Loups et la maison de Chateaubriand, l’arboretum et le campus de CentraleSupélec. La commune mêle pavillons, cités-jardins et résidences récentes.',
    districts: ['Centre-ville', 'La Vallée-aux-Loups', 'Le Plateau', 'Campus'],
    housing: ['pavillons', 'recent', 'grands-ensembles'],
    focus:
      'Les demandes vont des portes d’entrée de pavillons de la Vallée-aux-Loups aux cylindres des résidences étudiantes et des ensembles collectifs du plateau.',
    details:
      'La cité-jardin et les résidences du plateau ont des portes palières très standardisées : un même modèle de cylindre revient partout. C’est précisément le cas où un cylindre à clés protégées change vraiment la donne.',
  },
  chatillon: {
    intro:
      'Châtillon occupe un plateau au sud-ouest de Paris, entre Bagneux, Montrouge et Clamart, avec un centre ancien, des immeubles collectifs et des quartiers pavillonnaires en limite de Clamart.',
    districts: ['Centre-ville', 'Marcel-Doret', 'Guynemer', 'Ponceau', 'Roissys'],
    housing: ['haussmannien', 'pavillons', 'recent'],
    focus:
      'Les interventions concernent les portes palières des immeubles collectifs, les portes d’entrée de pavillons et les portes de caves et de parking des copropriétés.',
    details:
      'Sur le plateau, les résidences des années 1960-1980 ont souvent des portes de hall et de caves très sollicitées. Nous proposons des serrures à pièces d’usure remplaçables, moins coûteuses à entretenir qu’un remplacement complet tous les deux ans.',
  },
  clamart: {
    intro:
      'Clamart s’étend du centre ancien au Petit-Clamart et au plateau, avec des quartiers très contrastés : immeubles de ville, cités-jardins, pavillons et résidences récentes.',
    districts: ['Centre-ville', 'Petit-Clamart', 'Jardin Parisien', 'La Gare', 'Percy'],
    housing: ['haussmannien', 'pavillons', 'recent'],
    focus:
      'Les demandes portent sur les portes palières du centre, les portes d’entrée des pavillons du Petit-Clamart et les parties communes des résidences du plateau.',
    details:
      'Le Jardin Parisien et les cités-jardins ont un bâti des années 1920-1930 aux portes étroites, souvent avec une serrure en applique d’origine. Le blindage de la porte existante y est plus adapté qu’un remplacement, qui ferait perdre le caractère du quartier.',
  },
  clichy: {
    intro:
      'Clichy est une commune dense en limite de Paris, entre les berges de Seine, le centre commerçant et les quartiers de faubourg. Le bâti est majoritairement ancien, avec de nombreux immeubles collectifs.',
    districts: ['Centre-ville', 'Berges de Seine', 'Le Bac', 'Moreuil-Gambetta'],
    housing: ['haussmannien', 'faubourien', 'recent'],
    focus:
      'Nous intervenons surtout sur des portes palières d’immeubles anciens sans gardien : cylindres à remplacer, blindages, et serrures de portes de caves régulièrement forcées.',
    details:
      'Dans les immeubles de faubourg clichois, la porte palière est souvent la seule protection réelle, la porte de hall restant ouverte. Un cylindre certifié A2P et un renfort de la porte existante sont les deux interventions les plus utiles.',
  },
  colombes: {
    intro:
      'Colombes associe un centre ancien, le quartier du Petit-Colombes, les bords de Seine et de vastes ensembles collectifs. C’est l’une des communes les plus peuplées des Hauts-de-Seine.',
    districts: ['Centre-ville', 'Petit-Colombes', 'Les Grèves', 'Le Plateau', 'Champarons'],
    housing: ['haussmannien', 'faubourien', 'pavillons', 'grands-ensembles'],
    focus:
      'Les demandes couvrent tout le spectre : portes palières d’immeubles anciens, portes d’entrée de pavillons, et portes de hall, de caves et de locaux techniques pour les bailleurs sociaux et privés.',
    details:
      'Sur les grands ensembles, le changement de cylindre entre deux locataires est l’intervention la plus fréquente. Nous travaillons avec un compte-rendu photo et une traçabilité des clés, utile aux gestionnaires.',
  },
  courbevoie: {
    intro:
      'Courbevoie est dominée par le quartier d’affaires de La Défense, mais comprend aussi Bécon-les-Bruyères, le centre ancien et les Fauvelles. Le bâti va de l’immeuble haussmannien à la tour de bureaux.',
    districts: [
      'La Défense',
      'Bécon-les-Bruyères',
      'Centre-ville',
      'Les Fauvelles',
      'La République',
    ],
    housing: ['recent', 'haussmannien', 'locaux-pro'],
    focus:
      'À La Défense, nous intervenons sur des locaux professionnels : organigrammes de clés, cylindres au départ d’un salarié, portes de locaux techniques. À Bécon et dans le centre, ce sont les portes palières et les portes d’entrée de pavillons.',
    details:
      'Sur les bureaux, la gestion des accès se fait souvent par badge, mais les portes de secours, de réserves et de locaux techniques restent sur clé : c’est là que les pertes de contrôle arrivent. Un organigramme écrit évite ces angles morts.',
  },
  'fontenay-aux-roses': {
    intro:
      'Fontenay-aux-Roses se situe entre la vallée de la Bièvre, le plateau et les limites de Sceaux et de Châtillon. La commune mêle pavillons, cités-jardins et résidences collectives.',
    districts: ['Centre-ville', 'Les Ormeaux', 'Les Pervenches', 'Val-Content', 'Les Blagis'],
    housing: ['pavillons', 'haussmannien', 'recent'],
    focus:
      'Les demandes portent sur les portes d’entrée de pavillons, les portes palières des résidences du plateau et les serrures de portes de caves.',
    details:
      'Les maisons de la vallée et les cités-jardins ont souvent des portes anciennes en bois avec des serrures en applique. Sur le plateau, le bâti plus récent utilise des cylindres européens standard, qu’il est simple et peu coûteux de remplacer par un modèle certifié.',
  },
  garches: {
    intro:
      'Garches est une commune résidentielle de l’ouest parisien, entre la forêt de Saint-Cloud, les coteaux et les limites de Saint-Cloud et de Vaucresson. Le bâti est presque exclusivement pavillonnaire et de standing.',
    districts: ['Centre-ville', 'Buzenval', 'La Verboise', 'Petit-Garches', 'Côte Saint-Louis'],
    housing: ['pavillons'],
    focus:
      'Notre travail local est pavillonnaire : portes d’entrée de propriétés, portes de service, portails et portes de dépendances ou de garages.',
    details:
      'Les propriétés de Garches ont souvent plusieurs bâtiments sur la parcelle : maison, dépendance, garage, parfois un ancien pavillon de gardien. Chaque porte est un accès et nous proposons de hiérarchiser les priorités plutôt que de tout traiter en même temps.',
  },
  gennevilliers: {
    intro:
      'Gennevilliers est bordée par la Seine et marquée par son passé industriel, avec le village ancien, les quartiers des Grésillons, du Luth et des Agnettes, et un important port fluvial.',
    districts: ['Centre-ville', 'Les Grésillons', 'Le Luth', 'Les Agnettes'],
    housing: ['grands-ensembles', 'pavillons', 'recent'],
    focus:
      'Les demandes portent sur les portes palières des résidences des Agnettes, du Luth et des Grésillons, sur les portes de hall et de caves, et sur les locaux d’activité proches du port.',
    details:
      'Entre les quartiers résidentiels et la zone portuaire, les besoins n’ont rien à voir : côté logements, ce sont les portes de hall et de caves qui posent problème ; côté entreprises, ce sont les portes de quais, d’ateliers et de réserves, souvent métalliques et hors standard.',
  },
  'issy-les-moulineaux': {
    intro:
      'Issy-les-Moulineaux est devenue un pôle tertiaire majeur tout en gardant ses quartiers résidentiels : le centre ancien, les Épinettes, les Varennes, le Val de Seine et les Hauts d’Issy.',
    districts: [
      'Centre-ville',
      'Les Épinettes',
      'Le Val de Seine',
      'Les Hauts d’Issy',
      'Les Varennes',
    ],
    housing: ['recent', 'haussmannien', 'locaux-pro'],
    focus:
      'Nous intervenons sur les résidences récentes du Val de Seine et des Épinettes, sur les immeubles anciens du centre et sur les locaux professionnels du quartier tertiaire.',
    details:
      'Dans les résidences récentes, les portes palières blindées d’origine sont correctes mais les cylindres restent souvent ceux du promoteur, identiques dans tout l’immeuble. Le remplacement seul, sans toucher à la porte, est rapide et efficace.',
  },
  'la-garenne-colombes': {
    intro:
      'La Garenne-Colombes est une petite commune très dense des Hauts-de-Seine, en limite de Courbevoie et de Colombes, avec un centre commerçant et des quartiers résidentiels calmes.',
    districts: ['Centre-ville', 'Champs-Philippe', 'Les Vallées', 'Château-Ridel', 'Moulin-Bailly'],
    housing: ['haussmannien', 'pavillons'],
    focus:
      'Les interventions concernent les portes palières des immeubles anciens et de petits collectifs, ainsi que les portes d’entrée des maisons des quartiers résidentiels.',
    details:
      'Sur une commune aussi dense, les immeubles de trois ou quatre étages sans gardien sont la norme : la porte palière est la seule barrière. C’est là que nous concentrons les conseils, plutôt que sur des dispositifs électroniques coûteux.',
  },
  'le-plessis-robinson': {
    intro:
      'Le Plessis-Robinson a beaucoup changé en vingt ans, avec un centre reconstruit, des résidences neuves et un bâti ancien qui subsiste autour de la mairie et vers le plateau.',
    districts: ['Centre-ville', 'Jean-Jaurès', 'Anatole-France', 'Albert-Thomas'],
    housing: ['recent', 'pavillons', 'grands-ensembles'],
    focus:
      'Nous intervenons surtout sur les résidences récentes du nouveau centre et sur les ensembles collectifs du plateau : cylindres de portes palières, portes de hall et de caves.',
    details:
      'Dans les programmes neufs, la porte est souvent de bonne qualité mais le cylindre est un modèle standard que tout serrurier peut ouvrir en quelques minutes. Le changer dès l’emménagement coûte peu et évite de dépendre des clés de l’ancien occupant.',
  },
  'levallois-perret': {
    intro:
      'Levallois-Perret est la commune la plus dense d’Europe après Paris intra-muros : immeubles haussmanniens, faubourgs, front de Seine et île de la Jatte s’y succèdent sur un territoire très compact.',
    districts: ['Centre-ville', 'Île de la Jatte', 'Front de Seine', 'Villiers', 'Eiffel'],
    housing: ['haussmannien', 'recent', 'faubourien'],
    focus:
      'Les demandes concernent les portes palières des immeubles anciens du centre et de Villiers, les résidences du front de Seine et les maisons de l’île de la Jatte.',
    details:
      'La densité levalloisienne impose des contraintes de stationnement réelles : les interventions en urgence se font souvent avec le matériel porté à pied depuis l’adresse indiquée. Précisez l’étage et la présence ou non d’un ascenseur dès l’appel.',
  },
  malakoff: {
    intro:
      'Malakoff est une commune dense du sud des Hauts-de-Seine, entre Montrouge, Vanves et Châtillon, avec un habitat majoritairement collectif et des quartiers de faubourg.',
    districts: ['Centre-ville', 'Le Plateau'],
    housing: ['haussmannien', 'faubourien', 'recent'],
    focus:
      'Les interventions portent sur des portes palières d’immeubles sans gardien : cylindres à remplacer, blindages de portes anciennes et serrures de portes de caves.',
    details:
      'Sur le plateau comme dans le centre, les immeubles sont majoritairement des années 1930 à 1970 sans gardien et sans contrôle d’accès. La porte palière y est la protection principale et celle où investir en premier.',
  },
  meudon: {
    intro:
      'Meudon s’étage du Bas-Meudon au bord de la Seine jusqu’à Meudon-la-Forêt sur le plateau, en passant par Bellevue et le Val Fleury. Le bâti varie fortement d’un quartier à l’autre.',
    districts: ['Bas-Meudon', 'Val-Fleury', 'Bellevue', 'Meudon-la-Forêt'],
    housing: ['pavillons', 'haussmannien', 'recent'],
    focus:
      'Nous intervenons sur les maisons des coteaux et du Bas-Meudon comme sur les résidences collectives de Meudon-la-Forêt et de Bellevue : portes d’entrée, portes palières, portes de caves.',
    details:
      'Les maisons de Bellevue et des coteaux ont souvent une entrée sur rue et un accès jardin en contrebas, parfois depuis un chemin piéton. Sur le plateau, les résidences collectives posent plutôt la question des portes de hall et des caves communes.',
  },
  montrouge: {
    intro:
      'Montrouge est une commune dense et commerçante en limite sud de Paris, avec un bâti ancien autour de la mairie, des lotissements du début du 20e siècle et des résidences plus récentes.',
    districts: ['Centre-ville', 'Le Fort', 'Haut-Mesnil', 'Boileau', 'Jean-Jaurès'],
    housing: ['haussmannien', 'faubourien', 'recent'],
    focus:
      'Les demandes portent sur les portes palières des immeubles anciens, les portes d’entrée des petites maisons et les serrures de locaux professionnels au sud de la commune.',
    details:
      'Montrouge conserve beaucoup de maisons de ville en rez-de-chaussée sur rue, avec une porte directement accessible depuis le trottoir. Ces portes sont les plus exposées : un cylindre certifié et une serrure 5 points y font une vraie différence.',
  },
  nanterre: {
    intro:
      'Nanterre réunit le quartier d’affaires de La Défense, le campus universitaire, le centre ancien et de grands ensembles comme le quartier du Parc. C’est la préfecture des Hauts-de-Seine.',
    districts: ['Centre-ville', 'Université', 'La Défense', 'Chenevreux', 'Le Plateau'],
    housing: ['grands-ensembles', 'recent', 'pavillons', 'locaux-pro'],
    focus:
      'Nous intervenons sur trois fronts : les portes palières et portes de caves des résidences du Parc et de Chenevreux, les accès des bâtiments universitaires, et les locaux professionnels de La Défense et du Plateau.',
    details:
      'Sur les résidences de logements sociaux, le changement de cylindre entre deux locataires est l’intervention la plus fréquente, avec un besoin de traçabilité des clés. Sur les bureaux, la difficulté est plutôt le départ d’un salarié qui conserve ses clés : un organigramme règle le problème.',
  },
  'neuilly-sur-seine': {
    intro:
      'Neuilly-sur-Seine est la commune la plus riche d’Île-de-France : immeubles bourgeois, hôtels particuliers, pavillons du quartier Saint-James et bords de Seine au niveau de la plaine des Sablons. Le bâti est ancien et de haut standing.',
    districts: ['Parc de Neuilly', 'Plaine des Sablons', 'Saint-James-Madrid', 'Charles-Laffitte'],
    housing: ['haussmannien', 'recent'],
    focus:
      'Les demandes concernent des portes palières de haut standing et des portes d’entrée d’hôtels particuliers : blindage discret, cylindres à clés protégées et serrures certifiées, avec un rendu qui doit rester irréprochable côté palier.',
    details:
      'Sur les immeubles de standing neuillois, la porte d’origine est souvent en bois précieux et ne peut pas être remplacée sans l’accord de la copropriété. Le blindage intérieur, invisible côté palier, permet d’améliorer fortement la résistance en conservant l’existant.',
  },
  puteaux: {
    intro:
      'Puteaux est adossée à La Défense, dont une partie des tours se trouve sur son territoire, tout en gardant un centre ancien, l’île de Puteaux et des quartiers résidentiels denses.',
    districts: ['Centre-ville', 'La Défense', 'Les Bergères', 'La République', 'Île de Puteaux'],
    housing: ['recent', 'haussmannien', 'locaux-pro'],
    focus:
      'Les demandes se partagent entre les bureaux de La Défense — organigrammes, cylindres, portes de locaux techniques — et les portes palières des immeubles du centre et des Bergères.',
    details:
      'Le quartier d’affaires impose des interventions sur des portes souvent certifiées et sous contrat de maintenance : nous vérifions ce qui est déjà couvert avant de proposer un remplacement. Côté logements, les copropriétés des Bergères fonctionnent avec des organigrammes gérés par le syndic.',
  },
  'rueil-malmaison': {
    intro:
      'Rueil-Malmaison est une grande commune de l’ouest parisien, avec un centre historique autour du château de la Malmaison, un vaste plateau résidentiel, des quartiers de bureaux et des bords de Seine.',
    districts: ['Centre-ville', 'Le Plateau', 'Buzenval', 'Fouilleuse', 'Closeaux', 'Plaine-Gare'],
    housing: ['pavillons', 'haussmannien', 'recent'],
    focus:
      'Les demandes portent sur les portes d’entrée des pavillons du plateau et de Buzenval, les portes palières des immeubles du centre et les locaux professionnels des quartiers de bureaux.',
    details:
      'Sur le plateau, les lotissements des années 1960-1980 ont presque tous conservé leur serrure d’origine, souvent une simple serrure à cylindre. C’est l’intervention la plus fréquente et la plus rentable dans ce secteur.',
  },
  'saint-cloud': {
    intro:
      'Saint-Cloud s’étage du bas de la commune jusqu’au plateau, entre la Seine, le parc de Saint-Cloud et les coteaux de Montretout. Le bâti mêle propriétés anciennes, immeubles de standing et maisons de ville.',
    districts: ['Centre-ville', 'Montretout', 'Val-d’Or', 'Les Coteaux', 'Bords de Seine'],
    housing: ['pavillons', 'haussmannien', 'recent'],
    focus:
      'Sur les coteaux et à Montretout, ce sont les portes d’entrée de propriétés et les portes de service. En centre-ville, les portes palières des immeubles anciens demandent plutôt des cylindres et des blindages.',
    details:
      'Les rues en forte pente compliquent l’accès et beaucoup de propriétés ont leur entrée sur une ruelle piétonne plutôt que sur la rue principale. Indiquez toujours le nom de la ruelle : le GPS conduit souvent au mauvais côté de la parcelle.',
  },
  sceaux: {
    intro:
      'Sceaux est connue pour son parc dessiné par Le Nôtre, son château et ses maisons de caractère autour du centre ancien. La commune est très résidentielle, avec des quartiers de pavillons et quelques collectifs.',
    districts: ['Centre-ville', 'Les Blagis', 'Parc de Sceaux', 'Rue Houdan'],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Notre travail local est essentiellement pavillonnaire : portes d’entrée, portes de service, portails et portes de dépendances. Quelques immeubles anciens du centre demandent des cylindres et des blindages.',
    details:
      'Sur les avenues qui bordent le parc, les propriétés sont souvent clôturées de murs bas et visibles depuis l’espace public : la porte d’entrée et le portail sont donc particulièrement exposés. Une porte d’entrée en retrait, à l’abri du regard, est déjà mieux protégée.',
  },
  suresnes: {
    intro:
      'Suresnes s’étage du bord de Seine jusqu’au mont Valérien, avec la cité-jardins, le plateau et un centre commerçant. Le bâti y est varié, du pavillon à l’immeuble collectif.',
    districts: ['Centre-ville', 'Le Plateau', 'Bas de Suresnes', 'Cité-jardins', 'Mont Valérien'],
    housing: ['recent', 'pavillons', 'faubourien'],
    focus:
      'Nous intervenons sur les portes palières des résidences du plateau et du bas de Suresnes, sur les maisons de la cité-jardins et sur les portes de hall des ensembles collectifs.',
    details:
      'La cité-jardins est un ensemble patrimonial : les portes et menuiseries y sont protégées et ne peuvent pas être remplacées librement. Le renforcement se fait alors par l’intérieur, avec un cylindre certifié et un renfort de bâti discret.',
  },
  sevres: {
    intro:
      'Sèvres est célèbre pour sa manufacture de porcelaine et ses maisons anciennes en bord de Seine, entre les coteaux, le centre et les limites de Ville-d’Avray et de Saint-Cloud.',
    districts: ['Centre-ville', 'Brancas', 'Beauregard', 'La Châtaigneraie', 'Manufacture'],
    housing: ['pavillons', 'haussmannien', 'recent'],
    focus:
      'Les demandes portent sur les portes d’entrée des maisons des coteaux, les portes palières des immeubles anciens du centre et les portes de caves des copropriétés.',
    details:
      'Beaucoup de maisons sévriennes ont été construites en terrasses successives sur la pente, avec plusieurs portes donnant sur l’extérieur à des niveaux différents. Il faut les compter toutes : une porte de sous-sol oubliée annule le bénéfice d’une entrée blindée.',
  },
  vanves: {
    intro:
      'Vanves est une commune dense en limite sud de Paris, entre Malakoff, Issy et Châtillon, avec un centre ancien, des immeubles collectifs et des quartiers pavillonnaires.',
    districts: ['Centre-ville', 'Le Plateau', 'Quartier de la Gare'],
    housing: ['haussmannien', 'pavillons', 'recent'],
    focus:
      'Les interventions concernent les portes palières des immeubles anciens, les portes d’entrée des maisons du plateau et les serrures de portes de caves et de garages.',
    details:
      'Sur le plateau, l’habitat est plus dispersé et les maisons ont souvent une porte de garage communicante avec la maison : c’est un accès direct qu’un simple rideau de fer ne protège pas. Nous proposons de traiter la porte de communication en même temps.',
  },
  vaucresson: {
    intro:
      'Vaucresson est une commune résidentielle très aisée de l’ouest parisien, entre la forêt de Saint-Cloud, Garches et La Celle-Saint-Cloud, composée presque exclusivement de propriétés et de pavillons.',
    districts: ['Centre-ancien', 'Jardy', 'Plateau-Théry', 'Château de Vaucresson'],
    housing: ['pavillons'],
    focus:
      'Nos interventions sont exclusivement pavillonnaires : portes d’entrée de propriétés, portes de service, portails, portes de dépendances et de garages.',
    details:
      'Les propriétés sont souvent encloses et l’intrusibilité se fait par le jardin ou par une allée latérale. Avant de proposer une porte blindée, nous regardons s’il existe un accès plus simple : c’est souvent par là que le problème se pose.',
  },
  'ville-d-avray': {
    intro:
      'Ville-d’Avray est connue pour ses étangs et ses bois, immortalisés par Corot, et pour un bâti résidentiel ancien accroché aux coteaux entre Sèvres et Versailles.',
    districts: ['Centre-ville', 'La Ronce', 'Côte d’Argent', 'Les Étangs'],
    housing: ['pavillons'],
    focus:
      'Notre activité locale est pavillonnaire : portes d’entrée anciennes, portes de service, portes de garage et portails, avec un soin particulier apporté à l’aspect extérieur.',
    details:
      'Beaucoup de maisons sont construites à flanc de coteau, avec une entrée au niveau haut et un accès au jardin au niveau bas, parfois directement depuis le bois. Ce second accès est fréquemment la faiblesse principale du logement.',
  },
  aubervilliers: {
    intro:
      'Aubervilliers mêle habitat ancien autour de la mairie et des Quatre-Chemins, grands ensembles, entrepôts devenus bureaux et logements vers le Fort et le Millénaire. La ville se densifie autour des nouvelles stations de la ligne 12 et du futur Grand Paris Express.',
    districts: [
      'Centre-ville',
      'Quatre-Chemins',
      'Fort d’Aubervilliers',
      'Landy',
      'Villette',
      'Canal Saint-Denis',
    ],
    housing: ['faubourien', 'grands-ensembles', 'locaux-pro'],
    focus:
      'Immeubles anciens sans gardien où les portes de hall et de caves sont souvent forcées, logements à sécuriser pour les bailleurs, locaux d’activité à équiper de serrures robustes. Nous proposons des solutions adaptées à un usage intensif.',
    details:
      'Aubervilliers accueille de nombreux commerces de gros et locaux d’activité, souvent équipés de portes métalliques et de serrures soumises à rude épreuve. Nous proposons des serrures et cylindres renforcés, et des organigrammes pour limiter le nombre de clés en circulation entre les employés.',
  },
  'aulnay-sous-bois': {
    intro:
      'Aulnay-sous-Bois est coupée en deux par la voie ferrée : au sud, de vastes quartiers pavillonnaires et le vieux pays ; au nord, de grands quartiers d’habitat social comme la Rose-des-Vents. La ville est l’une des plus grandes du département.',
    districts: [
      'Vieux-Pays',
      'Centre-gare',
      'Rose-des-Vents',
      'Mitry-Ambourget',
      'Chanteloup',
      'Gros-Saule',
    ],
    housing: ['pavillons', 'grands-ensembles'],
    focus:
      'Au sud, des maisons dont il faut sécuriser l’entrée et les accès secondaires ; au nord, des résidences où les bailleurs nous confient portes de hall, caves et logements vacants.',
    details:
      'Au sud d’Aulnay, les pavillons du Vieux-Pays et de Chanteloup ont souvent de grandes parcelles avec garage et dépendances. Au nord, les résidences de bailleurs ont des parties communes très fréquentées. Nous intervenons des deux côtés, avec des solutions adaptées à chaque type de bâtiment.',
  },
  bagnolet: {
    intro:
      'De la Porte de Bagnolet aux Coutures, Bagnolet alterne immeubles de faubourg, petites maisons de ville et grandes résidences comme celles de La Noue ou des Malassis. Une ville compacte, où les immeubles de toutes les époques se succèdent d’une rue à l’autre.',
    districts: ['Centre-ville', 'Les Coutures', 'La Noue', 'Malassis', 'Plateau', 'Gallieni'],
    housing: ['faubourien', 'grands-ensembles', 'pavillons'],
    focus:
      'Beaucoup de portes palières anciennes, simples, dans des immeubles sans gardien : nous proposons souvent un cylindre de haute sécurité ou un blindage de la porte existante. Les bailleurs et syndics de La Noue et des Malassis nous confient aussi les portes de hall, de caves et de locaux communs.',
    details:
      'Les immeubles de faubourg du centre et des Coutures sont souvent sans gardien, avec des portes de hall et de caves très sollicitées. Pour les parties communes, nous recommandons des serrures et cylindres conçus pour un usage intensif plutôt que des modèles d’appartement. Côté logements, un cylindre de haute sécurité est souvent le premier investissement le plus rentable.',
  },
  bobigny: {
    intro:
      'Préfecture de la Seine-Saint-Denis, Bobigny concentre administrations, grands ensembles et nouveaux quartiers autour de Bobigny-Pablo-Picasso et de la ZAC Écocité. On y trouve aussi des secteurs pavillonnaires plus calmes vers Pont-de-Bondy et la Folie.',
    districts: [
      'Centre-ville',
      'Pablo-Picasso',
      'Écocité',
      'Abreuvoir',
      'Karl-Marx',
      'Pont-de-Bondy',
    ],
    housing: ['grands-ensembles', 'recent', 'locaux-pro'],
    focus:
      'Nous travaillons beaucoup avec les bailleurs et gestionnaires : portes de hall, caves, locaux techniques, logements vacants à sécuriser. Les bureaux et commerces nous demandent des remplacements de cylindres et des organigrammes de clés.',
    details:
      'Les grandes résidences de Bobigny reçoivent beaucoup de passage : portes de hall, de caves et de locaux poubelles s’usent vite. Pour les bailleurs, nous proposons du matériel robuste et un suivi des interventions avec photos. Pour les administrations et bureaux du centre, nous gérons les organigrammes et les remplacements de cylindres au départ d’un agent.',
  },
  bondy: {
    intro:
      'Bondy, traversée par le canal de l’Ourcq et l’ex-RN3, associe des quartiers pavillonnaires étendus et de grandes résidences comme Blanqui, Noue-Caillet ou la Sablière. La commune est desservie par le RER E, l’A3 et l’A86.',
    districts: ['Centre-ville', 'Canal de l’Ourcq', 'Blanqui', 'Noue-Caillet', 'La Sablière'],
    housing: ['pavillons', 'grands-ensembles'],
    focus:
      'Les particuliers nous appellent pour des clés perdues, des serrures bloquées et des renforcements de portes de maisons. Les bailleurs, pour remettre en état les logements vacants et changer les cylindres avant une nouvelle location.',
    details:
      'Dans les quartiers pavillonnaires de Bondy, beaucoup de maisons ont une porte de garage communicante avec l’intérieur, souvent équipée d’une simple serrure. C’est fréquemment le point d’entrée choisi lors d’un cambriolage. Nous la sécurisons au même niveau que la porte d’entrée, avec un verrou ou une serrure adaptée.',
  },
  drancy: {
    intro:
      'Drancy, l’une des villes les plus peuplées du département, combine de vastes quartiers pavillonnaires et des cités d’habitat social comme l’Économie ou les Oiseaux. Le centre s’est densifié autour de l’avenue Henri-Barbusse et du Drancy-Avenir.',
    districts: ['Centre-ville', 'Avenir', 'Économie', 'Les Oiseaux', 'Village Parisien'],
    housing: ['pavillons', 'grands-ensembles'],
    focus:
      'Côté pavillons : remplacement de serrures, renforcement de portes après tentative d’effraction. Côté bailleurs : parties communes, portes de caves, remise en état des serrures entre deux locations.',
    details:
      'Drancy alterne grands quartiers pavillonnaires et ensembles d’habitat social, avec des besoins très différents. Pour une maison, nous visons la résistance à l’effraction ; pour une résidence de bailleur, la robustesse et la facilité de gestion des clés. Nous conseillons chaque client selon son type de bien, pas avec une solution unique.',
  },
  gagny: {
    intro:
      'Gagny est une ville résidentielle et verte, dominée par les pavillons, avec un centre animé autour de la gare RER E et quelques résidences vers le Chénay et l’Abbesse. Les maisons y ont souvent plusieurs accès : entrée, garage, jardin.',
    districts: [
      'Centre-ville',
      'Gare de Gagny',
      'Le Chénay',
      'Abbesse',
      'Maison-Blanche',
      'Lac de Maison-Rouge',
    ],
    housing: ['pavillons', 'recent'],
    focus:
      'Changement de serrure de porte d’entrée, sécurisation des portes de garage et de service, cylindres à clés protégées pour éviter les doubles non autorisés. Après un cambriolage, mise en sécurité provisoire le jour même.',
    details:
      'Gagny compte beaucoup de maisons avec portail, porte d’entrée, garage et abri de jardin. Multiplier les clés différentes complique la vie et augmente les risques en cas de perte. Une combinaison de cylindres s’ouvrant avec la même clé simplifie l’usage tout en gardant un bon niveau de sécurité.',
  },
  'le-blanc-mesnil': {
    intro:
      'Au Blanc-Mesnil, de grands quartiers pavillonnaires entourent des ensembles d’habitat collectif comme les Tilleuls ou Les Quatre-Tours. La ville est bien reliée par l’A1, l’A3 et la RN2.',
    districts: [
      'Centre-ville',
      'Les Tilleuls',
      'Les Quatre-Tours',
      'Pierre-et-Marie-Curie',
      'Gare du Blanc-Mesnil',
    ],
    housing: ['pavillons', 'grands-ensembles'],
    focus:
      'Nous y intervenons surtout pour des maisons (serrure bloquée, clé perdue, renforcement de porte) et pour des bailleurs (portes de hall, caves, logements vacants à sécuriser).',
    details:
      'Les pavillons du Blanc-Mesnil, souvent construits dans l’entre-deux-guerres et les années 1950–1960, ont des portes d’entrée qui ont rarement été modernisées. Une serrure en applique multipoints, posée sur la porte existante, améliore beaucoup la sécurité pour un coût raisonnable.',
  },
  'le-pre-saint-gervais': {
    intro:
      'Le Pré-Saint-Gervais est l’une des plus petites et des plus denses communes d’Île-de-France, en limite du 19e arrondissement, avec un habitat presque entièrement collectif et ancien.',
    districts: ['Centre-ville', 'Porte du Pré-Saint-Gervais'],
    housing: ['faubourien', 'haussmannien'],
    focus:
      'Les interventions portent sur des portes palières d’immeubles anciens sans gardien : cylindres à remplacer, blindages de portes en bois et serrures de portes de caves.',
    details:
      'Dans une commune aussi dense, les immeubles sont mitoyens et les cours intérieures souvent accessibles depuis plusieurs rues. La porte palière reste la seule protection réelle du logement : c’est là que nous conseillons d’investir.',
  },
  'le-raincy': {
    intro:
      'Le Raincy est souvent décrite comme le « Neuilly de l’Est parisien » : de vastes avenues, des villas de caractère et une forte proportion de maisons individuelles, à la limite de Villemomble et de Clichy-sous-Bois.',
    districts: ['Centre-ville', 'Le Plateau', 'Avenue Thiers', 'Gare du Raincy'],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Notre travail local est pavillonnaire : portes d’entrée de villas, portes de service, portails et portes de dépendances.',
    details:
      'Les villas du Raincy ont souvent été construites avec une entrée en façade et une porte de service latérale donnant sur une allée. Cette seconde porte, plus discrète, est un point d’entrée classique et mérite le même niveau de protection.',
  },
  'les-lilas': {
    intro:
      'Petite commune dense perchée au-dessus de la Porte des Lilas, Les Lilas aligne immeubles de rapport, maisons de ville et résidences récentes autour de la rue de Paris et du parc Lucie-Aubrac. Les rues sont étroites et le stationnement compliqué : nous connaissons les accès.',
    districts: [
      'Centre-ville',
      'Rue de Paris',
      'Avenue Pasteur',
      'Parc Lucie-Aubrac',
      'Fort de Romainville',
    ],
    housing: ['faubourien', 'pavillons', 'recent'],
    focus:
      'Beaucoup de portes palières en bois des années 1930 à renforcer, et de maisons de ville dont la serrure d’origine ne ferme plus correctement. Le blindage de porte existante est souvent la meilleure solution : il conserve l’aspect côté palier.',
    details:
      'Aux Lilas, les immeubles des années 1920–1930 ont souvent des portes palières à panneaux moulurés, que les copropriétés souhaitent conserver. Le blindage côté intérieur, avec une serrure multipoints et des cornières anti-pince, garde l’aspect d’origine côté palier. Pour les maisons de ville, nous vérifions aussi les portes donnant sur les petites cours arrière.',
  },
  montreuil: {
    intro:
      'Avec plus de 110 000 habitants, Montreuil est l’une des plus grandes villes de petite couronne, et une ville de contrastes. Entre les anciens ateliers du Bas-Montreuil, les pavillons des hauteurs et les grandes résidences du Montreau et des Ruffins, on y rencontre à peu près toutes les portes et toutes les serrures de l’Est parisien.',
    districts: [
      'Bas-Montreuil',
      'Croix-de-Chavaux',
      'Mairie de Montreuil',
      'Ruffins',
      'Montreau',
      'Boissière',
      'Murs-à-pêches',
    ],
    housing: ['faubourien', 'pavillons', 'grands-ensembles'],
    focus:
      'Ateliers et lofts transformés en logements, avec des portes métalliques ou vitrées à sécuriser ; pavillons dont la porte d’entrée mérite une serrure multipoints ; résidences de bailleurs où il faut changer les cylindres entre deux locataires.',
    details:
      'Dans le Bas-Montreuil, beaucoup d’anciens ateliers ont été divisés en logements : les portes donnant sur cour sont souvent métalliques ou vitrées, avec des serrures simples. Sur les hauteurs, autour des Murs-à-pêches et de la Boissière, les maisons ont fréquemment une porte de jardin ou de garage moins protégée que l’entrée principale. Nous faisons le tour des accès avant de proposer une solution.',
  },
  'neuilly-plaisance': {
    intro:
      'Neuilly-Plaisance, sur les pentes du plateau d’Avron et en bord de Marne, est une commune très pavillonnaire, avec quelques résidences autour de la gare RER A et du centre. Les rues en pente et les maisons en retrait de la rue rendent parfois l’accès particulier.',
    districts: ['Centre-ville', 'Plateau d’Avron', 'Bords de Marne', 'Gare de Neuilly-Plaisance'],
    housing: ['pavillons', 'recent'],
    focus:
      'Portes d’entrée de maisons, portes de garage donnant sur l’intérieur et portes de service : ce sont souvent les accès secondaires les plus faibles. Nous les sécurisons au même niveau que la porte principale.',
    details:
      'Les maisons construites sur les pentes du plateau d’Avron ont souvent un sous-sol avec un accès direct sur l’extérieur. Ces portes de sous-sol, peu visibles, sont rarement aussi bien protégées que l’entrée principale. Nous les équipons de serrures et verrous adaptés, et vérifions l’état des huisseries, souvent exposées à l’humidité.',
  },
  'noisy-le-grand': {
    intro:
      'Noisy-le-Grand juxtapose le quartier d’affaires du Mont d’Est, les immeubles monumentaux d’Abraxas, les résidences des années 1980 et un vieux bourg entouré de pavillons. C’est une ville où l’on trouve aussi bien des bureaux que des maisons.',
    districts: ['Mont d’Est', 'Pavé-Neuf', 'Champy', 'Vieux Noisy', 'Marnois', 'Butte Verte'],
    housing: ['recent', 'locaux-pro', 'pavillons'],
    focus:
      'Bureaux et commerces du Mont d’Est (cylindres, organigrammes, portes de locaux techniques), copropriétés des années 1980 (portes palières, caves), pavillons du vieux Noisy (serrures de portes d’entrée).',
    details:
      'Les immeubles des années 1980 autour du Pavé-Neuf et de Champy arrivent à l’âge où les serrures d’origine fatiguent : clés qui tournent mal, cylindres usés, portes palières légères. C’est souvent le bon moment pour passer à un cylindre haute sécurité ou à un blindage complet de la porte.',
  },
  pantin: {
    intro:
      'Pantin a beaucoup changé : anciens entrepôts et usines le long du canal de l’Ourcq devenus bureaux et logements, centre-ville faubourien autour de l’église, quartiers des Courtillières et des Quatre-Chemins. On y trouve des portes de toutes les époques.',
    districts: [
      'Centre-ville',
      'Canal de l’Ourcq',
      'Quatre-Chemins',
      'Courtillières',
      'Hoche',
      'Église de Pantin',
    ],
    housing: ['faubourien', 'recent', 'grands-ensembles'],
    focus:
      'Logements dans d’anciens bâtiments industriels avec portes atypiques, copropriétés neuves en bord de canal, immeubles anciens des Quatre-Chemins : nous adaptons la solution à chaque porte. Les entreprises installées à Pantin nous confient aussi leurs organigrammes de clés.',
    details:
      'Les lofts aménagés dans d’anciens entrepôts ont parfois des portes atypiques : grandes portes métalliques, portes coulissantes, accès sur cour. Nous adaptons des serrures et cylindres compatibles, sans dénaturer le lieu. Pour les sociétés installées le long du canal, nous mettons en place des organigrammes gérant bureaux, réserves et locaux techniques.',
  },
  romainville: {
    intro:
      'Romainville se transforme vite : le centre ancien et ses pavillons côtoient les nouveaux programmes du Bas-Pays et de la corniche des Forts, autour de la future ligne 11. Nous intervenons dans les copropriétés neuves comme dans les maisons plus anciennes.',
    districts: [
      'Centre ancien',
      'Bas-Pays',
      'Corniche des Forts',
      'Cité Gagarine',
      'Fort de Romainville',
    ],
    housing: ['recent', 'pavillons', 'grands-ensembles'],
    focus:
      'Dans les résidences récentes, il s’agit souvent de gérer les clés : cylindres à changer après un emménagement, clés supplémentaires sur carte de propriété, organigrammes pour les parties communes. Dans le centre, ce sont plutôt des serrures de maisons à remplacer.',
    details:
      'Dans les programmes neufs du Bas-Pays et de la corniche des Forts, les portes palières sont généralement livrées avec un cylindre standard et quelques clés. Beaucoup d’acquéreurs préfèrent le remplacer dès l’emménagement par un cylindre à clés protégées sur carte de propriété : personne d’autre ne peut alors faire refaire de clés.',
  },
  'rosny-sous-bois': {
    intro:
      'Rosny-sous-Bois s’étend du centre ancien jusqu’au plateau d’Avron, avec de nombreux pavillons, des copropriétés des années 1960 à 2000 et la zone commerciale de Rosny 2. La ville est traversée par l’A86 et desservie par le RER E.',
    districts: [
      'Centre-ville',
      'Bois-Perrier',
      'Pré-Gentil',
      'Marnaudes',
      'Plateau d’Avron',
      'Rosny 2',
    ],
    housing: ['pavillons', 'recent', 'grands-ensembles'],
    focus:
      'Les demandes les plus fréquentes : clé perdue ou cassée dans la serrure d’une maison, porte claquée en copropriété, et changement de serrure après un cambriolage. Pour les pavillons exposés, nous conseillons une serrure multipoints certifiée A2P.',
    details:
      'Sur le plateau d’Avron et autour du Bois-Perrier, beaucoup de maisons ont été construites entre les années 1950 et 1980 avec des portes d’entrée d’origine. Leurs serrures, souvent à un seul point, se remplacent facilement par une serrure en applique multipoints, sans changer la porte. Dans les copropriétés, nous intervenons aussi sur les portes de parkings et de caves.',
  },
  'saint-denis': {
    intro:
      'Saint-Denis, autour de sa basilique, mêle centre ancien, grands ensembles, nouveaux quartiers de la Plaine Saint-Denis et du village olympique, et beaucoup d’entreprises. C’est l’une des villes les plus peuplées d’Île-de-France.',
    districts: [
      'Centre-ville',
      'Basilique',
      'Plaine Saint-Denis',
      'Pleyel',
      'Franc-Moisin',
      'Floréal',
    ],
    housing: ['faubourien', 'grands-ensembles', 'locaux-pro', 'recent'],
    focus:
      'Immeubles anciens du centre (portes de hall et palières à renforcer), résidences de bailleurs (parties communes, logements vacants), bureaux de la Plaine (cylindres, organigrammes), copropriétés neuves de Pleyel (clés protégées).',
    details:
      'Saint-Denis compte de nombreux immeubles anciens dans son centre historique, souvent sans gardien, où les portes de hall et de caves sont fortement sollicitées. Sur la Plaine et à Pleyel, les immeubles neufs et les bureaux utilisent des organigrammes et cylindres à clés protégées. Les besoins sont très différents d’un quartier à l’autre.',
  },
  'saint-ouen-sur-seine': {
    intro:
      'Saint-Ouen-sur-Seine, aux portes du 17e et du 18e, connue pour ses puces, s’est fortement transformée avec les Docks et le pôle Pleyel. Immeubles anciens, ateliers, résidences neuves et sièges sociaux s’y côtoient.',
    districts: [
      'Centre-ville',
      'Marché aux Puces',
      'Docks',
      'Vieux Saint-Ouen',
      'Garibaldi',
      'Pasteur',
    ],
    housing: ['recent', 'faubourien', 'locaux-pro'],
    focus:
      'Copropriétés neuves des Docks (cylindres, clés protégées), immeubles anciens du centre (portes palières, caves), boutiques et bureaux (serrures et organigrammes).',
    details:
      'Autour du marché aux puces, beaucoup de boutiques et dépôts ont des portes arrière et des réserves à sécuriser. Dans le quartier des Docks, les copropriétés récentes demandent surtout des cylindres de haute sécurité et des clés supplémentaires sur carte de propriété.',
  },
  sevran: {
    intro:
      'Sevran combine de grands quartiers pavillonnaires, des cités comme les Beaudottes et Rougemont, et le parc forestier de la Poudrerie. Deux gares RER B et la future ligne 16 desservent la ville.',
    districts: [
      'Centre-ville',
      'Freinville',
      'Beaudottes',
      'Rougemont',
      'Montceleux',
      'Parc de la Poudrerie',
    ],
    housing: ['pavillons', 'grands-ensembles'],
    focus:
      'Particuliers : clés perdues, serrures à remplacer, portes à renforcer. Bailleurs : portes de hall, caves et logements vacants. Nous adaptons la robustesse au niveau d’exposition.',
    details:
      'Les pavillons de Sevran, notamment vers Freinville et Montceleux, sont souvent des maisons des années 1920 à 1960 dont la porte d’entrée a peu évolué. Remplacer une serrure à un point par une serrure multipoints est une amélioration simple et efficace. Pour les bailleurs, nous gérons les parties communes des résidences.',
  },
  villemomble: {
    intro:
      'Villemomble est une ville largement pavillonnaire, organisée autour de la Grande Rue et du château seigneurial, à mi-chemin entre Rosny et Le Raincy. Les maisons y côtoient quelques petites copropriétés et résidences.',
    districts: [
      'Grande Rue',
      'Centre-ville',
      'Château seigneurial',
      'Gare du Raincy-Villemomble-Montfermeil',
      'Plateau d’Avron',
    ],
    housing: ['pavillons', 'recent'],
    focus:
      'La majorité des appels concernent une porte d’entrée de maison : serrure grippée, clé cassée, porte qui ferme mal après un affaissement ou une tentative d’effraction. Nous réglons la porte et la gâche, puis remplaçons la serrure si nécessaire.',
    details:
      'Les pavillons de Villemomble ont souvent plusieurs décennies : les portes en bois travaillent avec l’humidité et les saisons, et une serrure peut se mettre à accrocher sans être cassée. Nous commençons toujours par un diagnostic de la porte elle-même avant de remplacer la serrure, pour ne changer que ce qui doit l’être.',
  },
  'epinay-sur-seine': {
    intro:
      'Épinay-sur-Seine s’étend le long du fleuve, du centre ancien au quartier de la Source et aux Presles, avec un habitat collectif important et des secteurs pavillonnaires.',
    districts: ['Centre-ville', 'La Source', 'Les Presles', 'La Briche'],
    housing: ['grands-ensembles', 'pavillons', 'recent'],
    focus:
      'Les demandes concernent surtout les résidences collectives de la Source et des Presles : cylindres de portes palières, portes de hall, de caves et de locaux vélos.',
    details:
      'Sur ces résidences, les portes de parking et de caves donnent accès à l’ensemble des bâtiments : les sécuriser est souvent plus rentable que de traiter les portes palières une par une. Nous proposons un diagnostic des accès communs avant devis.',
  },
  alfortville: {
    intro:
      'Alfortville, sur la presqu’île entre Seine et Marne, est une ville dense avec beaucoup de copropriétés des années 1960 à 2000, des tours en bord de Seine et un tissu de petites maisons dans les rues intérieures.',
    districts: [
      'Centre-ville',
      'Quais de Seine',
      'Chinagora',
      'Grand-Ensemble',
      'Gare de Maisons-Alfort–Alfortville',
    ],
    housing: ['recent', 'grands-ensembles', 'pavillons'],
    focus:
      'Portes palières de copropriétés, cylindres à remplacer, ouvertures de portes claquées : ce sont nos interventions les plus courantes. Pour les syndics, nous traitons aussi portes de caves et locaux vélos.',
    details:
      'Les tours et barres en bord de Seine ont des portes palières souvent remplacées au fil des années, avec des équipements très hétérogènes d’un étage à l’autre. Nous identifions la serrure et le cylindre en place avant d’intervenir, pour proposer une pièce compatible et éviter de changer la porte inutilement.',
  },
  arcueil: {
    intro:
      'Arcueil est traversée par l’aqueduc Médicis et bordée par la vallée de la Bièvre, avec un centre ancien, des quartiers de faubourg et des ensembles collectifs. La commune est dense et proche de Paris.',
    districts: [
      'Centre-ville',
      'La Vache-Noire',
      'Les Hauts d’Arcueil',
      'L’Aqueduc',
      'Jules-Ferry',
    ],
    housing: ['faubourien', 'haussmannien', 'recent'],
    focus:
      'Les demandes concernent les portes palières des immeubles de faubourg, les portes d’entrée des rares maisons et les locaux professionnels autour de la Vache-Noire.',
    details:
      'Les immeubles de faubourg arcueillais ont souvent des portes palières légères en bois avec une serrure simple. Le blindage de la porte existante est généralement plus pertinent qu’un remplacement, qui ferait perdre l’aspect d’origine côté palier.',
  },
  'bry-sur-marne': {
    intro:
      'Bry-sur-Marne est bordée par la Marne et s’étend du centre ancien aux coteaux et aux lotissements, avec le château de Bry et l’église Saint-Gervais-Saint-Protais. La commune est desservie par le RER A et le RER E.',
    districts: ['Centre ancien', 'Les Coteaux', 'La Garenne', 'La Pépinière', 'Ferber-Leclerc'],
    housing: ['pavillons', 'recent'],
    focus:
      'Les interventions portent sur les portes d’entrée des pavillons des coteaux et des lotissements, les portes de garage et les portails, avec quelques résidences récentes près du centre.',
    details:
      'Sur les coteaux, beaucoup de maisons ont un accès par un escalier extérieur et une entrée en niveau bas, directement dans le jardin. Ce sont deux accès distincts, et souvent le second est le plus faible.',
  },
  cachan: {
    intro:
      'Cachan est une commune dense du Val-de-Marne, entre Arcueil, Bagneux et Villejuif, avec un centre ancien, un plateau résidentiel et des résidences collectives. L’École normale supérieure y est implantée.',
    districts: ['Centre-ville', 'La Plaine', 'Le Coteau', 'Cité-jardins', 'Pont-Royal'],
    housing: ['pavillons', 'haussmannien', 'recent'],
    focus:
      'Nous intervenons sur les portes palières des résidences collectives, les portes d’entrée des pavillons du coteau et les portes de caves des copropriétés.',
    details:
      'Sur le plateau et dans les résidences des années 1970, les portes palières sont souvent équipées du même cylindre dans tout l’immeuble. Le remplacer par un cylindre à clés protégées est peu coûteux et immédiatement efficace.',
  },
  'champigny-sur-marne': {
    intro:
      'Champigny-sur-Marne, vaste commune en bord de Marne, est majoritairement pavillonnaire avec de grands quartiers d’habitat collectif comme le Bois-l’Abbé ou les Mordacs. Le centre et le quartier de Cœuilly ont un caractère de petite ville.',
    districts: ['Centre-ville', 'Cœuilly', 'Bois-l’Abbé', 'Mordacs', 'Tremblay', 'Bords de Marne'],
    housing: ['pavillons', 'grands-ensembles'],
    focus:
      'Portes d’entrée de maisons à sécuriser, serrures multipoints à remplacer, mises en sécurité après effraction pour les particuliers ; parties communes et logements vacants pour les bailleurs.',
    details:
      'Champigny est l’une des plus grandes communes du Val-de-Marne, avec des quartiers très différents : maisons des bords de Marne, pavillons de Cœuilly, grands ensembles du Bois-l’Abbé. Nous intervenons aussi bien pour les particuliers que pour les bailleurs, en adaptant le matériel à l’usage de chaque porte.',
  },
  'charenton-le-pont': {
    intro:
      'Charenton-le-Pont, aux portes du 12e arrondissement, est une ville dense et bourgeoise, avec des immeubles anciens, des résidences des années 1960–1970 et le quartier de Bercy-Charenton en bord de Seine.',
    districts: ['Centre-ville', 'Bercy', 'Quais de Seine', 'Bois de Vincennes'],
    housing: ['haussmannien', 'recent'],
    focus:
      'Blindages de portes palières, remplacements de cylindres de haute sécurité, serrures multipoints certifiées A2P. Nous respectons les finitions des halls et paliers exigées par les copropriétés.',
    details:
      'Les copropriétés de Charenton sont attentives à l’harmonie des paliers : couleur, poignées, finitions. Nos blindages et serrures sont proposés avec des habillages et coloris adaptés. Pour les résidents, un cylindre à clés protégées évite la copie de clés chez un cordonnier sans autorisation.',
  },
  'choisy-le-roi': {
    intro:
      'Choisy-le-Roi, en bord de Seine, associe un centre-ville ancien autour du parc de la mairie, des résidences des années 1960–1970 et des quartiers pavillonnaires vers les Gondoles et le Port.',
    districts: [
      'Centre-ville',
      'Parc de la Mairie',
      'Les Gondoles',
      'Le Port',
      'Briand-Pelloutier',
      'Quais de Seine',
    ],
    housing: ['recent', 'grands-ensembles', 'pavillons'],
    focus:
      'Portes palières de copropriétés, cylindres à changer, caves et locaux communs pour les syndics, serrures de maisons pour les particuliers.',
    details:
      'Les copropriétés des années 1960–1970 de Choisy-le-Roi ont souvent des portes palières d’origine, de faible résistance. Un blindage de la porte existante, avec cornières anti-pince et serrure multipoints, apporte une vraie amélioration. Dans le quartier des Gondoles, les maisons demandent des serrures de porte d’entrée.',
  },
  creteil: {
    intro:
      'Préfecture du Val-de-Marne, Créteil associe le vieux village, les ensembles du Mont-Mesly et du Palais, le lac et un grand centre commercial. Hôpitaux, université et administrations y emploient beaucoup de monde.',
    districts: ['Créteil Village', 'Mont-Mesly', 'Palais', 'Lac', 'Échat', 'Créteil Soleil'],
    housing: ['grands-ensembles', 'recent', 'locaux-pro'],
    focus:
      'Copropriétés et résidences des années 1960 à 1980 : portes palières, cylindres, caves. Bureaux et commerces : remplacements de serrures, organigrammes. Nous intervenons aussi dans les pavillons du village.',
    details:
      'Les ensembles des années 1960 à 1980 de Créteil, comme ceux du Mont-Mesly ou du Palais, ont des portes palières souvent d’origine. Pour les résidents, un cylindre de haute sécurité est une amélioration simple. Pour les syndics, nous traitons aussi les portes de caves, de locaux vélos et de parkings souterrains.',
  },
  'fontenay-sous-bois': {
    intro:
      'Fontenay-sous-Bois mêle le vieux village autour de l’église Saint-Germain, des rues pavillonnaires en lisière du bois de Vincennes et le pôle de bureaux du Val de Fontenay, l’un des plus importants de l’est parisien.',
    districts: [
      'Village',
      'Rigollots',
      'Larris',
      'Alouettes',
      'Val de Fontenay',
      'Bois de Vincennes',
    ],
    housing: ['pavillons', 'recent', 'locaux-pro'],
    focus:
      'Côté maisons, ce sont surtout des remplacements de serrures de porte d’entrée et des renforcements après une tentative d’effraction. Côté Val de Fontenay, les entreprises nous appellent pour remplacer des cylindres de bureaux et mettre en place des organigrammes de clés.',
    details:
      'Au Val de Fontenay, les immeubles de bureaux fonctionnent souvent avec des organigrammes de clés : remplacer un seul cylindre demande de respecter la combinaison existante. Dans le village et vers les Rigollots, les maisons anciennes ont parfois des portes en bois épais, déformées avec le temps : un réglage des paumelles et de la gâche règle bien des serrures qui « forcent ».',
  },
  gentilly: {
    intro:
      'Gentilly est une commune dense en limite sud de Paris, avec un habitat majoritairement collectif, un centre ancien autour de la mairie et des quartiers de faubourg le long de la Bièvre.',
    districts: ['Centre-ville', 'Le Plateau', 'Chaperon-Vert', 'Reine-Blanche', 'Victor-Hugo'],
    housing: ['faubourien', 'haussmannien', 'recent'],
    focus:
      'Les interventions portent surtout sur des portes palières d’immeubles anciens et de petites copropriétés : cylindres, blindages et serrures de portes de caves.',
    details:
      'Beaucoup d’immeubles gentilléens n’ont ni gardien ni contrôle d’accès, et la porte de hall reste ouverte. La porte palière est donc la seule barrière : un cylindre certifié et un renfort de bâti y sont prioritaires.',
  },
  'ivry-sur-seine': {
    intro:
      'Ivry-sur-Seine combine le centre-ville aux étonnants immeubles en étoile de Renaudie, des quartiers anciens et pavillonnaires, et le nouveau quartier d’Ivry-Confluences en bord de Seine. Les bureaux et ateliers y sont nombreux.',
    districts: [
      'Centre-ville',
      'Ivry-Confluences',
      'Ivry-Port',
      'Petit-Ivry',
      'Monmousseau',
      'Plateau',
    ],
    housing: ['grands-ensembles', 'recent', 'locaux-pro'],
    focus:
      'Copropriétés récentes d’Ivry-Confluences (cylindres, organigrammes, clés protégées), logements sociaux du centre (parties communes, logements vacants), locaux d’activité d’Ivry-Port (serrures robustes).',
    details:
      'Les immeubles en étoile du centre d’Ivry ont des circulations et des accès particuliers, avec de nombreuses portes donnant sur des coursives et terrasses. Chaque accès doit être pris en compte. Dans les nouveaux immeubles d’Ivry-Confluences, les demandes concernent surtout les clés protégées et les organigrammes de résidence.',
  },
  'joinville-le-pont': {
    intro:
      'Joinville-le-Pont, entre le bois de Vincennes et la boucle de la Marne, mêle maisons, résidences récentes au bord de l’eau et quelques immeubles anciens près de la gare RER A. L’île Fanac et les quais donnent à la ville un caractère très résidentiel.',
    districts: [
      'Centre-ville',
      'Gare de Joinville-le-Pont',
      'Île Fanac',
      'Quai de la Marne',
      'Polangis',
      'Palissy',
    ],
    housing: ['pavillons', 'recent'],
    focus:
      'Les copropriétés récentes nous appellent pour des portes claquées et des changements de cylindres ; les maisons de Polangis et Palissy pour renforcer une porte d’entrée ou remplacer une serrure fatiguée.',
    details:
      'Les résidences en bord de Marne ont souvent des parkings et des caves en sous-sol, accessibles par des portes métalliques. Ces portes de parties communes sont régulièrement forcées : nous proposons des serrures renforcées et des ferme-portes adaptés. Côté maisons, les quartiers de Polangis et Palissy concentrent des demandes de serrures multipoints.',
  },
  'l-hay-les-roses': {
    intro:
      'L’Haÿ-les-Roses conserve un centre ancien autour de sa roseraie, un plateau résidentiel et des quartiers limitrophes de Bourg-la-Reine et de Cachan. Le bâti mêle pavillons et collectifs.',
    districts: ['Centre-ville', 'La Roseraie', 'Le Plateau', 'Les Blagis'],
    housing: ['pavillons', 'recent'],
    focus:
      'Les demandes concernent les pavillons du plateau et du centre, ainsi que les résidences collectives : portes d’entrée, portes de garage, cylindres de portes palières.',
    details:
      'Sur le plateau, les maisons des années 1970 ont souvent une porte d’entrée en bois à simple cylindre et une porte de garage communicante. Traiter les deux ensemble coûte moins cher que deux interventions séparées.',
  },
  'le-kremlin-bicetre': {
    intro:
      'Le Kremlin-Bicêtre est une commune dense en limite de Paris, connue pour le CHU Bicêtre, avec un habitat collectif majoritaire et un centre ancien autour de la mairie.',
    districts: ['Centre-ville', 'Les Coquettes', 'Les Sablons', 'Hauts-Fossés', 'CHU Bicêtre'],
    housing: ['faubourien', 'grands-ensembles', 'recent'],
    focus:
      'Nous intervenons sur les portes palières des immeubles anciens et des résidences collectives, les portes de caves et les locaux techniques proches de l’hôpital.',
    details:
      'Avec le CHU et les résidences étudiantes, la rotation des occupants est forte : les cylindres doivent pouvoir être changés rapidement entre deux locations. Nous tenons un historique des clés remises pour éviter les doubles non contrôlés.',
  },
  'le-perreux-sur-marne': {
    intro:
      'Au Perreux-sur-Marne, les meulières et maisons bourgeoises des bords de Marne côtoient de petites résidences et quelques immeubles autour du centre et de la gare de Nogent-Le Perreux. C’est une ville très résidentielle, où la sécurité des maisons compte beaucoup.',
    districts: ['Centre-ville', 'Bords de Marne', 'Gare Nogent-Le Perreux'],
    housing: ['pavillons', 'recent'],
    focus:
      'Portes d’entrée de maisons, portes de service et accès de jardin : nous posons des serrures multipoints, des cylindres anti-crochetage et des verrous complémentaires. Après une effraction, nous mettons la maison en sécurité le jour même.',
    details:
      'Au Perreux, de nombreuses maisons en meulière ont des portes d’entrée anciennes et des portes de service donnant sur le jardin. Les tentatives d’effraction visent souvent l’accès le moins visible depuis la rue. Nous proposons de sécuriser l’ensemble des accès avec des cylindres sur le même passe, pour garder une seule clé.',
  },
  'le-plessis-trevise': {
    intro:
      'Au Plessis-Trévise, ville verte et résidentielle du Val-de-Marne, les pavillons et maisons sur grands terrains dominent, avec quelques petites résidences autour du centre et de l’avenue Ardouin.',
    districts: ['Centre-ville', 'Avenue Ardouin'],
    housing: ['pavillons'],
    focus:
      'Maisons isolées ou en retrait de la rue, à sécuriser sur tous leurs accès : porte d’entrée, garage, porte de service. Nous proposons des serrures multipoints certifiées et des cylindres à clés protégées.',
    details:
      'Au Plessis-Trévise, les maisons sont souvent entourées de jardins arborés, parfois en lisière de bois. Ces accès peu visibles depuis la rue appellent une protection renforcée de toutes les ouvertures. Nous proposons des serrures certifiées et des cylindres sur un même passe pour l’entrée, le garage et l’abri de jardin.',
  },
  'maisons-alfort': {
    intro:
      'Maisons-Alfort, entre Seine et Marne, compte de nombreux immeubles des années 1930 à 1970, des maisons dans les quartiers de Charentonneau et des Juilliottes, et l’école vétérinaire au centre. La ville touche Charenton et Créteil.',
    districts: [
      'Centre-ville',
      'École vétérinaire',
      'Charentonneau',
      'Juilliottes',
      'Vert-de-Maisons',
      'Alfort',
    ],
    housing: ['recent', 'pavillons', 'haussmannien'],
    focus:
      'Portes palières de copropriétés à renforcer, cylindres à changer à l’arrivée de nouveaux occupants, serrures de maisons de Charentonneau. Pour les syndics, nous gérons aussi caves et locaux communs.',
    details:
      'Les immeubles des années 1930 à 1970 de Maisons-Alfort ont souvent des portes palières en bois plein, solides mais équipées de serrures d’époque. Nous les modernisons avec une serrure multipoints et un cylindre à clés protégées. Dans les quartiers de Charentonneau et des Juilliottes, les maisons demandent aussi des sécurisations de portes de service.',
  },
  'nogent-sur-marne': {
    intro:
      'Nogent-sur-Marne, en bord de Marne, associe des villas et maisons bourgeoises, des immeubles anciens autour de la Grande Rue Charles-de-Gaulle et de nombreuses copropriétés plus récentes vers le pont de Nogent et le port.',
    districts: [
      'Grande Rue Charles-de-Gaulle',
      'Baltard',
      'Bords de Marne',
      'Port de Nogent',
      'Plaisance',
    ],
    housing: ['pavillons', 'haussmannien', 'recent'],
    focus:
      'Les maisons de caractère ont souvent des portes anciennes et lourdes qu’il faut renforcer sans les dénaturer. Dans les copropriétés, nous intervenons pour des ouvertures de porte claquée et des remplacements de cylindres de haute sécurité.',
    details:
      'Les villas et maisons de bord de Marne ont parfois des portes d’entrée anciennes de grande valeur esthétique. Nous privilégions les solutions qui préservent la porte : serrure en applique multipoints, cylindre haute sécurité, renforcement discret du bâti. Dans les résidences autour du port, les demandes concernent surtout les cylindres et les clés protégées.',
  },
  'ormesson-sur-marne': {
    intro:
      'Ormesson-sur-Marne est une commune résidentielle du Val-de-Marne, entre le plateau et la Marne, avec son château et un habitat majoritairement pavillonnaire.',
    districts: ['Centre-ville', 'Château d’Ormesson', 'Bords de Marne'],
    housing: ['pavillons'],
    focus:
      'Les maisons d’Ormesson ont souvent une entrée principale sur rue et un accès de service par le côté : ce sont les deux portes qu’on nous demande de traiter, avec les portes de garage et les portails.',
    details:
      'Les maisons de la commune ont souvent un jardin en fond de parcelle, accessible depuis la rue par un portillon ou un garage : c’est un cheminement fréquent pour un intrus. Vérifier la porte de jardin fait partie du diagnostic.',
  },
  'saint-mande': {
    intro:
      'Petite ville très dense entre le bois de Vincennes et le 12e arrondissement, Saint-Mandé est surtout composée d’immeubles bourgeois en pierre et en brique, avec gardiens et parties communes soignées. Nous y intervenons à la demande des syndics comme des résidents.',
    districts: [
      'Centre-ville',
      'Avenue Général-de-Gaulle',
      'Lac de Saint-Mandé',
      'Bois de Vincennes',
      'Porte de Saint-Mandé',
    ],
    housing: ['haussmannien', 'recent'],
    focus:
      'Ouverture de portes palières anciennes sans dégât, remplacement de serrures en applique, blindages discrets avec finitions adaptées aux halls et aux paliers. Pour les syndics, nous gérons aussi les portes de caves et de locaux techniques.',
    details:
      'Dans les immeubles bourgeois de Saint-Mandé, les portes palières anciennes sont souvent équipées de serrures en applique de marque, toujours fonctionnelles. Plutôt que de tout remplacer, on peut les doubler d’un verrou de haute sécurité ou passer à une serrure multipoints de même style. Nous travaillons aussi avec les gardiens pour les portes de service.',
  },
  'saint-maur-des-fosses': {
    intro:
      'Saint-Maur-des-Fossés, dans une boucle de la Marne, est une ville résidentielle où dominent les maisons bourgeoises et pavillons, avec des centres animés à La Varenne, au Parc et à Adamville. Les propriétés sont souvent grandes et bien entretenues.',
    districts: ['La Varenne', 'Le Parc', 'Adamville', 'Saint-Maur-Créteil', 'Champignol', 'La Pie'],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Maisons à sécuriser à un niveau élevé : serrures multipoints A2P, cylindres à clés protégées, blindage de porte ou bloc-porte blindé. Nous traitons aussi les accès secondaires (garage, service, véranda).',
    details:
      'À Saint-Maur, les maisons de La Varenne et du Parc ont souvent une grande valeur, ce qui justifie un niveau de protection élevé : bloc-porte blindé ou blindage complet, serrure A2P trois étoiles, cylindre à clés protégées. Nous pouvons aussi aligner les cylindres de toutes les portes sur une seule clé.',
  },
  'saint-maurice': {
    intro:
      'Saint-Maurice est une petite commune dense du Val-de-Marne, en limite de Paris et de Charenton, avec un habitat collectif et des quartiers de faubourg le long de la Marne.',
    districts: ['Centre-ville', 'Quartier du Pont', 'Quartier du Plateau', 'Bords de Marne'],
    housing: ['haussmannien', 'faubourien'],
    focus:
      'Les interventions portent sur des portes palières d’immeubles anciens, des portes de caves et des parties communes de petites copropriétés.',
    details:
      'Sur une commune aussi petite et dense, les immeubles partagent souvent les mêmes cours et les mêmes sous-sols. Sécuriser la porte de cave et le local à vélos est parfois plus utile que la porte palière elle-même.',
  },
  'sucy-en-brie': {
    intro:
      'Sucy-en-Brie s’étend entre la forêt de Notre-Dame, le plateau et un centre ancien, avec de vastes quartiers pavillonnaires et quelques ensembles collectifs.',
    districts: ['Centre-ville', 'Le Plateau', 'Forêt de Notre-Dame'],
    housing: ['pavillons', 'recent'],
    focus:
      'Les demandes concernent surtout les maisons : portes d’entrée, portes de garage et de jardin, portails, ainsi que les cylindres des résidences du plateau.',
    details:
      'Les maisons en lisière de forêt ont souvent un accès arrière par un chemin ou une allée non close. C’est un point d’entrée classique, et il est plus facile à traiter qu’on ne le pense : une porte de jardin correctement équipée suffit souvent.',
  },
  villejuif: {
    intro:
      'Villejuif s’étend du centre ancien au plateau, autour de l’institut Gustave-Roussy, avec un habitat collectif dense et des quartiers de faubourg. La commune est desservie par la ligne 7 et le Grand Paris Express.',
    districts: ['Centre-ville', 'Institut Gustave-Roussy', 'Les Esselières', 'Guipons'],
    housing: ['haussmannien', 'faubourien', 'recent'],
    focus:
      'Les demandes concernent les portes palières d’immeubles anciens et de résidences récentes, les portes de caves et les locaux proches de l’hôpital, souvent occupés par des professions de santé.',
    details:
      'Autour de Gustave-Roussy, beaucoup de logements sont loués à des personnels soignants et à des étudiants, avec une rotation rapide : les cylindres doivent pouvoir être changés vite entre deux occupants. Nous tenons un historique des clés remises.',
  },
  'villiers-sur-marne': {
    intro:
      'Villiers-sur-Marne est une ville surtout pavillonnaire, avec des résidences autour de la gare RER E et du quartier des Hautes-Noues. La future gare du Grand Paris Express y accélère les constructions.',
    districts: [
      'Centre-ville',
      'Gare de Villiers-sur-Marne',
      'Hautes-Noues',
      'Bois Saint-Martin',
      'Marne-Europe',
    ],
    housing: ['pavillons', 'recent'],
    focus:
      'Maisons à sécuriser, serrures de portes d’entrée à remplacer, cylindres de copropriétés neuves à changer après l’emménagement. Après une tentative d’effraction, nous renforçons la porte dans la journée.',
    details:
      'Les lotissements de Villiers-sur-Marne regroupent souvent des maisons construites à la même époque, avec les mêmes portes et serrures. Quand une méthode d’effraction fonctionne sur l’une, elle fonctionne sur les voisines. Mettre à niveau sa serrure et son cylindre fait sortir votre maison de ce lot.',
  },
  vincennes: {
    intro:
      'À Vincennes, les immeubles en pierre de taille et les beaux immeubles de briques des années 1900–1930 dominent, entre le château, la rue du Midi et le bois. Les portes palières y sont souvent anciennes, en bois massif, avec moulures.',
    districts: [
      'Centre-ville',
      'Rue du Midi',
      'Diderot',
      'Château',
      'Quartier Ouest',
      'Bois de Vincennes',
    ],
    housing: ['haussmannien', 'recent'],
    focus:
      'Nous y posons beaucoup de blindages discrets : plaque d’acier côté intérieur, cornières anti-pince et serrure multipoints, avec un habillage qui respecte les moulures et le règlement de copropriété. Les serrures en applique d’origine peuvent aussi être conservées et doublées d’un verrou haute sécurité.',
    details:
      'Les copropriétés vincennoises ont souvent des règlements stricts sur l’aspect des portes palières et des halls. Avant de poser un blindage ou une nouvelle serrure, nous vérifions avec vous les contraintes du règlement et, si besoin, préparons un descriptif pour le syndic. Les portes cochères anciennes demandent aussi un entretien régulier de leurs serrures.',
  },
  'vitry-sur-seine': {
    intro:
      'Vitry-sur-Seine, grande ville du Val-de-Marne, mêle quartiers pavillonnaires, grands ensembles, zones d’activité le long de la Seine et un centre animé autour de la place Saint-Just et du MAC VAL.',
    districts: [
      'Centre-ville',
      'Place Saint-Just',
      'Port-à-l’Anglais',
      'Plateau',
      'Balzac',
      'Ardoines',
    ],
    housing: ['pavillons', 'grands-ensembles', 'locaux-pro'],
    focus:
      'Maisons à sécuriser, résidences pour les bailleurs (parties communes, logements vacants), entreprises des Ardoines (serrures robustes et organigrammes).',
    details:
      'Vitry est l’une des communes les plus peuplées du Val-de-Marne, avec des quartiers pavillonnaires étendus, de grands ensembles et une vaste zone d’activité aux Ardoines. Particuliers, bailleurs et entreprises nous sollicitent pour des besoins très différents, auxquels nous adaptons le matériel.',
  },
  argenteuil: {
    intro:
      'Argenteuil est la deuxième commune la plus peuplée du Val-d’Oise, étendue entre les bords de Seine, le centre ancien, le plateau du Val-d’Argent et les hauteurs d’Orgemont. Le bâti mêle pavillons, faubourgs et grands ensembles.',
    districts: ['Centre-ville', 'Val-d’Argent', 'Orgemont', 'Vaucelle', 'Les Champioux'],
    housing: ['pavillons', 'faubourien', 'grands-ensembles'],
    focus:
      'Les demandes couvrent tout le spectre local : portes d’entrée de pavillons des hauteurs, portes palières d’immeubles de faubourg du centre et portes de hall ou de caves dans les résidences du Val-d’Argent.',
    details:
      'Sur le plateau, les résidences des années 1960-1970 ont des portes de hall et de caves très sollicitées et souvent forcées. Pour les bailleurs, nous proposons des serrures à pièces d’usure remplaçables, plus économiques à entretenir qu’un remplacement complet.',
  },
  bessancourt: {
    intro:
      'Bessancourt est une commune résidentielle du Val-d’Oise, sur les coteaux de la vallée de Montmorency, avec un bourg ancien, des lotissements et la forêt toute proche.',
    districts: ['Centre-ville', 'Les Brosses et Malais', 'Forêt de Montmorency'],
    housing: ['pavillons'],
    focus:
      'Sur les coteaux, les maisons ont plusieurs portes donnant sur l’extérieur : entrée sur rue, porte de jardin en contrebas, porte de garage. Les maisons anciennes du bourg ajoutent souvent une porte de service.',
    details:
      'Sur les coteaux, les maisons sont souvent construites en terrasses avec plusieurs portes donnant sur l’extérieur. Il faut les recenser toutes avant de parler de protection : une entrée blindée avec une porte de sous-sol en bois reste une porte ouverte.',
  },
  cergy: {
    intro:
      'Cergy est le cœur de la ville nouvelle de Cergy-Pontoise, organisée autour de l’Axe majeur, de la préfecture, du village ancien et des quartiers des Hauts-de-Cergy. Le bâti est très majoritairement récent.',
    districts: [
      'Cergy-Préfecture',
      'Axe Majeur',
      'Cergy-Village',
      'Hauts-de-Cergy',
      'Les Linandes',
    ],
    housing: ['recent', 'grands-ensembles', 'pavillons'],
    focus:
      'Les demandes portent sur les résidences collectives récentes : cylindres de portes palières à changer à l’emménagement, serrures de portes de hall et de caves pour les bailleurs, portes de locaux vélos.',
    details:
      'Dans les résidences des années 1980-2000, les portes palières sont souvent équipées du même cylindre dans tout l’immeuble, parfois depuis la construction. Un cylindre à clés protégées avec carte de propriété évite qu’un ancien occupant fasse refaire une clé.',
  },
  'cormeilles-en-parisis': {
    intro:
      'Cormeilles-en-Parisis s’étend des bords de Seine au plateau, avec un centre ancien, les carrières, des lotissements et une importante zone d’activité. Le RER A et la ligne J desservent la commune.',
    districts: ['Centre-ville', 'Les Champs-Guillaume', 'Émy', 'Les Carrières', 'Val-d’Or'],
    housing: ['pavillons', 'recent'],
    focus:
      'Les demandes portent sur les portes d’entrée de pavillons du plateau et du centre, les portes de garage et les locaux professionnels de la zone d’activité.',
    details:
      'Entre le centre ancien en contrebas et les lotissements du plateau, les temps d’accès diffèrent nettement : précisez le quartier lors de l’appel. Sur le plateau, les maisons ont souvent un accès piéton arrière par une voie de lotissement.',
  },
  eaubonne: {
    intro:
      'Eaubonne est une commune résidentielle de la vallée de Montmorency, entre bois, coteaux et centre ancien, avec un habitat majoritairement pavillonnaire et de petits collectifs.',
    districts: [
      'L’Orangerie-Centre',
      'Les Robinettes',
      'La Grille-Dorée',
      'Le Parc du Château',
      'Les Callais',
      'Le Bois du Luat',
    ],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Les interventions concernent les portes d’entrée des pavillons, les portes de service et de garage, ainsi que les portes palières des petits collectifs du centre.',
    details:
      'Beaucoup de maisons d’Eaubonne ont conservé une porte d’entrée en bois des années 1950-1970, avec une serrure d’origine. Le remplacement du cylindre par un modèle certifié est souvent suffisant, sans toucher à une porte qui fait partie du caractère de la maison.',
  },
  'enghien-les-bains': {
    intro:
      'Enghien-les-Bains est connue pour son lac, son casino et ses thermes, à quelques kilomètres de Paris. Autour du lac, la ville mêle immeubles de standing, villas anciennes et résidences récentes.',
    districts: ['Centre-ville', 'Bords du lac', 'Quartier Nord', 'Barre d’Ormesson'],
    housing: ['haussmannien', 'recent'],
    focus:
      'Les demandes concernent les portes palières des immeubles de standing, les portes d’entrée des villas du bord du lac et les locaux professionnels liés à l’activité touristique.',
    details:
      'Sur les immeubles anciens du centre, les portes palières sont souvent très soignées et ne peuvent pas être remplacées sans l’accord de la copropriété. Le blindage intérieur, invisible depuis le palier, est alors la seule solution respectueuse de l’existant.',
  },
  'herblay-sur-seine': {
    intro:
      'Herblay-sur-Seine s’étend du bourg ancien et des bords de Seine jusqu’au plateau boisé, avec des lotissements, des résidences et des zones d’activité. Le RER A et la ligne J desservent la commune.',
    districts: [
      'Centre-ville',
      'Le Val d’Herblay',
      'Les Courlains',
      'L’Orme-Macaire',
      'La Tournade',
      'Les Bellevues',
    ],
    housing: ['pavillons', 'recent'],
    focus:
      'Les interventions portent sur les portes d’entrée de pavillons du plateau et du bourg, les portes de garage et les résidences collectives récentes.',
    details:
      'Le plateau et le bourg n’ont pas le même bâti : dans le bourg ancien, les portes sont étroites et parfois cintrées ; sur le plateau, tout est en place d’origine avec des cylindres standard. La solution technique change complètement d’un quartier à l’autre.',
  },
  'l-isle-adam': {
    intro:
      'L’Isle-Adam est une ville de caractère au bord de l’Oise, avec son pavillon chinois, ses berges et la forêt de L’Isle-Adam. Le bâti ancien y côtoie des quartiers résidentiels.',
    districts: [
      'Centre-ville',
      'Rives de l’Oise',
      'Le Haut de L’Isle-Adam',
      'La Faisanderie',
      'Nogent-Cassan',
    ],
    housing: ['haussmannien', 'pavillons'],
    focus:
      'Les demandes concernent les portes d’entrée des maisons de caractère du centre et des berges, les portes de service et les portails, avec un soin particulier pour l’aspect extérieur.',
    details:
      'En bord d’Oise, l’humidité fait travailler les portes en bois et gripper les serrures, surtout en hiver. Avant de remplacer quoi que ce soit, nous vérifions l’alignement de la porte : un réglage suffit souvent à régler le problème.',
  },
  montmorency: {
    intro:
      'Montmorency est une ville ancienne accrochée au coteau, avec son château, ses ruelles en pente et la forêt toute proche. Le bâti y est ancien et pavillonnaire.',
    districts: ['Haut-Montmorency', 'Centre-ville', 'Bas-Montmorency', 'Forêt de Montmorency'],
    housing: ['pavillons', 'haussmannien'],
    focus:
      'Les interventions portent sur les portes d’entrée des maisons du coteau, les portes de service et les portails, ainsi que sur les portes palières des immeubles anciens du centre.',
    details:
      'Les ruelles du Haut-Montmorency sont étroites et en forte pente, et beaucoup de maisons ont leur entrée côté rue haute avec un jardin en contrebas. L’accès au jardin, souvent par un escalier extérieur, est un point d’entrée à ne pas négliger.',
  },
  'saint-leu-la-foret': {
    intro:
      'Saint-Leu-la-Forêt se situe au cœur de la vallée de Montmorency, entre forêt, coteaux et un centre ancien, avec une majorité de maisons individuelles.',
    districts: ['Centre-ville', 'Le Rosaire', 'Les Diablots', 'La Châtaigneraie', 'Les Lutins'],
    housing: ['pavillons'],
    focus:
      'Notre travail local est essentiellement pavillonnaire : portes d’entrée, portes de garage et de jardin, portails, et renforts après tentative d’effraction.',
    details:
      'Les maisons des lotissements des années 1960-1980 ont presque toutes la même porte d’entrée d’origine, avec un cylindre européen standard. C’est le point faible le plus courant et celui qui se corrige le plus simplement.',
  },
  sarcelles: {
    intro:
      'Sarcelles est connue pour ses grands ensembles des Lochères, construits dans les années 1960, qui côtoient le village ancien, Chantepie et des quartiers pavillonnaires. C’est l’une des communes les plus peuplées du Val-d’Oise.',
    districts: ['Sarcelles-Village', 'Les Lochères', 'Chantepie', 'Les Vignes-Blanches'],
    housing: ['grands-ensembles', 'pavillons', 'recent'],
    focus:
      'Nous intervenons principalement sur les résidences collectives : portes de hall, de caves et de locaux techniques pour les bailleurs, et cylindres de portes palières pour les locataires et les propriétaires.',
    details:
      'Sur les bâtiments des Lochères, les portes de hall et de sous-sol subissent un usage intensif et se dégradent vite. Une serrure d’appartement y est inadaptée : il faut des modèles conçus pour des centaines de cycles par jour, avec pièces d’usure remplaçables.',
  },
};

// Advice block shown on a city page for each housing type it lists.
export const housingAdvice: Record<Housing, { title: string; text: string }> = {
  pavillons: {
    title: 'Maisons et pavillons',
    text: 'Une maison a souvent plusieurs accès : porte d’entrée, garage communicant, porte de service, baie vitrée. Nous sécurisons d’abord le point le plus faible. Sur une porte d’entrée exposée, une serrure 5 points certifiée A2P et un cylindre anti-crochetage sont un bon standard.',
  },
  haussmannien: {
    title: 'Immeubles anciens et haussmanniens',
    text: 'Les portes palières en bois massif, souvent avec une serrure en applique d’origine, résistent mal à l’effraction. Le blindage de la porte existante, avec un habillage qui respecte les moulures, conserve l’aspect côté palier et satisfait le règlement de copropriété.',
  },
  faubourien: {
    title: 'Immeubles de faubourg et anciens ateliers',
    text: 'Portes légères, cours accessibles depuis la rue, portes de caves en bois : ces immeubles cumulent les points faibles. Nous renforçons les portes palières et remplaçons les serrures des parties communes par des modèles adaptés à un usage intensif.',
  },
  'grands-ensembles': {
    title: 'Résidences et logements de bailleurs',
    text: 'Pour les bailleurs et gestionnaires : changement de cylindre entre deux locataires, sécurisation des logements vacants, portes de hall, de caves et de locaux techniques. Compte-rendu photo après chaque intervention.',
  },
  recent: {
    title: 'Copropriétés récentes',
    text: 'Les portes palières sont souvent blindées d’origine, mais le cylindre fourni est standard. Le remplacer par un cylindre de haute sécurité à clés protégées sur carte de propriété empêche la copie des clés sans votre accord.',
  },
  'locaux-pro': {
    title: 'Bureaux, commerces et locaux d’activité',
    text: 'Cylindres à changer au départ d’un collaborateur, organigrammes pour gérer les accès de plusieurs portes avec un nombre limité de clés, portes de locaux techniques et de réserves : nous intervenons en dehors de vos horaires d’ouverture si besoin.',
  },
};
