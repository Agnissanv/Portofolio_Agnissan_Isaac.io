// ============================================================
// Code A-Z — pages complètes des réalisations
// Clé = id du projet dans js/projects-data.js. Un projet présent ici a une vraie page
// projet/<id>.html (générée par scripts/build-projects.js) ; les autres gardent leur fiche.
// N'écrire que des faits vérifiés : besoin réel, choix faits, état du projet.
// ============================================================
module.exports = {
  keva: {
    metaTitle: "ShopKeva : créer une plateforme e-commerce pour l'Afrique — Code A-Z",
    metaDescription: "Comment ShopKeva permet aux commerçants d'Afrique de vendre en ligne depuis leur téléphone : le problème de départ, les choix faits et le résultat en ligne.",
    h1: "Vendre, même quand on ne peut pas <em>répondre</em>",
    lede: "Un commerçant qui vend sur WhatsApp doit donner lui-même chaque prix, chaque taille, chaque frais de livraison. S'il dort ou s'il est occupé, la vente attend. Avec ShopKeva, le client voit tout et commande seul.",
    hero: { main: 'images/projets/dev_web/keva/shopkeva-1.webp', mainAlt: "Page d'accueil de ShopKeva sur ordinateur", phone: 'images/projets/dev_web/keva/boutique-douceur.webp', phoneAlt: 'Boutique exemple créée avec ShopKeva, vue sur téléphone' },
    facts: [['Depuis un téléphone', 'le commerçant crée et gère sa boutique sans programmer'], ['0 % de commission', "l'argent des ventes va directement au vendeur"], ['22 pays annoncés', 'site en français, anglais et portugais']],
    problemTitle: 'Le problème de départ',
    problems: [
      ["« C'est combien ? Il reste la taille M ? Vous livrez à Yopougon ? »", "Le vendeur répond aux mêmes questions du matin au soir. Le client qui attend trop longtemps achète ailleurs."],
      ["Pendant un live, les commentaires défilent.", "Les commandes sont notées à la main, et une partie se perd."],
      ["Les plateformes connues sont pensées pour la carte bancaire et l'adresse postale.", "Ici, on paie par Mobile Money ou à la livraison, et on se repère par commune et par quartier."]
    ],
    choicesTitle: 'Nous avons construit la réponse',
    choices: [
      { title: 'Une boutique qui ressemble au commerçant', text: "Six modèles prêts à adapter : streetwear, couture, beauté, sport, cuisine, électronique. Le commerçant met son nom, son logo et ses produits, puis partage son lien. Chaque boutique a sa propre adresse, sans se mélanger aux autres.", phones: [['images/projets/dev_web/keva/boutique-nuit.webp', 'Boutique exemple Noir Kola, streetwear'], ['images/projets/dev_web/keva/boutique-marche.webp', 'Boutique exemple Saveurs de Mama, cuisine maison']], caption: 'Boutiques exemples : les marques et les produits sont fictifs.' },
      { title: 'Un live qui prend les commandes', text: "Le vendeur annonce un code. Les clients le tapent sur sa page et commandent en quelques secondes. Le stock baisse en direct, et chaque commande arrive avec un bouton WhatsApp pour la confirmer. Le Mode Live est disponible à partir de l'offre Business.", image: 'images/projets/dev_web/keva/shopkeva-2.webp', alt: 'Présentation du Mode Live de ShopKeva' }
    ],
    gainsTitle: 'Chaque obstacle à la vente a sa réponse',
    gains: [
      ['Commander sans compte', "Le client laisse son nom, son numéro et son adresse. Rien à installer, aucun mot de passe."],
      ['Payer comme d\'habitude', "À la livraison ou par Mobile Money, directement au vendeur."],
      ['Livrer sans discuter', "Les frais sont fixés à l'avance par ville, par commune ou par quartier."],
      ['Ne plus vendre ce qui manque', "Le stock est suivi, avec les tailles et les couleurs."],
      ['Écrire sans effort', "À partir d'une photo, un assistant IA rédige la fiche du produit."],
      ['Savoir ce qui marche', "Des statistiques montrent les ventes, à partir de l'offre Business."]
    ],
    statusTitle: 'Où en est le projet',
    status: "ShopKeva est en ligne et ouvert aux commerçants, avec 14 jours d'essai gratuit sans carte bancaire et trois abonnements, à partir de 5 000 FCFA pour 30 jours. La plateforme est jeune : un programme bêta est ouvert aux premiers vendeurs.",
    youTitle: 'Et dans votre activité ?',
    youIntro: "Nous avons construit une plateforme entière. Votre projet ne nous fera pas peur. Si l'une de ces situations est la vôtre, nous savons déjà par où commencer.",
    you: [
      ['Vos clients vous demandent sans cesse vos prix', 'Un site les affiche à votre place', '/services/creation-site-web.html'],
      ['Vos commandes se perdent entre WhatsApp et le cahier', 'Un outil les garde toutes au même endroit', '/services/application-sur-mesure.html'],
      ['Vous avez une idée de plateforme', 'Une première version permet de la tester avant d\'investir plus', '/tarifs.html#app']
    ],
    ctaTitle: 'Votre idée mérite d\'exister',
    ctaText: "Racontez-la-nous en quelques lignes, même si elle n'est pas encore claire. Le premier échange et le devis sont gratuits.",
    message: "Bonjour, j'ai vu votre projet ShopKeva. J'ai moi aussi une idée ou un problème à régler : ",
    post: 'shopkeva-futur-shopify-africain-boutique-en-ligne',
    next: ['kora-maison', 'budget-flow']
  },
  "in-staff-deco": {
    metaTitle: "I.N: Staff Deco : un site d'artisan qui amène des devis — Code A-Z",
    metaDescription: "Comment nous avons créé le site d'I.N: Staff Deco, spécialiste du faux plafond et du placo-plâtre à Abidjan : prix au m², réalisations et devis sur WhatsApp.",
    h1: "Un savoir-faire de 2008, enfin <em>visible</em>",
    lede: "I.N: Staff Deco pose des faux plafonds, du placo-plâtre et des corniches à Abidjan depuis 2008. Un tel métier se juge avec les yeux. Nous lui avons donné la vitrine qu'il mérite, ouverte jour et nuit.",
    hero: {"main":"images/projets/dev_web/in-staff-deco/page-accueil.webp","mainAlt":"Page d'accueil d'I.N: Staff Deco sur ordinateur","phone":"images/projets/dev_web/in-staff-deco/page-tel-1.webp","phoneAlt":"Site d'I.N: Staff Deco sur téléphone"},
    facts: [
      ["Prix au m²","affichés dès la page d'accueil"],
      ["Devis sur WhatsApp","le message est déjà rédigé pour le client"],
      ["Son propre nom","une adresse à lui : instaffdeco.com"]
    ],
    problemTitle: "Ce qui freine un bon artisan",
    problems: [
      ["« Vous avez des photos de vos chantiers ? »","Chercher les bonnes photos dans son téléphone, à chaque demande, prend du temps. Et le client compare déjà avec un autre."],
      ["« C'est combien le mètre carré ? »","Sans prix de départ, beaucoup n'osent pas demander. Ils supposent que c'est trop cher."],
      ["Une demande sans surface ni type de travaux.","Il faut rappeler plusieurs fois avant de pouvoir chiffrer quoi que ce soit."]
    ],
    choicesTitle: "Nous avons mis son travail au premier plan",
    choices: [
      {"title":"Des prix affichés, sans détour","text":"Placo-plâtre, faux plafond en staff, dalle minérale : le prix au mètre carré est visible, fourniture et pose incluses. Le client sait tout de suite s'il est au bon endroit, et l'artisan parle à des gens déjà décidés.","image":"images/projets/dev_web/in-staff-deco/page-tarifs.webp","alt":"Prix au mètre carré sur le site d'I.N: Staff Deco"},
      {"title":"Une demande de devis complète du premier coup","text":"Le visiteur indique son besoin et la surface estimée. Le site prépare le message, et WhatsApp s'ouvre : il ne reste plus qu'à l'envoyer. Ses chantiers, eux, sont rangés par type de travaux.","phones":[["images/projets/dev_web/in-staff-deco/page-tel-2.webp","Formulaire de devis sur téléphone"],["images/projets/dev_web/in-staff-deco/page-tel-3.webp","Galerie des réalisations sur téléphone"]]}
    ],
    gainsTitle: "Un site qui travaille comme un commercial",
    gains: [
      ["Il montre","Les réalisations sont classées : placo-plâtre, faux plafonds, corniches."],
      ["Il explique","Chaque prestation a sa description, en mots simples."],
      ["Il annonce les prix","Au mètre carré, fourniture et pose incluses."],
      ["Il rassure","L'expérience, l'adresse à Marcory et les avis sont visibles."],
      ["Il prépare le devis","Le besoin et la surface arrivent avec la demande."],
      ["Il se consulte partout","Sur téléphone comme sur ordinateur, à toute heure."]
    ],
    quote: {"text":"Code A-Z a permis à ma petite entreprise de staff d'avoir une place sur internet, et honnêtement, ça m'a donné beaucoup de clients — qu'Allah facilite leurs activités.","name":"Boureima Nango","role":"I.N: Staff Deco"},
    youIntro: "Votre travail est bon ? Alors il doit se voir. Nous savons exactement comment le montrer.",
    you: [
      ["On vous demande toujours des photos et des prix","Un site les montre à votre place","/services/creation-site-web.html"],
      ["Les clients trouvent vos concurrents avant vous","Préparons votre site pour Google","/services/referencement-google.html"],
      ["Votre logo ne reflète pas la qualité de votre travail","Donnez-lui une image à sa hauteur","/services/logo-identite-visuelle.html"]
    ],
    ctaTitle: "Votre savoir-faire mérite mieux que le bouche-à-oreille",
    ctaText: "Envoyez-nous trois photos de votre travail. Nous vous disons ce que nous pouvons en faire. Le devis est gratuit.",
    message: "Bonjour, j'ai vu le site d'I.N: Staff Deco et je veux montrer mon travail comme lui. Mon métier : ",
    next: ["kora-maison","cabinet-kouadio"]
  },
  "kora-maison": {
    metaTitle: "Kôra Maison : une boutique en ligne avec Mobile Money — Code A-Z",
    metaDescription: "Kôra Maison, une boutique d'artisanat ivoirien en ligne : catalogue filtrable, frais de livraison par commune, paiement Mobile Money et suivi de commande.",
    h1: "Une boutique en ligne qui paie <em>comme ici</em>",
    lede: "Beaucoup de boutiques en ligne demandent une carte bancaire et une adresse postale. Ici, on paie par Mobile Money et on livre par commune. Kôra Maison est pensée pour cette réalité, du premier clic au suivi du colis.",
    hero: {"main":"images/projets/dev_web/kora-maison/page-accueil.webp","mainAlt":"Accueil de Kôra Maison sur ordinateur","phone":"images/projets/dev_web/kora-maison/page-tel-1.webp","phoneAlt":"Accueil de Kôra Maison sur téléphone"},
    facts: [
      ["Mobile Money","Orange Money, MTN MoMo, Moov Money et Wave"],
      ["Livraison par commune","les frais s'affichent avant de payer"],
      ["Suivi de commande","le client voit où en est son colis"]
    ],
    problemTitle: "Pourquoi un panier est abandonné",
    problems: [
      ["Le client arrive au paiement, et on lui demande une carte bancaire.","Il n'en a pas, ou il ne veut pas s'en servir. La vente s'arrête là, à la dernière étape."],
      ["Les frais de livraison tombent à la fin.","La mauvaise surprise fait fuir, même quand le produit plaît."],
      ["Il faut écrire pour savoir si l'article est disponible.","L'envie d'acheter n'attend pas une réponse."]
    ],
    choicesTitle: "Nous avons enlevé chaque obstacle",
    choices: [
      {"title":"Trouver vite, choisir facilement","text":"Seize produits se filtrent par catégorie, par prix, par promotion et par disponibilité. Un article épuisé est signalé avant le clic, pas après.","image":"images/projets/dev_web/kora-maison/page-boutique.webp","alt":"Catalogue filtrable de Kôra Maison"},
      {"title":"Un panier sans surprise","text":"Le client choisit sa commune ou sa ville, et le total se met à jour. Il sait ce qu'il paie avant de passer au paiement, puis il règle avec son opérateur habituel.","phones":[["images/projets/dev_web/kora-maison/page-tel-2.webp","Panier de Kôra Maison sur téléphone"],["images/projets/dev_web/kora-maison/page-tel-3.webp","Filtres de la boutique sur téléphone"]]}
    ],
    gainsTitle: "Tout ce qu'une vraie boutique doit savoir faire",
    gains: [
      ["Présenter","Chaque produit a sa fiche, ses photos et son prix en FCFA."],
      ["Retenir","Les favoris gardent ce qui a plu pour plus tard."],
      ["Encaisser","Quatre moyens de paiement Mobile Money sont proposés."],
      ["Calculer la livraison","D'Abidjan à Korhogo, chaque destination a son tarif."],
      ["Mettre en avant","Promotions et nouveautés ont leur place."],
      ["Rassurer après l'achat","Le suivi montre l'avancement de la commande."]
    ],
    youIntro: "Vos clients sont prêts à acheter en ligne. À vous de leur ouvrir la porte, et à nous de la construire.",
    you: [
      ["Vous vendez déjà sur WhatsApp ou Instagram","Passez à une boutique qui prend les commandes","/tarifs.html#web"],
      ["Vous perdez des commandes en route","Gardez-les toutes au même endroit","/services/application-sur-mesure.html"],
      ["Vos produits méritent un plus bel emballage","Travaillons votre image de marque","/services/logo-identite-visuelle.html"]
    ],
    ctaTitle: "Votre boutique peut vendre pendant que vous dormez",
    ctaText: "Dites-nous ce que vous vendez et où vous livrez. Nous vous répondons sous 24 h, et le devis est gratuit.",
    message: "Bonjour, j'ai vu la boutique Kôra Maison et je veux vendre en ligne moi aussi. Mes produits : ",
    next: ["keva","in-staff-deco"]
  },
  "cabinet-kouadio": {
    metaTitle: "Cabinet Kouadio & Associés : un site d'avocats qui rassure — Code A-Z",
    metaDescription: "Un site de cabinet d'avocats à Abidjan pensé pour rassurer : domaines expliqués simplement, équipe présentée et prise de rendez-vous en ligne.",
    h1: "Rassurer avant même le premier <em>rendez-vous</em>",
    lede: "On cherche un avocat dans un moment difficile. On ne veut pas être impressionné, on veut être compris. Nous avons conçu un site sobre et élégant qui parle clairement et mène droit au rendez-vous.",
    hero: {"main":"images/projets/dev_web/cabinet-kouadio/page-accueil.webp","mainAlt":"Accueil du site Cabinet Kouadio & Associés sur ordinateur","phone":"images/projets/dev_web/cabinet-kouadio/page-tel-1.webp","phoneAlt":"Site Cabinet Kouadio & Associés sur téléphone"},
    facts: [
      ["Six domaines","classés selon la situation du visiteur"],
      ["Rendez-vous en ligne","avec le consentement du visiteur"],
      ["Bordeaux et crème","une identité sobre, loin des clichés"]
    ],
    problemTitle: "Ce qui retient un futur client",
    problems: [
      ["« Est-ce que ce cabinet s'occupe de mon problème ? »","Si la réponse n'est pas claire, le visiteur ne téléphone pas pour vérifier. Il cherche ailleurs."],
      ["Des pages remplies de termes juridiques.","Celui qui ne comprend pas se sent jugé, et il s'en va."],
      ["Aucun visage, aucun nom.","On ne confie pas un divorce ou une entreprise à un inconnu."]
    ],
    choicesTitle: "Nous avons choisi la clarté",
    choices: [
      {"title":"Le visiteur se reconnaît tout de suite","text":"Particulier ou entreprise : il indique sa situation, et les domaines qui le concernent s'affichent. Chaque fiche se déplie pour expliquer l'essentiel, sans jargon.","image":"images/projets/dev_web/cabinet-kouadio/page-domaines.webp","alt":"Liste des domaines d'intervention"},
      {"title":"Une équipe, puis un rendez-vous","text":"Chaque avocat a sa fiche, avec ses spécialités et ses langues. Le formulaire demande peu de choses : le visiteur décrit sa situation, et le cabinet le rappelle.","phones":[["images/projets/dev_web/cabinet-kouadio/page-tel-3.webp","Présentation de l'équipe sur téléphone"],["images/projets/dev_web/cabinet-kouadio/page-tel-2.webp","Prise de rendez-vous sur téléphone"]]}
    ],
    gainsTitle: "Chaque détail inspire confiance",
    gains: [
      ["Un ton humain","Des phrases simples, sans promesse excessive."],
      ["Une image à part","Un sceau de cire, des tons bordeaux et une typographie de caractère."],
      ["Des domaines lisibles","Affaires, famille, immobilier, travail, pénal et contentieux."],
      ["Des articles utiles","Les actualités juridiques montrent l'expertise."],
      ["La confidentialité","Elle est rappelée là où le visiteur se pose la question."],
      ["Un seul but","Chaque page mène à la prise de rendez-vous."]
    ],
    youIntro: "Avocat, notaire, médecin, consultant : dans votre métier, la confiance se gagne avant le premier appel. Nous savons la créer.",
    you: [
      ["Votre cabinet n'a pas de site, ou un site daté","Montrez le sérieux de votre travail","/services/creation-site-web.html"],
      ["On ne vous trouve qu'en tapant votre nom","Soyez visible sur votre spécialité","/services/referencement-google.html"],
      ["Votre image ne reflète pas votre niveau","Une identité digne de votre cabinet","/services/logo-identite-visuelle.html"]
    ],
    ctaTitle: "Votre réputation mérite un site à sa hauteur",
    ctaText: "Parlez-nous de votre cabinet. Nous vous répondons sous 24 h, et le devis est gratuit.",
    message: "Bonjour, j'ai vu le site du Cabinet Kouadio et je veux inspirer la même confiance. Mon activité : ",
    next: ["in-staff-deco","budget-flow"]
  },
  "budget-flow": {
    metaTitle: "Budget Flow : une application pour voir son épargne grandir — Code A-Z",
    metaDescription: "Budget Flow, l'application mobile conçue par Code A-Z : elle montre l'évolution de votre épargne mois par mois, compare deux scénarios et marche sans connexion.",
    h1: "Voir son argent <em>avant</em> de le dépenser",
    lede: "« Quand aurai-je un million de côté ? » Une calculatrice ne répond pas à cette question. Budget Flow, si. Nous avons conçu l'application qui montre l'avenir de votre épargne, mois par mois.",
    hero: {"phones":[["images/projets/app/budget-flow/6.webp","Projection de l'épargne sur 12 mois dans Budget Flow"],["images/projets/app/budget-flow/9.webp","Comparaison de deux scénarios dans Budget Flow"]]},
    facts: [
      ["Sans connexion","l'application marche partout"],
      ["Données privées","elles restent sur le téléphone"],
      ["En FCFA","avec le choix de la devise"]
    ],
    problemTitle: "Pourquoi l'argent file sans prévenir",
    problems: [
      ["Le salaire arrive, puis disparaît.","On sait ce qu'on gagne, rarement ce qu'il restera dans six mois."],
      ["Les tableaux de chiffres découragent.","On les remplit deux semaines, puis on abandonne."],
      ["« Et si je réduisais cette dépense ? »","Sans outil, impossible de voir l'effet réel sur l'année."]
    ],
    choicesTitle: "Nous avons rendu les chiffres vivants",
    choices: [
      {"title":"Une courbe à la place d'un tableau","text":"Revenu, dépenses, solde de départ : l'application calcule l'épargne et dessine sa trajectoire. On déplace un curseur, et la courbe bouge aussitôt.","phones":[["images/projets/app/budget-flow/5.webp","Création d'un scénario dans Budget Flow"],["images/projets/app/budget-flow/7.webp","Curseurs et répartition des dépenses"]]},
      {"title":"Deux avenirs, côte à côte","text":"Garder ses habitudes ou réduire une dépense ? L'application compare deux scénarios sur le même graphique. La bonne décision saute aux yeux.","phones":[["images/projets/app/budget-flow/8.webp","Liste des scénarios enregistrés"],["images/projets/app/budget-flow/9.webp","Comparaison de deux scénarios"]]}
    ],
    gainsTitle: "Une vraie application, pensée jusqu'au détail",
    gains: [
      ["Elle projette","L'épargne se lit mois par mois, sous forme de courbe."],
      ["Elle compare","Deux scénarios s'affichent ensemble."],
      ["Elle répartit","Les dépenses se voient par catégorie."],
      ["Elle prévoit l'imprévu","Une dépense ponctuelle s'ajoute au mois voulu."],
      ["Elle se partage","Le résultat s'envoie en image."],
      ["Elle s'adapte","Thème clair, sombre ou celui du téléphone."]
    ],
    linkText: "Télécharger l'application Android",
    youIntro: "Une bonne application commence par une bonne question. Posez-nous la vôtre.",
    you: [
      ["Vous avez une idée d'application","Une première version pour la tester","/tarifs.html#app"],
      ["Vous gérez votre activité sur un cahier","Un outil fait pour votre métier","/services/application-sur-mesure.html"],
      ["Votre application est prête","Publions-la sur Google Play et l'App Store","/services/publication-google-play-app-store.html"]
    ],
    ctaTitle: "Votre idée d'application, prise au sérieux",
    ctaText: "Racontez-nous le problème qu'elle règle. Nous vous disons comment la construire. Le premier échange est gratuit.",
    message: "Bonjour, j'ai vu Budget Flow et j'ai une idée d'application : ",
    next: ["keva","kora-maison"]
  }
};
