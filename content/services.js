// ============================================================
// Code A-Z — contenu des pages de services
// Une entrée = une page services/<slug>.html (générée par scripts/build-services.js).
// Les prix, les étapes et une partie des questions viennent de tarifs.html et a-propos.html :
// ils ne sont pas recopiés ici. {min} = premier prix de la grille de tarifs.html.
// problems = [la situation du client, ce qu'elle lui coûte].
// ============================================================
module.exports = [
  {
    slug: 'creation-site-web',
    nav: 'Création de site web',
    metaTitle: 'Création de site web à Abidjan : prix et délais — Code A-Z',
    metaDescription: "Création de site web à Abidjan pour artisans, restaurants, cabinets, écoles et hôtels. À partir de {min} FCFA, domaine et hébergement inclus la première année.",
    h1: 'Le site web qui fait de vous le choix <em>évident</em>',
    lede: "Vos clients comparent avant d'appeler. Nous créons des sites qui mettent fin à l'hésitation : on comprend ce que vous faites, on vous fait confiance, on vous écrit. C'est notre spécialité, et nous la maîtrisons.",
    facts: [['À partir de {min} FCFA', 'domaine et hébergement inclus la première année'], ['5 à 10 jours ouvrés', 'pour un site simple, après validation du devis'], ['Il vous appartient', 'le site, le nom de domaine et les contenus']],
    visual: { type: 'browser', main: 'in-staff-deco', second: 'residence-ebene' },
    problemTitle: "Ce que vous perdez sans site clair",
    problems: [
      ["On vous demande sans cesse vos prix, vos horaires, votre adresse.", "Pendant que vous répondez, vous ne travaillez pas. Et celui qui n'ose pas demander ne vient pas."],
      ["Vous n'avez qu'une page Facebook.", "Vos informations disparaissent sous les nouvelles publications. Un client pressé ne remonte pas trois mois en arrière pour trouver un prix."],
      ["Un client hésite entre vous et un concurrent.", "L'autre montre ses prix et ses photos sur un site clair. À qualité égale, c'est lui qui rassure."],
      ["Votre site s'affiche mal sur téléphone.", "Le visiteur ne vous écrit pas pour s'en plaindre. Il ferme la page et passe au suivant."]
    ],
    gainTitle: "Avec un site signé Code A-Z, voici ce qui change",
    gains: [
      ['Il répond à votre place', "Vos services, vos prix, vos photos et vos horaires sont au même endroit, consultables à toute heure."],
      ['Il amène la conversation', "Un bouton WhatsApp permet à vos clients de vous écrire en un clic, sans chercher votre numéro."],
      ['Il se lit partout', "Il s'affiche correctement sur téléphone, tablette et ordinateur."],
      ['Il est préparé pour Google', "Ses pages sont construites pour que Google comprenne ce que vous proposez et où vous êtes."],
      ['Il parle comme vous', "Les textes sont écrits avec vous, à partir de votre activité. Pas de contenu copié-collé."],
      ['Vous en gardez la main', "Une séance de prise en main vous apprend à changer vous-même un texte ou une image."]
    ],
    projectsTitle: 'Jugez-nous sur pièces',
    projects: ['in-staff-deco', 'cabinet-kouadio', 'residence-ebene'],
    pricing: 'web',
    pricingTitle: 'Combien coûte votre site ?',
    pricingIntro: "Trois formules, selon la place que le site doit prendre dans votre activité.",
    planMessage: "Bonjour, la formule {plan} pour un site web m'intéresse. Mon activité : ",
    homeFaq: ['Combien de temps prend un projet ?', 'Le site est-il vraiment à moi ?', "Puis-je modifier le site moi-même après la livraison ?", "Dois-je tout payer d'avance ?", 'Que se passe-t-il si je ne suis pas satisfait ?'],
    faq: [["Que se passe-t-il après la première année ?", "Le nom de domaine et l'hébergement sont inclus la première année. Ensuite, vous gérez leur renouvellement vous-même ou vous nous le confiez : dans ce cas, il est facturé à part."]],
    message: "Bonjour, je souhaite créer un site web pour mon activité : ",
    ctaTitle: "Votre concurrent a un site. Le vôtre sera meilleur.",
    ctaText: "Dites-nous ce que vous faites et ce que vos clients vous demandent le plus souvent. Vous recevez un devis gratuit sous 24 à 48 h."
  },
  {
    slug: 'application-sur-mesure',
    nav: 'Application et outil sur mesure',
    metaTitle: "Création d'application et d'outil de gestion à Abidjan — Code A-Z",
    metaDescription: "Application mobile, outil de gestion, réservations, commandes ou suivi des clients : un outil construit pour votre activité, à Abidjan. À partir de {min} FCFA.",
    h1: "L'outil qui remplace vos cahiers et vos <em>tableurs</em>",
    lede: "Ce qui est noté dans un cahier peut s'oublier, se perdre ou partir avec un employé. Nous construisons l'outil qui garde tout au même endroit, taillé pour votre façon de travailler. Les projets complexes ne nous font pas peur : c'est là que nous donnons notre meilleur.",
    facts: [['À partir de {min} FCFA', 'pour une première version utilisable'], ['Une version à tester', 'avec les fonctions essentielles, avant d\'investir plus'], ['Tous les écrans', 'téléphone, tablette et ordinateur']],
    visual: { type: 'browser', main: 'keva', second: 'budget-flow' },
    problemTitle: "Ce que le désordre vous coûte",
    problems: [
      ["Vos commandes arrivent par WhatsApp, par téléphone et sur papier.", "Une seule commande oubliée, et c'est une vente perdue. Parfois le client aussi."],
      ["Pour savoir où en est un client, il faut appeler trois personnes.", "Le client attend, votre équipe s'interrompt, et personne n'est sûr de la réponse."],
      ["Une seule personne sait se servir de votre tableur.", "Le jour où elle est absente ou s'en va, toute l'activité ralentit."],
      ["Vous avez une idée d'application, mais vous avez peur de mal investir.", "Tant que personne ne peut l'essayer, vous ne savez pas si elle vaut votre argent."]
    ],
    gainTitle: "Avec votre outil, voici ce qui change",
    gains: [
      ['Suivre les commandes et réservations', "Chaque demande est enregistrée au même endroit, avec son état d'avancement."],
      ['Garder la mémoire de vos clients', "Leurs informations et leur historique restent accessibles, même quand un employé s'en va."],
      ['Donner un accès à chacun', "Chaque utilisateur a son compte et son espace personnel."],
      ['Vous montrer où vous en êtes', "Un tableau de bord réunit les informations utiles à votre activité."],
      ['Se relier à vos autres outils', "Paiement en ligne, intelligence artificielle ou service externe, selon votre projet."],
      ['Être compris par votre équipe', "Une formation est prévue, pour que l'outil serve vraiment au quotidien."]
    ],
    projectsTitle: 'Ce que nous savons construire',
    projects: ['keva', 'budget-flow', 'the-index'],
    pricing: 'app',
    pricingTitle: 'Combien coûte votre application ?',
    pricingIntro: "Le prix dépend surtout du nombre de fonctions. Commencer petit est souvent le meilleur choix.",
    planMessage: "Bonjour, la formule {plan} pour une application m'intéresse. Mon idée : ",
    steps: [
      ['On échange', "Vous nous montrez comment vous travaillez aujourd'hui. C'est gratuit et sans engagement."],
      ['On cadre le besoin', "Nous séparons l'essentiel de ce qui peut attendre, puis vous recevez un devis détaillé."],
      ['On construit, vous validez', "Vous voyez l'outil avancer et vous donnez votre avis à chaque étape."],
      ['Mise en service et formation', "L'outil est en ligne, et nous vous apprenons à l'utiliser."],
      ['On reste à vos côtés', "Nous restons disponibles pendant toute la période de suivi prévue dans votre formule."]
    ],
    homeFaq: ['Combien de temps prend un projet ?', "Dois-je tout payer d'avance ?", "Travaillez-vous avec des clients hors de Côte d'Ivoire ?"],
    faq: [
      ["Faut-il une application mobile ou un site suffit-il ?", "Cela dépend de l'usage. Si vos clients viennent surtout s'informer, un site suffit souvent. Si vous gérez des comptes, des commandes ou des données chaque jour, une application se justifie. Nous vous le disons dès le premier échange, qui est gratuit."],
      ["Pouvez-vous la publier sur Google Play et l'App Store ?", "Oui. L'ouverture et la préparation de vos comptes développeurs sont un service à part, avec ses propres prix. Les comptes sont ouverts à votre nom."]
    ],
    related: 'publication-google-play-app-store',
    message: "Bonjour, je souhaite créer une application ou un outil pour gérer : ",
    ctaTitle: 'Montrez-nous le problème. Nous construisons la solution.',
    ctaText: "Une photo de votre cahier ou de votre tableur suffit pour commencer. Le premier échange est gratuit."
  },
  {
    slug: 'logo-identite-visuelle',
    nav: 'Logo et image de marque',
    metaTitle: 'Création de logo et identité visuelle à Abidjan — Code A-Z',
    metaDescription: "Logo, flyer, affiche, emballage et image de marque complète à Abidjan. À partir de {min} FCFA, avec des fichiers prêts pour l'impression et le web.",
    h1: "Une image qu'on n'<em>oublie</em> pas",
    lede: "Avant d'essayer votre produit, on regarde votre enseigne, votre emballage, votre photo de profil. Si l'image fait douter, le client s'arrête là. Nous dessinons des marques qui ont de l'allure et qui se tiennent, de l'enseigne à l'étiquette.",
    facts: [['À partir de {min} FCFA', 'pour un visuel simple'], ['Web et impression', 'des fichiers prêts à l\'emploi'], ['Plusieurs idées', 'proposées avec l\'offre Identité de base']],
    visual: { type: 'collage', items: ['logos', 'packaging', 'flyers'] },
    problemTitle: "On vous juge avant de vous connaître",
    problems: [
      ["Votre logo devient flou dès qu'on l'imprime en grand.", "Votre enseigne se voit tous les jours. Floue, elle fait douter du sérieux de toute la maison."],
      ["Vos couleurs changent de l'enseigne au flyer, puis à la page Facebook.", "Celui qui a gardé votre flyer ne vous reconnaît pas devant votre boutique. Vous avez payé l'impression pour rien."],
      ["Vous lancez une marque et vous n'avez encore rien à montrer.", "Un nom seul se retient mal. On vous oublie dès la fin de la conversation."],
      ["Vos produits sont bons, mais leur emballage ne le dit pas.", "En rayon, personne ne peut goûter. On prend celui qui a l'air meilleur."]
    ],
    gainTitle: "Ce que nous créons pour qu'on vous choisisse",
    gains: [
      ['Votre logo', "Avec ses versions de couleurs, pour les fonds clairs comme pour les fonds sombres."],
      ['Vos flyers et affiches', "Pour une promotion, un lancement ou un événement, de l'A4 au grand format."],
      ['Vos emballages', "Une étiquette, une boîte ou un sac qui prolonge votre marque jusqu'au produit."],
      ['Vos réseaux sociaux', "Photos de profil, couvertures et bannières aux bons formats."],
      ['Vos objets', "T-shirts, casquettes, tasses ou porte-clés à votre image."],
      ["Vos règles d'utilisation", "Couleurs, polices et bons usages, pour que votre image reste la même partout."]
    ],
    projectsTitle: 'Jugez-nous sur pièces',
    projects: ['logos', 'packaging', 'affiches'],
    pricing: 'design',
    pricingTitle: 'Combien coûte votre visuel ?',
    pricingIntro: "D'un simple flyer à une image de marque complète.",
    planMessage: "Bonjour, l'offre « {plan} » m'intéresse. Mon activité : ",
    steps: [
      ['On échange', "Vous nous parlez de votre activité, de vos clients et de ce que vous aimez. C'est gratuit."],
      ['Vous recevez un devis', "Un prix clair, selon le support et la complexité."],
      ['On dessine', "Nous vous présentons une ou plusieurs idées, selon l'offre choisie."],
      ['Vous ajustez', "Vous donnez votre avis, et nous faisons les modifications prévues dans votre offre."],
      ['Vous recevez vos fichiers', "Ils sont prêts à être imprimés ou publiés."]
    ],
    homeFaq: ["Dois-je tout payer d'avance ?", "Travaillez-vous avec des clients hors de Côte d'Ivoire ?"],
    faq: [
      ["Combien de modifications sont incluses ?", "Un visuel simple comprend 1 à 2 modifications. Pour une identité de marque complète, elles sont précisées dans votre devis."],
      ["Pourquoi certains prix ont-ils un « + » ?", "Un logo, une affiche et un emballage ne demandent pas le même travail. Le montant affiché est un point de départ : votre demande est chiffrée précisément avant de commencer."],
      ["Pouvez-vous reprendre mon logo actuel ?", "Oui. Envoyez-nous le meilleur fichier que vous avez, même une photo. Nous vous disons s'il vaut mieux le nettoyer ou le redessiner."]
    ],
    message: "Bonjour, je souhaite un logo ou un visuel pour mon activité : ",
    ctaTitle: 'Donnez à votre marque l\'image qu\'elle mérite',
    ctaText: "Envoyez votre logo actuel, une photo de votre produit ou simplement le nom de votre entreprise."
  },
  {
    slug: 'referencement-google',
    nav: 'Être trouvé sur Google',
    metaTitle: 'Référencement Google à Abidjan : être trouvé par vos clients — Code A-Z',
    metaDescription: "Aidez vos clients à vous trouver sur Google : pages claires, site rapide, contenus utiles et statistiques. Référencement naturel à Abidjan, devis gratuit.",
    h1: 'Être là quand vos clients <em>cherchent</em>',
    lede: "Quelqu'un tape votre métier et votre ville sur Google. Il a besoin de vous maintenant. S'il ne vous voit pas, il appelle un concurrent, et vous ne le saurez jamais. Nous savons ce que Google attend d'un site, et nous le faisons dans les règles, sans raccourci.",
    facts: [['Inclus dans chaque site', 'une préparation pour Google dès la formule Starter'], ['Poussé en Business', 'avec un blog et des statistiques de visites'], ['Site existant', 'sur devis, après un regard sur votre site']],
    visual: { type: 'search' },
    problemTitle: "Ce que vous perdez en restant invisible",
    problems: [
      ["On ne trouve votre site qu'en tapant son nom exact.", "Seuls ceux qui vous connaissent déjà arrivent chez vous. Les nouveaux clients ignorent que vous existez."],
      ["Vos concurrents apparaissent sur Google, pas vous.", "Celui qui cherche a déjà un besoin. Il contacte ceux qu'il voit."],
      ["Vous payez de la publicité pour être vu.", "Dès que vous coupez le budget, les demandes s'arrêtent. Il faut repayer pour réapparaître."],
      ["Vous ne savez pas combien de personnes visitent votre site.", "Vous dépensez sans savoir ce qui vous amène des clients."]
    ],
    gainTitle: "Ce que nous faisons pour vous rendre visible",
    gains: [
      ['Les mots de vos clients', "Nous partons de ce que les gens cherchent vraiment, pas du vocabulaire de votre métier."],
      ['Une page par sujet', "Chaque service important a sa place, avec un titre et une description clairs."],
      ['La vitesse du site', "Un site lent fait fuir les visiteurs. Nous allégeons les images et les pages."],
      ['Votre ville et votre activité', "Google doit comprendre où vous êtes et qui vous servez."],
      ['Des contenus utiles', "Un blog répond aux questions que vos futurs clients se posent avant d'acheter."],
      ['Des chiffres pour décider', "Des statistiques montrent combien de personnes vous visitent et ce qu'elles regardent."]
    ],
    noteTitle: 'Ce que nous ne promettons pas',
    note: "Personne ne peut garantir la première place sur Google, car Google décide seul de son classement. Le référencement demande aussi du temps : les résultats arrivent progressivement et dépendent de vos concurrents. Méfiez-vous des promesses rapides.",
    pricing: 'seo',
    pricingTitle: 'Combien coûte le référencement ?',
    pricingIntro: "Si nous créons votre site, il est déjà compris. Si votre site existe, nous le regardons avant de donner un prix.",
    steps: [
      ['On échange', "Vous nous dites ce que vous vendez, à qui et dans quelle ville. C'est gratuit."],
      ['On regarde votre site', "Nous relevons ce qui bloque : vitesse, titres, pages manquantes, textes trop vagues."],
      ['Vous recevez un devis', "Il liste les améliorations, poste par poste, sous 24 à 48 h."],
      ['On corrige et on complète', "Vous validez les textes et les pages avant leur mise en ligne."],
      ['On mesure', "Les statistiques de visites montrent ce qui progresse et ce qu'il faut ajuster."]
    ],
    homeFaq: ["Dois-je tout payer d'avance ?"],
    faq: [
      ["En combien de temps verrai-je des résultats ?", "Cela dépend de votre métier, de votre ville et de vos concurrents. Il faut souvent compter plusieurs mois. Nous préférons vous le dire avant de commencer."],
      ["Quelle différence avec la publicité Google ?", "La publicité vous rend visible tant que vous payez. Le référencement naturel améliore votre site : il est plus lent, mais vous ne payez pas chaque clic."],
      ["Mon site a été fait par quelqu'un d'autre. Pouvez-vous intervenir ?", "Oui, si vous avez les accès nécessaires pour le modifier. Nous regardons d'abord le site, puis nous vous disons s'il vaut mieux l'améliorer ou le refaire."]
    ],
    posts: ['pourquoi-un-site-lent-vous-coute-des-clients', 'optimiser-site-web-reponses-chatgpt-gemini'],
    message: "Bonjour, je souhaite être mieux trouvé sur Google. Mon site ou mon activité : ",
    ctaTitle: 'Vos clients cherchent. Montrez-vous.',
    ctaText: "Pas encore de site ? Dites-nous votre métier et votre ville. Nous vous répondons avec un premier avis, gratuit."
  },
  {
    slug: 'publication-google-play-app-store',
    nav: "Publication sur Google Play et l'App Store",
    metaTitle: "Ouvrir un compte Google Play Console ou Apple Developer — Code A-Z",
    metaDescription: "Accompagnement pour ouvrir votre compte Google Play Console ou Apple Developer, à votre nom, et préparer la publication de votre application. Dès {min} FCFA.",
    h1: "Votre application sur les stores, <em>à votre nom</em>",
    lede: "Une application que personne ne peut installer ne rapporte rien. Google et Apple vérifient votre identité, votre entreprise et votre dossier : nous connaissons le parcours, ses pièges et ses exigences, et nous vous guidons d'un bout à l'autre.",
    facts: [['À partir de {min} FCFA', 'hors frais officiels de Google et d\'Apple'], ['Votre compte', 'vous restez propriétaire de l\'application et des revenus'], ['Aucun mot de passe', 'nous ne vous le demandons jamais']],
    visual: { type: 'stores' },
    problemTitle: "Ce que chaque semaine d'attente vous coûte",
    problems: [
      ["Votre application est prête, mais vous ne savez pas par où commencer.", "Elle a coûté du temps et de l'argent. Tant qu'elle n'est pas publiée, elle n'a aucun utilisateur."],
      ["Vous hésitez entre un compte personnel et un compte d'entreprise.", "Ce choix change les documents demandés et la suite du parcours. Se tromper peut obliger à recommencer."],
      ["On vous parle de numéro D-U-N-S, de tests fermés et d'accords fiscaux.", "Une seule pièce manquante peut bloquer tout le dossier."],
      ["Un premier dossier a été refusé.", "Renvoyer le même dossier risque de mener au même refus. Il faut d'abord comprendre ce qui a bloqué."]
    ],
    gainTitle: "Ce que nous faisons avec vous",
    gains: [
      ['Choisir le bon compte', "Personnel ou entreprise : ce choix change les documents demandés et la suite du parcours."],
      ['Préparer votre dossier', "Nous le relisons avant l'envoi : nom qui ne correspond pas, pièce manquante, adresse incomplète."],
      ['Obtenir le D-U-N-S', "Apple demande ce numéro aux entreprises. Nous vous accompagnons dans la demande."],
      ['Configurer les accès', "Chaque membre de votre équipe reçoit le bon rôle, que vous pouvez retirer à tout moment."],
      ['Préparer les fiches', "Titre, description, catégorie et classification, avec la formule Double Store."],
      ['Expliquer les tests', "Un compte Google personnel récent doit passer par au moins 14 jours de test avec 12 testeurs réels."]
    ],
    noteTitle: 'Ce qui ne dépend pas de nous',
    note: "Apple et Google décident seuls d'ouvrir un compte et d'accepter une application. Nous préparons votre dossier avec soin, mais nous ne pouvons garantir ni l'acceptation, ni les délais.",
    pricing: 'stores',
    pricingTitle: "Combien coûte l'accompagnement ?",
    planMessage: "Bonjour, je souhaite l'offre « {plan} » pour publier mon application. Mon projet : ",
    pricingIntro: "Nos honoraires sont séparés des frais officiels, que vous payez directement à Google et à Apple.",
    steps: [
      ['On échange', "Vous nous présentez votre application et votre situation. C'est gratuit et sans engagement."],
      ['On choisit le compte', "Personnel ou entreprise, Android, iPhone ou les deux."],
      ['On prépare le dossier', "Vous réunissez vos documents, et nous les relisons avec vous."],
      ['Vous ouvrez le compte', "Vous le créez à votre nom et vous payez les frais officiels. Nous vous guidons à chaque écran."],
      ['On configure', "Rôles, accès et exigences à respecter : votre compte est prêt à recevoir l'application."]
    ],
    homeFaq: ['Le compte Google Play ou Apple sera-t-il à mon nom ?', "Les frais de Google Play et d'Apple sont-ils inclus ?", 'Combien de temps faut-il pour ouvrir ces comptes ?', 'Dois-je vous donner mes mots de passe ?', 'Que se passe-t-il si Apple ou Google refuse mon compte ou mon application ?'],
    faq: [["Je n'ai pas encore d'application. Pouvez-vous la créer ?", "Oui, c'est un service à part. Nous construisons l'application, puis nous vous accompagnons pour ouvrir vos comptes et la publier."]],
    related: 'application-sur-mesure',
    message: "Bonjour, je souhaite publier une application sur Google Play ou l'App Store. Mon projet : ",
    ctaTitle: 'Votre application mérite d\'être publiée',
    ctaText: "Dites-nous si elle est prête, en cours ou encore à l'état d'idée. Nous vous indiquons la première démarche à faire."
  }
];
