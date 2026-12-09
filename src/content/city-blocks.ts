// Extra fact blocks for the town pages: what the town's building stock, access conditions
// and shared areas change for a locksmith job. This is the "option B" enrichment: the
// `intro` / `focus` / `details` fields of `city-texts.ts` describe the town and the type of
// request; these blocks describe the constraints of the intervention itself, which they do
// not cover.
//
// Rules, same as `city-texts.ts`:
// - only what is true of that town, nothing generic that could be pasted elsewhere;
// - the list is progressive: a town without blocks renders no extra section (see
//   `cities.ts`). `npm run check:cities` lists the towns still to write.
export type CityBlock = { title: string; body: string };

export const cityBlocks: Record<string, CityBlock[]> = {
  'paris-1': [
    {
      title: 'Accès, stationnement et créneaux',
      body: 'Entre les Halles, la rue de Rivoli et les abords du Louvre, l’essentiel des rues est en zone piétonne ou en voie limitée : nos véhicules se garent en parking souterrain et nous prévoyons le portage de l’outillage. Cela vaut aussi pour les rues à forte affluence touristique, où un créneau en matinée est plus rapide qu’en après-midi.',
    },
    {
      title: 'Locations meublées et rotation des clés',
      body: 'Le 1er concentre des locations meublées et des pied-à-terre, souvent gérés par une conciergerie. La conséquence pratique est un rythme de rotation élevé : un cylindre à clés protégées, dont la carte reste chez le propriétaire, évite d’avoir à changer la serrure à chaque changement d’occupant.',
    },
  ],
  'paris-2': [
    {
      title: 'Cours, passages et accès en étage',
      body: 'Le tissu du Sentier et des Grands-Boulevards combine immeubles de rapport, anciens ateliers découpés en plateaux et commerces en rez-de-chaussée. Beaucoup de locaux n’ont pas d’accès direct sur rue : l’intervention commence par la cour ou le passage, et il faut parfois traverser plusieurs portes avant d’atteindre celle qui bloque.',
    },
    {
      title: 'Plusieurs portes sur un même palier',
      body: 'Dans les immeubles d’atelier réaffectés, un même palier peut desservir trois ou quatre portes appartenant à des occupants différents. Nous relevons le nombre d’accès avant de chiffrer : un organigramme de clés évite de multiplier les cylindres quand plusieurs sociétés partagent un étage.',
    },
  ],
  'paris-3': [
    {
      title: 'Portes cochères et cours partagées',
      body: 'Dans le Haut-Marais et autour du Temple, beaucoup d’immeubles s’ouvrent par une porte cochère sur une cour commune à plusieurs bâtiments. Ces portes sont hautes, lourdes et souvent anciennes : le réglage du vantail et des paumelles compte autant que la serrure, sinon la porte retombe et la clé force.',
    },
    {
      title: 'Conserver l’existant plutôt que le remplacer',
      body: 'Les portes anciennes du Marais ont parfois une valeur patrimoniale réelle. Notre approche y est conservatoire : remise en état de la serrure en applique, doublage par un verrou de haute sécurité, blindage invisible depuis le palier, plutôt qu’un remplacement qui dénaturerait la porte.',
    },
  ],
  'paris-4': [
    {
      title: 'Île Saint-Louis et rues étroites',
      body: 'Sur l’île Saint-Louis et dans les rues anciennes du 4e, la chaussée est étroite et le stationnement rare : l’intervention se prépare avec un point de dépose précis. Les portes y sont souvent très anciennes, avec des serrures en applique dont les pièces ne se trouvent plus en catalogue standard.',
    },
    {
      title: 'Immeubles classés et autorisations',
      body: 'Une partie du bâti est protégée, et un remplacement de porte visible depuis la rue n’est pas anodin. Pour une porte palière, la question se règle avec le règlement de copropriété ; pour une porte sur rue ou en cour classée, le blindage discret et la conservation de la quincaillerie d’origine sont la voie la plus sûre.',
    },
  ],
  'paris-5': [
    {
      title: 'Pentes, escaliers et absence d’ascenseur',
      body: 'Sur la montagne Sainte-Geneviève et autour de la rue Mouffetard, beaucoup d’immeubles anciens n’ont pas d’ascenseur et les rues sont en pente. Le portage de l’outillage et des portes blindées se prévoit à la commande, pas le jour de la pose.',
    },
    {
      title: 'Beaucoup de petits logements loués',
      body: 'Le 5e compte une forte proportion de studios et de deux-pièces loués, avec des portes palières minces et des serrures d’origine. Le remplacement du cylindre, plutôt que de la serrure, est le geste le plus fréquent entre deux locations, et le moins coûteux pour le bailleur.',
    },
  ],
  'paris-6': [
    {
      title: 'Paliers de standing et exigence de finition',
      body: 'Autour de Saint-Germain-des-Prés et du Luxembourg, les paliers sont souvent en pierre ou en marbre et les portes en bois verni. Un blindage y est possible, mais l’habillage côté palier doit être aussi soigné que la porte d’origine : c’est ce poste de finition qui fait la différence sur le devis.',
    },
    {
      title: 'Hôtels particuliers et portes hautes',
      body: 'Quelques immeubles du 6e conservent des portes de plus de trois mètres, avec des serrures anciennes à plusieurs pênes. Ces portes demandent des pièces sur mesure et un réglage sur place : elles ne se traitent pas en pose standard, et le relevé se fait obligatoirement sur site.',
    },
  ],
  'paris-7': [
    {
      title: 'Locaux d’activité mêlés aux logements',
      body: 'Entre les Invalides, l’École militaire et le Gros-Caillou, des cabinets, sièges d’associations et commerces occupent des plateaux entiers d’immeubles d’habitation. Ces locaux ont leurs propres contraintes d’accès : cylindres à changer au départ d’un salarié, organigrammes pour plusieurs portes, accès en dehors des heures de bureau.',
    },
    {
      title: 'Grandes façades, portes imposantes',
      body: 'Les immeubles haussmanniens du 7e alignent des portes de hall hautes et lourdes, souvent équipées d’une serrure de sûreté. Sur ces portes, une intervention sur le vantail commence par vérifier l’alignement du bâti : une porte qui frotte finit toujours par user la serrure.',
    },
  ],
  'paris-8': [
    {
      title: 'Bureaux, commerces et accès contrôlé',
      body: 'Autour des Champs-Élysées, de la Madeleine et du quartier Europe, beaucoup d’adresses sont des bureaux ou des commerces avec accueil en rez-de-chaussée. Un changement de cylindre s’y programme souvent hors heures d’ouverture, et la remise des clés doit être tracée pour les salariés comme pour les prestataires.',
    },
    {
      title: 'Pied-à-terre inoccupés',
      body: 'Le 8e compte de nombreux logements occupés une partie de l’année seulement. Une porte qui reste fermée des mois se bloque plus facilement : cylindre sec, gâche encrassée, serrure qui grippe. Un entretien avant chaque période d’occupation coûte moins cher qu’une ouverture en urgence.',
    },
  ],
  'paris-9': [
    {
      title: 'Immeubles anciens sans gardien',
      body: 'Entre Pigalle, Saint-Georges et la rue des Martyrs, beaucoup d’immeubles n’ont plus de concierge : le hall et les caves sont accessibles à tous les occupants, et les portes de service servent d’accès secondaire. Ce sont ces portes-là qui s’usent le plus vite et qu’il faut reprendre en priorité.',
    },
    {
      title: 'Commerces en rez-de-chaussée',
      body: 'Sur les boulevards et les rues commerçantes, un même immeuble abrite souvent deux à trois commerces en rez-de-chaussée, avec des rideaux ou des serrures propres à chaque local. Une intervention doit pouvoir se faire sans empiéter sur le local voisin, ce qui suppose un créneau avant ou après l’ouverture.',
    },
  ],
  'paris-10': [
    {
      title: 'Portes de cours et passages couverts',
      body: 'Autour de la rue du Faubourg-Saint-Denis, du canal Saint-Martin et des passages, les immeubles s’organisent en cours successives. Une porte qui bloque à l’intérieur d’une cour n’est pas un accès sur rue : le diagnostic commence par repérer à quel niveau de la chaîne d’accès elle se situe.',
    },
    {
      title: 'Petites surfaces meublées',
      body: 'Le 10e est un des arrondissements où la rotation de locations meublées est la plus forte. Chaque changement d’occupant remet en jeu les clés : un cylindre à clés protégées, avec carte conservée par le bailleur, permet de gérer les départs sans changer la serrure à chaque fois.',
    },
  ],
  'paris-11': [
    {
      title: 'Immeubles de faubourg et cours d’atelier',
      body: 'Autour d’Oberkampf et du Faubourg-Saint-Antoine, les anciens ateliers d’ébénisterie ont laissé des cours profondes et des portes de service en bois. Ces accès secondaires sont souvent les plus faibles de l’immeuble, et c’est par eux que passent les effractions de cave.',
    },
    {
      title: 'Entrées multiples dans une même copropriété',
      body: 'Beaucoup de copropriétés du 11e ont plusieurs entrées sur des rues différentes, avec autant de portes de hall à gérer. Réunir ces portes sur un organigramme commun évite de multiplier les cylindres quand un prestataire ou un gardien a besoin d’accéder à l’ensemble.',
    },
  ],
  'paris-12': [
    {
      title: 'Du faubourg aux résidences récentes',
      body: 'Le 12e juxtapose des immeubles de faubourg autour de Daumesnil et un bâti beaucoup plus récent vers Bercy et les alentours de la Seine. Les portes palières y sont soit anciennes et minces, soit déjà blindées d’origine avec un cylindre standard : les deux appellent des réponses opposées.',
    },
    {
      title: 'Portes cochères pour les syndics',
      body: 'Les immeubles du faubourg conservent des portes cochères à deux vantaux, souvent dessertes de plusieurs bâtiments. Leur réglage est technique : un vantail qui affaisse déséquilibre la serrure et rend la clé dure. Ces portes se traitent avec un relevé sur place, jamais au téléphone.',
    },
  ],
  'paris-13': [
    {
      title: 'Grandes copropriétés et gestion des accès',
      body: 'Les ensembles des Olympiades, de Beaugrenelle et de Paris Rive Gauche comptent plusieurs centaines de logements, avec halls, sous-sols et locaux techniques. Y intervenir suppose de travailler avec le syndic sur un plan d’accès, pas porte par porte, sinon les cylindres se multiplient.',
    },
    {
      title: 'Tours et caves en sous-sol',
      body: 'Dans les tours du 13e, les caves et les parkings en sous-sol sont accessibles depuis des circulations communes. Une porte de cave forcée n’entraîne pas seulement un remplacement de serrure : elle oblige souvent à revoir l’accès au sous-sol entier.',
    },
  ],
  'paris-14': [
    {
      title: 'Immeubles anciens de Plaisance et Pernety',
      body: 'Autour de Plaisance et de Pernety, le bâti est ancien, souvent modeste, avec des portes palières minces et des serrures en applique fatiguées. C’est le terrain classique du blindage de porte existante : moins coûteux qu’un bloc-porte, et suffisant sur une porte en bon état.',
    },
    {
      title: 'Résidences autour de Montparnasse',
      body: 'Les résidences des années 1960-1970 autour de la gare ont des portes palières d’origine, souvent équipées d’un cylindre standard sans protection. Le remplacement du seul cylindre y apporte un gain de sécurité immédiat, sans toucher à la porte ni au palier.',
    },
  ],
  'paris-15': [
    {
      title: 'De Vaugirard à Beaugrenelle',
      body: 'Le 15e mêle immeubles anciens de Vaugirard et de Grenelle et grandes résidences collectives autour de Beaugrenelle et de Javel. Dans les résidences, la demande porte surtout sur les portes de hall, les caves et les locaux techniques ; dans le bâti ancien, sur les portes palières.',
    },
    {
      title: 'Beaucoup de logements, beaucoup de clés',
      body: 'C’est l’arrondissement le plus peuplé de Paris : les immeubles y comptent souvent plusieurs dizaines de logements par cage d’escalier. Sur ces volumes, un organigramme bien conçu évite de changer des cylindres à chaque mouvement de locataire ou de prestataire.',
    },
  ],
  'paris-16': [
    {
      title: 'Hôtels particuliers et portes de cour',
      body: 'Entre Passy, la Muette et Auteuil, les hôtels particuliers ont des portes d’entrée hautes, parfois à double vantail, avec des serrures de sûreté anciennes. Ces portes demandent un relevé complet : épaisseur, axe de clé, nombre de pênes, état du bâti.',
    },
    {
      title: 'Discrétion et respect du palier',
      body: 'Dans les immeubles de standing du 16e, la contrainte la plus fréquente n’est pas technique mais esthétique : le blindage doit rester invisible depuis le palier et conserver le dessin de la porte. Cela oriente vers un renfort à l’intérieur du vantail plutôt qu’un habillage rapporté.',
    },
  ],
  'paris-17': [
    {
      title: 'Des Ternes aux Épinettes',
      body: 'Le 17e est coupé en deux : immeubles haussmanniens autour des Ternes et de Wagram, bâti de faubourg plus modeste vers les Épinettes et les Batignolles. Les portes palières n’y ont ni la même épaisseur ni le même niveau de protection d’origine, et le devis change en conséquence.',
    },
    {
      title: 'Commerces de quartier',
      body: 'Les rues commerçantes du 17e alignent des locaux étroits avec rideau métallique et serrure propre. Une intervention sur ces serrures se cale avant l’ouverture ou après la fermeture, pour ne pas bloquer l’accès au commerce.',
    },
  ],
  'paris-18': [
    {
      title: 'Butte Montmartre et rues en escalier',
      body: 'Sur la butte, les rues sont étroites, parfois en escalier, et le stationnement est très contraint. L’accès à pied avec l’outillage fait partie du calcul, surtout pour une pose de porte blindée ou un bloc-porte qui se transporte à deux.',
    },
    {
      title: 'Petits logements, portes peu résistantes',
      body: 'Le 18e cumule une forte proportion de petits logements et un bâti ancien aux portes palières minces, souvent avec une serrure en applique d’origine. Le blindage de la porte existante, ou au minimum un cylindre de haute sécurité, y est le geste le plus rentable.',
    },
  ],
  'paris-19': [
    {
      title: 'Mouzaïa et villas',
      body: 'Les villas de la Mouzaïa et des environs forment un bâti de petites maisons en meulière, avec jardin de devant et porte d’entrée sur sentier privé. Ce sont des portes de maison, plus exposées qu’une porte palière : plusieurs accès et une baie en rez-de-chaussée à traiter ensemble.',
    },
    {
      title: 'Caves et sous-sols des immeubles anciens',
      body: 'Les immeubles anciens du 19e ont des caves accessibles depuis une cour, avec des portes en bois souvent oubliées. Ce sont les accès les plus visés : une serrure robuste et une porte correctement close y pèsent plus lourd qu’un équipement sophistiqué en partie haute.',
    },
  ],
  'paris-20': [
    {
      title: 'Villas et rues en impasse',
      body: 'Autour de Saint-Blaise et de la Campagne à Paris, des villas et impasses desservent des maisons individuelles. Ces accès privés changent la donne : la porte à sécuriser n’est pas seulement celle du logement, mais aussi celle de la voie, parfois propriété d’une association syndicale.',
    },
    {
      title: 'Parties communes des résidences',
      body: 'Les résidences collectives du 20e confient souvent au bailleur ou au syndic la gestion des accès : halls, caves, locaux poubelles et vélos. Un compte-rendu photo après intervention et un plan de clés à jour évitent les mauvaises surprises lors du changement de gardien ou de prestataire.',
    },
  ],
  versailles: [
    {
      title: 'Centre historique et rues étroites',
      body: 'Autour du château et du quartier Notre-Dame, les rues sont étroites et le stationnement payant et rare. Les interventions se programment avec un point de dépose précis : c’est le cas typique où le portage de l’outillage pèse plus lourd que la pose elle-même.',
    },
    {
      title: 'Hôtels particuliers et portes de cour',
      body: 'Versailles compte de nombreux hôtels particuliers et immeubles de rapport anciens, avec des portes cochères ouvrant sur des cours partagées. Ces portes hautes à deux vantaux demandent un réglage des paumelles autant qu’une serrure : un vantail qui retombe dérègle tout l’ensemble.',
    },
  ],
  'boulogne-billancourt': [
    {
      title: 'Trois bâti différents dans une même ville',
      body: 'Les immeubles des années 1930, hérités de l’histoire industrielle, côtoient des résidences récentes en bord de Seine et des hôtels particuliers au nord. Les portes palières n’y ont ni la même épaisseur ni le même niveau de protection d’origine : le diagnostic se fait porte par porte, pas à l’échelle de la ville.',
    },
    {
      title: 'Densité et stationnement',
      body: 'C’est la commune la plus peuplée du département : le stationnement y est payant et contraint, en particulier autour des axes de tramway. Nos créneaux privilégient le matin et le début d’après-midi, quand la rotation des places est la plus favorable.',
    },
  ],
  'saint-denis': [
    {
      title: 'Résidentialisation et gestion des clés',
      body: 'Sur la Plaine, les résidences de bailleurs et les copropriétés neuves ont fait l’objet d’opérations de résidentialisation, avec halls contrôlés, locaux techniques et parkings en sous-sol. Ces opérations déplacent la demande : moins de portes de hall ouvertes, plus de cylindres à organigramme et de remises de clés tracées.',
    },
    {
      title: 'Centre ancien sans gardien',
      body: 'Dans le centre historique, beaucoup d’immeubles n’ont pas de gardien et les portes de cave ou de local poubelle restent accessibles depuis la cour. Ce sont ces accès secondaires qui s’usent le plus vite, et sur lesquels une intervention doit commencer.',
    },
  ],
  argenteuil: [
    {
      title: 'Pavillonnaire et grands ensembles',
      body: 'La ville oppose un habitat pavillonnaire étendu à de grands ensembles de part et d’autre de la Seine et de la voie ferrée. Sur le pavillonnaire, une maison a plusieurs accès — porte d’entrée, garage communicant, porte de jardin — et le point faible est presque toujours le même : la porte de service.',
    },
    {
      title: 'Parties communes et bailleurs',
      body: 'Pour les bailleurs sociaux et les copropriétés des quartiers réhabilités, la demande porte sur les portes de hall, de caves et de locaux techniques, avec des remises de clés fréquentes. Un plan de clés à jour évite de changer des cylindres à chaque rotation de personnel.',
    },
  ],
  montreuil: [
    {
      title: 'Bas Montreuil et murs à pêches',
      body: 'Le bas Montreuil est un ancien tissu d’ateliers et de maisons ouvrières, souvent transformé en lofts et en locaux d’activité. Les portes y sont hétérogènes : portes de rue en bois, portes de cour, accès sur passage. Chaque intervention commence par un relevé de la chaîne d’accès.',
    },
    {
      title: 'Grands ensembles et copropriétés dégradées',
      body: 'Certains secteurs de la ville ont fait l’objet de programmes de renouvellement urbain. Les copropriétés y gèrent des halls, des sous-sols et des portes techniques pour plusieurs centaines de logements : la logique de plan d’accès global l’emporte sur la porte isolée.',
    },
  ],
  nanterre: [
    {
      title: 'Entre préfecture, université et quartiers d’habitat',
      body: 'Nanterre mêle un centre administratif et universitaire, des quartiers d’habitat collectif et des zones d’activité. Les locaux professionnels y ont leurs propres contraintes : cylindres à changer au départ d’un salarié, organigrammes, accès en dehors des heures d’ouverture.',
    },
    {
      title: 'Réhabilitations et accès reconfigurés',
      body: 'Les réhabilitations de quartiers ont souvent reconfiguré les entrées d’immeuble, avec de nouveaux halls, digicodes et locaux vélos. Sur ces immeubles, le plan de clés fourni à l’origine n’est plus à jour : un relevé sur place est indispensable avant toute commande de cylindre.',
    },
  ],
  creteil: [
    {
      title: 'Du lac aux quartiers d’habitat collectif',
      body: 'Entre le lac, le Mont-Mesly et les quartiers d’habitat collectif, le bâti est très varié. Les résidences des années 1970 ont des portes palières d’origine avec cylindre standard : le remplacement du seul cylindre y apporte un gain immédiat sans toucher à la porte.',
    },
    {
      title: 'Copropriétés de grande taille',
      body: 'Plusieurs copropriétés de la ville dépassent la centaine de logements par bâtiment. Y intervenir suppose de travailler avec le syndic sur un plan d’accès unique pour les halls, caves et locaux techniques, plutôt que de traiter les portes une par une.',
    },
  ],
  'vitry-sur-seine': [
    {
      title: 'Bords de Seine et coteaux',
      body: 'La ville descend vers la Seine depuis un coteau pavillonnaire. Les rues en pente du haut de Vitry compliquent le stationnement et le portage : une pose de porte blindée s’y prévoit à deux, avec un créneau plus large.',
    },
    {
      title: 'Renouvellement urbain et bailleurs',
      body: 'Les quartiers concernés par le renouvellement urbain associent logements sociaux et copropriétés. La demande y est surtout collective : portes de hall, locaux techniques, serrures robustes résistant à un usage intensif, avec des remises de clés fréquentes.',
    },
  ],
  colombes: [
    {
      title: 'Pavillonnaire et résidences côte à côte',
      body: 'Colombes juxtapose un habitat pavillonnaire ancien et des résidences collectives le long des axes et du tramway. Le pavillonnaire demande des solutions de porte d’entrée, les résidences des cylindres et des organigrammes : deux métiers dans la même commune.',
    },
    {
      title: 'Travaux en limite de propriété',
      body: 'Sur les maisons en mitoyenneté, une porte d’entrée forcée ou à blinder touche parfois le mur partagé avec le voisin. Sur ces configurations, l’intervention se limite au vantail et au bâti de la porte pour ne pas engager de travaux sur la structure voisine.',
    },
  ],
  'asnieres-sur-seine': [
    {
      title: 'Centre ancien et bords de Seine',
      body: 'Le centre ancien d’Asnières conserve des immeubles de faubourg aux portes palières minces, tandis que les bords de Seine et les boulevards alignent des résidences plus récentes. Les premières se blinderont, les secondes demanderont plutôt un cylindre de haute sécurité.',
    },
    {
      title: 'Immeubles sans ascenseur',
      body: 'Dans l’ancien, beaucoup d’immeubles n’ont pas d’ascenseur et les cages d’escalier sont étroites. Le transport d’un bloc-porte ou d’une porte blindée se vérifie avant la commande : un escalier trop court oblige à adapter le mode de livraison ou à choisir un autre modèle.',
    },
  ],
  'aulnay-sous-bois': [
    {
      title: 'Trois ensembles, trois logiques',
      body: 'Le pavillonnaire occupe une large part de la ville, à côté d’ensembles d’habitat collectif nommés et identifiés par les habitants. Le pavillonnaire appelle des portes d’entrée et de garage ; les ensembles appellent halls, caves et locaux techniques, avec une gestion par plan de clés confiée au bailleur.',
    },
    {
      title: 'Portes de hall fortement sollicitées',
      body: 'Dans les ensembles collectifs, la porte de hall subit un passage quotidien de plusieurs centaines de personnes : ferme-porte fatigué, serrure qui force, gâche usée. Une serrure adaptée à un usage intensif dure plus longtemps qu’un modèle standard remplacé tous les deux ans.',
    },
  ],
  'rueil-malmaison': [
    {
      title: 'Centre ancien et hameaux',
      body: 'Rueil associe un centre ancien autour de l’église, des quartiers de résidences collectives et des hameaux pavillonnaires en hauteur. Les contraintes d’accès changent du tout au tout entre ces secteurs : rues étroites et stationnement payant en centre, voies en pente et absence de trottoir dans les hameaux.',
    },
    {
      title: 'Locaux d’activité et sièges',
      body: 'Plusieurs zones d’activité accueillent des sièges et des bureaux. Les demandes y concernent les cylindres à changer au départ d’un collaborateur, les organigrammes pour plusieurs portes et les accès de locaux techniques, souvent à programmer hors horaires de bureau.',
    },
  ],
  'champigny-sur-marne': [
    {
      title: 'Bords de Marne et coteau',
      body: 'La ville s’étage entre les bords de Marne, un centre ancien et un coteau où se concentrent de grands ensembles. Sur le coteau, les résidences collectives gèrent halls, caves et parkings en sous-sol ; la demande est structurellement collective, portée par les bailleurs.',
    },
    {
      title: 'Bords de Marne et pavillons',
      body: 'Les quartiers pavillonnaires en bord de Marne ont des portes d’entrée exposées, souvent avec un accès jardin à l’arrière. Ce sont des configurations à plusieurs points faibles : nous sécurisons d’abord le plus accessible, pas forcément le plus visible.',
    },
  ],
  'saint-maur-des-fosses': [
    {
      title: 'Une ville de pavillons et de villas',
      body: 'Saint-Maur est largement pavillonnaire, avec des villas en bord de Marne et des lotissements anciens. L’essentiel des demandes porte donc sur des portes d’entrée de maison, plus exposées qu’une porte palière : plusieurs accès et parfois une porte de jardin à traiter ensemble.',
    },
    {
      title: 'Portails, clôtures et accès au jardin',
      body: 'Sur ces maisons, la chaîne d’accès commence souvent au portail et non à la porte. Un portail électrique en panne ou un portillon sans serrure correcte annule l’effet d’une bonne porte blindée : nous regardons l’ensemble avant de proposer.',
    },
  ],
  'evry-courcouronnes': [
    {
      title: 'Ville nouvelle, copropriétés des années 1970-1980',
      body: 'Le bâti d’Évry-Courcouronnes est majoritairement issu de la ville nouvelle : grands ensembles, copropriétés et maisons de ville construits sur une même période. Les portes palières y sont d’origine, avec des cylindres standard jamais remplacés : le gain le plus rapide est là.',
    },
    {
      title: 'Chemins piétons et maillage d’accès',
      body: 'La ville nouvelle est organisée par des chemins piétons et des places qui relient les groupes d’immeubles. Un même ensemble peut donc avoir plusieurs entrées sans adresse en façade : pour une intervention, l’identification précise du bâtiment et de l’accès se fait avant le rendez-vous.',
    },
  ],
  cergy: [
    {
      title: 'Axes piétons et entrées multiples',
      body: 'Cergy est structurée par des axes piétons et des esplanades qui desservent les immeubles en profondeur. Beaucoup de bâtiments ont une entrée côté dalle et une autre côté rue : il faut savoir laquelle est concernée avant de se déplacer.',
    },
    {
      title: 'Copropriétés et résidences étudiantes',
      body: 'La ville accueille des résidences étudiantes et de petites surfaces locatives, avec une rotation élevée. Sur ces logements, le remplacement du cylindre entre deux occupants est le geste standard, et un cylindre à clés protégées évite les changements répétés.',
    },
  ],
  sartrouville: [
    {
      title: 'Bords de Seine et centre',
      body: 'Sartrouville associe un centre dense en bord de Seine, un habitat collectif important et des quartiers pavillonnaires plus au nord. Les interventions en centre se heurtent au stationnement ; en secteur pavillonnaire, c’est la longueur de la chaîne d’accès qui change le temps de travail.',
    },
    {
      title: 'Caves et sous-sols inondables',
      body: 'En bord de Seine, certaines caves et certains sous-sols ont subi des épisodes d’humidité. Les serrures y grippent et les portes en bois gonflent : un entretien régulier coûte moins cher qu’un remplacement de porte de cave après gonflement.',
    },
  ],
  'levallois-perret': [
    {
      title: 'Densité et petits logements',
      body: 'Levallois est l’une des communes les plus denses d’Europe : immeubles de rapport du début du XXe siècle, bureaux et résidences récentes se partagent un territoire étroit. Les petits logements y sont nombreux, avec des portes palières minces où le blindage de la porte existante est le geste le plus adapté.',
    },
    {
      title: 'Bureaux et locaux professionnels',
      body: 'Une part importante des surfaces est tertiaire. Les demandes y sont différentes de celles des logements : cylindres et organigrammes pour gérer les accès de plusieurs portes, remises de clés tracées, interventions programmées hors horaires de bureau.',
    },
  ],
  clichy: [
    {
      title: 'Ancien et récent imbriqués',
      body: 'Clichy mêle un bâti ancien dense autour du centre, des opérations récentes en bord de Seine et des axes très fréquentés. Les portes palières anciennes y sont souvent en applique, avec des serrures fatiguées dont les pièces se remplacent plutôt que la serrure entière.',
    },
    {
      title: 'Rues étroites et double file',
      body: 'Dans les rues anciennes du centre, le stationnement se fait en double file et les trottoirs sont étroits. Nos créneaux d’intervention évitent les heures de pointe scolaire et les périodes de marché, où l’accès devient difficile.',
    },
  ],
  'issy-les-moulineaux': [
    {
      title: 'Du fort aux résidences récentes',
      body: 'Issy combine un centre ancien, des résidences récentes issues des anciennes emprises militaires et industrielles, et des quartiers de bureaux. Les immeubles neufs sont souvent équipés d’un cylindre standard malgré une porte de qualité : c’est le point à remplacer en priorité.',
    },
    {
      title: 'Accès sous-sol et parkings',
      body: 'Beaucoup de résidences récentes ont leurs caves et parkings en sous-sol, accessibles par une porte commune. Une serrure de sous-sol partagée par plusieurs centaines de lots se gère avec un organigramme, pas avec une clé unique recopiée pour tous.',
    },
  ],
};
