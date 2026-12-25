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
    choicesTitle: 'Ce que nous avons construit',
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
    youIntro: "Vous n'avez peut-être pas besoin d'une plateforme entière. Mais si l'une de ces situations est la vôtre, nous savons déjà par où commencer.",
    you: [
      ['Vos clients vous demandent sans cesse vos prix', 'Un site les affiche à votre place', '/services/creation-site-web.html'],
      ['Vos commandes se perdent entre WhatsApp et le cahier', 'Un outil les garde toutes au même endroit', '/services/application-sur-mesure.html'],
      ['Vous avez une idée de plateforme', 'Une première version permet de la tester avant d\'investir plus', '/tarifs.html#app']
    ],
    ctaTitle: 'Votre idée mérite d\'exister',
    ctaText: "Racontez-la-nous en quelques lignes, même si elle n'est pas encore claire. Le premier échange et le devis sont gratuits.",
    message: "Bonjour, j'ai vu votre projet ShopKeva. J'ai moi aussi une idée ou un problème à régler : ",
    post: 'shopkeva-futur-shopify-africain-boutique-en-ligne'
  }
};
