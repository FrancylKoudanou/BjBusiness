export interface CommissionTier {
  range: string;
  commission: string;
  scope: string;
}

export interface TermsSummaryRow {
  subject: string;
  rule: string;
}

export interface TermsArticle {
  code: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export const BJ_ENTITY_INFO = {
  brand: "BJ BUSINESS",
  tagline: "La qualité à moindre coût.",
  siteUrl: "bj-business.vercel.app",
  legalForm: "Établissement (Personne physique)",
  owner: "Sonagnon Anthony Olaf HOUNGBEME",
  ifu: "0202475724110",
  rccm: "RB/ABC/24 A 109311 (enregistré le 26-06-2024)",
  address: "Togba, Ouega-Tokpa, Abomey-Calavi, Atlantique, République du Bénin",
  email: "contactbjbusiness229@gmail.com",
  phones: ["+229 01 51 38 77 89", "+229 01 64 88 46 87"],
  whatsappNumber: "2290151387789",
  version: "Version de décembre 2026",
};

export const COMMISSION_TIERS: CommissionTier[] = [
  {
    range: "Moins de 100 000 FCFA",
    commission: "Sur devis",
    scope: "Étude personnalisée selon le besoin et la faisabilité.",
  },
  {
    range: "De 100 000 à 250 000 FCFA",
    commission: "10 000 FCFA (Forfait fixe)",
    scope: "Couvre la gestion complète, la négociation et le contrôle qualité.",
  },
  {
    range: "De 250 001 à 500 000 FCFA",
    commission: "8 %",
    scope: "Accompagnement sourcing, vérification fournisseur et suivi logistique.",
  },
  {
    range: "De 500 001 à 2 000 000 FCFA",
    commission: "5 %",
    scope: "Tarif préférentiel pour les commandes intermédiaires et revendeurs.",
  },
  {
    range: "Plus de 2 000 000 FCFA",
    commission: "3 % (ou sur devis volume)",
    scope: "Tarif grossiste et importateur grand volume.",
  },
];

export const ESSENTIAL_SEVEN_POINTS: TermsSummaryRow[] = [
  {
    subject: "Devis",
    rule: "Rien n’est engagé sans devis accepté et contrat signé.",
  },
  {
    subject: "Caution",
    rule: "15 000 FCFA pour une recherche sur mesure. Non remboursée sans achat, sauf si nous ne trouvons pas le produit demandé (0 FCFA pour les groupages, le catalogue et le transit seul).",
  },
  {
    subject: "Paiement",
    rule: "Uniquement via nos contacts officiels (Mobile Money ou espèces), toujours avec un reçu.",
  },
  {
    subject: "Délais",
    rule: "Aérien : 15 à 30 jours. Maritime : 60 à 90 jours. À compter de l’expédition par le transitaire.",
  },
  {
    subject: "Transport",
    rule: "Le tarif appliqué est celui notifié lors de la commande.",
  },
  {
    subject: "Suivi",
    rule: "Nous vous informons de tout blocage et agissons pour le résoudre.",
  },
  {
    subject: "Réclamation",
    rule: "Accusé de réception sous 48 heures, réponse sous 15 jours.",
  },
];

export const OFFICIAL_PRODUCT_CATEGORIES = [
  {
    id: "musique",
    title: "Instruments de Musique",
    subtitle: "Catégorie mise en avant",
    items: "Guitares & Basses, Claviers & Pianos, Batteries & Percussions, Sonorisation (micros, tables de mixage, enceintes), Accessoires de studio.",
  },
  {
    id: "electronique",
    title: "Électronique & High-Tech",
    subtitle: "Grand public & Pro",
    items: "Smartphones & Accessoires, Audio & Casques, Informatique & Bureautique, Gadgets & Domotique.",
  },
  {
    id: "mode",
    title: "Mode, Vêtements & Accessoires",
    subtitle: "Prêt-à-porter & Maroquinerie",
    items: "Prêt-à-porter Homme/Femme, Chaussures, Sacs & Maroquinerie, Montres & Bijoux.",
  },
  {
    id: "maison",
    title: "Électroménager & Maison",
    subtitle: "Équipement du foyer",
    items: "Petit électroménager, Cuisine, Décoration, Éclairage.",
  },
  {
    id: "beaute",
    title: "Beauté, Cosmétiques & Bien-être",
    subtitle: "Soins & Esthétique",
    items: "Soins capillaires, Maquillage, Appareils de beauté.",
  },
  {
    id: "equipements",
    title: "Équipements Pro, Machines & Agriculture",
    subtitle: "Industrie & Énergie",
    items: "Machines industrielles/artisanales, Outillage, Énergie solaire.",
  },
];

export const TERMS_ARTICLES: TermsArticle[] = [
  {
    code: "01",
    title: "Qui sommes-nous",
    paragraphs: [
      `BJ BUSINESS, établissement (personne physique) exploité par ${BJ_ENTITY_INFO.owner}. IFU : ${BJ_ENTITY_INFO.ifu}. RCCM : ${BJ_ENTITY_INFO.rccm}. Siège : ${BJ_ENTITY_INFO.address}.`,
      `E-mail officiel : ${BJ_ENTITY_INFO.email}. Téléphones officiels : ${BJ_ENTITY_INFO.phones[0]} et ${BJ_ENTITY_INFO.phones[1]}.`,
    ],
  },
  {
    code: "02",
    title: "Objet et acceptation",
    paragraphs: [
      "Les présentes conditions encadrent l’utilisation du site bj-business.vercel.app et les services de BJ BUSINESS. Le « Client » est toute personne ou entreprise qui demande un service.",
      "Le Client les accepte en cochant la case prévue avant sa demande ou en signant son contrat. Le devis accepté et le contrat signé les complètent ; en cas de contradiction, la disposition la plus précise du contrat s’applique, sans réduire les droits légaux du Client.",
    ],
  },
  {
    code: "03",
    title: "Nos services",
    paragraphs: [
      "BJ BUSINESS exécute avec soin les missions prévues au devis. Les fabricants et transporteurs sont des entreprises distinctes ; BJ BUSINESS reste l’interlocuteur du Client et effectue les démarches et réclamations auprès d’eux.",
    ],
    bullets: [
      "Sourcing sur mesure : recherche d’usine, négociation, contrôle qualité en Chine.",
      "Groupages : instruments de musique, électronique, mode, électroménager, beauté, équipements professionnels.",
      "Création de marque (OEM / ODM).",
      "Transit et logistique seuls pour des achats déjà effectués par le Client.",
    ],
  },
  {
    code: "04",
    title: "Devis et commande",
    paragraphs: [
      "Le devis précise le produit, les quantités, le prix, la commission, le transport, le délai de préparation et de livraison, sa durée de validité et ce qui reste à la charge du Client (douane, taxes, livraison finale). Les prix, dont les frais de transport, peuvent varier à la hausse ou à la baisse avant la commande ; les frais de transport appliqués sont ceux notifiés au Client lors de sa commande.",
      "Après signature, tout supplément est justifié et soumis à l’accord du Client, sous réserve de l’article 11. Si la quantité minimale d’un groupage n’est pas atteinte, le Client choisit entre le report et le remboursement des sommes versées pour ce groupage.",
    ],
  },
  {
    code: "05",
    title: "Commission de sourcing (Barème dégressif)",
    paragraphs: [
      "La commission de sourcing s’applique sur le montant de la marchandise (hors transport et douane) : Moins de 100 000 FCFA : Sur devis • De 100 000 à 250 000 FCFA : 10 000 FCFA (forfait) • De 250 001 à 500 000 FCFA : 8 % • De 500 001 à 2 000 000 FCFA : 5 % • Plus de 2 000 000 FCFA : 3 % ou devis volume.",
    ],
  },
  {
    code: "06",
    title: "Caution de recherche",
    paragraphs: [
      "Une caution de 15 000 FCFA est demandée uniquement pour une recherche sur mesure. Aucune caution pour les groupages, le catalogue ou le transit seul.",
      "Le Client demande expressément le lancement de la recherche. Une fois la recherche lancée, la caution n’est pas remboursée si le Client n’achète pas. Deux cas font exception :",
    ],
    bullets: [
      "Le Client achète : la caution est entièrement déduite de sa commande ;",
      "BJ BUSINESS ne trouve pas ce que le Client a demandé (selon ses critères écrits) : la caution est remboursée.",
    ],
  },
  {
    code: "07",
    title: "Paiement et sécurité",
    paragraphs: [
      "Aucun paiement par carte bancaire n’est traité sur le site : après signature du contrat en ligne, le paiement est finalisé via WhatsApp, par Mobile Money (MTN / Moov / Celtiis) ou en espèces au bureau / dépôt, selon l’échéancier du devis.",
      "Seuls les numéros indiqués à l’article 1 (+229 01 51 38 77 89 et +229 01 64 88 46 87) sont officiels. Chaque paiement donne lieu à un reçu à conserver. BJ BUSINESS ne répond pas d’un paiement fait à un tiers non autorisé, sauf faute de sa part ou d’une personne agissant pour elle.",
    ],
  },
  {
    code: "08",
    title: "Échantillons et contrôle qualité",
    paragraphs: [
      "Le contrôle porte sur les points convenus (quantité, aspect, conformité visible, photos ou vidéos). Il réduit les risques mais n’équivaut pas à un test de laboratoire ni à une vérification de chaque pièce, sauf mention au devis.",
      "Le Client répond à une demande de validation sous 72 heures ; sans réponse, la commande est suspendue et les délais sont décalés d’autant. Le silence du Client ne vaut jamais validation.",
    ],
  },
  {
    code: "09",
    title: "Délais de livraison",
    paragraphs: [
      "Les délais d’expédition sont de 15 à 30 jours en aérien et de 60 à 90 jours en maritime. Ils sont comptés à partir du jour de l’expédition par le transitaire, et non du jour de la commande ou du paiement.",
      "Le devis indique le temps prévu pour la préparation ou la fabrication avant expédition. BJ BUSINESS communique au Client la date d’expédition. En cas de retard prévisible, elle l’informe, explique la cause et propose une solution. En cas de dépassement du délai de livraison, le Client consommateur conserve son droit de résoudre le contrat et d’être remboursé dans les conditions prévues par le Code du numérique.",
    ],
  },
  {
    code: "10",
    title: "Fret, poids et volume",
    paragraphs: [
      "Les frais de transport peuvent augmenter ou diminuer dans le temps. Le tarif appliqué à une commande est celui notifié lors de la commande ; les variations ultérieures ne la concernent pas.",
      "En aérien, le poids retenu est le plus élevé du poids réel et du poids volumétrique : (L × l × H) ÷ 6 000. En maritime, le calcul se fait au volume (CBM) : ((L × l × H) ÷ 1 000 000) × N, avec un seuil minimum facturable (par défaut 0,10 CBM). Les estimations du site s’entendent hors frais de douane spécifiques et hors livraison locale.",
    ],
  },
  {
    code: "11",
    title: "Douane et encombrement portuaire",
    paragraphs: [
      "Les contrôles sanitaires ou douaniers, vérifications physiques aléatoires, saisies, changements de réglementation, grèves et encombrements des ports ou aéroports peuvent retarder une expédition. BJ BUSINESS n’est pas responsable des retards et frais supplémentaires qui en résultent lorsqu’ils ne proviennent ni de sa faute ni de celle de ses prestataires, et ces retards ne sauraient donner lieu à remboursement ou dédommagement.",
      "BJ BUSINESS s’engage à informer le Client dès qu’elle en a connaissance, à fournir les justificatifs disponibles et à accomplir les démarches utiles. Les frais supplémentaires (magasinage, surestaries, pénalités) sont à la charge du Client s’ils découlent de sa déclaration ou de son inaction ; à la charge de BJ BUSINESS s’ils découlent de sa faute ; sinon, répercutés au réel sur justificatifs. Les frais de livraison locale ou de récupération à l’entrepôt restent à la charge du Client.",
    ],
  },
  {
    code: "12",
    title: "Réception et conformité",
    paragraphs: [
      "Le Client vérifie ses colis au retrait et signale par écrit, de préférence sous 72 heures, tout manque ou dommage visible, avec photos. Ce délai facilite le recours contre le transporteur et ne supprime aucune garantie légale. BJ BUSINESS répond des défauts de conformité existant à la livraison : selon le cas, remplacement, complément, avoir ou remboursement.",
      "Un colis non retiré 15 jours après l’avis de mise à disposition peut entraîner des frais de garde annoncés au Client. Aucun colis n’est vendu ni détruit sans mise en demeure écrite et respect de la loi.",
    ],
  },
  {
    code: "13",
    title: "Responsabilité",
    paragraphs: [
      "BJ BUSINESS répond des dommages directs causés par un manquement à ses obligations. Dans les limites permises par la loi, son indemnisation est plafonnée au montant payé par le Client pour la commande concernée, et les pertes indirectes (manque à gagner, perte de clientèle) sont exclues. Ces limites ne s’appliquent pas en cas de fraude, de faute lourde ou intentionnelle, ni lorsque la loi les interdit.",
      "En transit seul, le Client déclare la nature et la valeur exactes de ses biens. L’existence et l’étendue d’une assurance sont précisées au devis.",
    ],
  },
  {
    code: "14",
    title: "Annulation, rétractation et remboursement",
    paragraphs: [
      "Le Client consommateur dispose d’un délai légal de rétractation de 15 jours ouvrables (article 348 du Code du numérique), qu’il exerce par écrit (e-mail ou courrier avec accusé de réception). Les sommes à restituer sont remboursées sans délai injustifié et au plus tard sous 30 jours ouvrables. Pour un Client professionnel, les conditions d’annulation sont celles du contrat ; les frais déjà engagés et justifiés restent dus.",
    ],
    bullets: [
      "Pour un service commencé avant la fin du délai avec accord exprès, la part déjà fournie reste due ; un service entièrement fourni ne peut plus faire l’objet d’une rétractation.",
      "Les biens fabriqués sur mesure, personnalisés ou produits selon les spécifications du Client (dont OEM / ODM) ne permettent pas de rétractation.",
      "Les frais de retour sont supportés selon les règles légales.",
    ],
  },
  {
    code: "15",
    title: "Engagements du Client et produits interdits",
    paragraphs: [
      "Le Client fournit des informations exactes, paie aux échéances et vérifie que ses produits sont autorisés au Bénin. Sont refusés : armes, stupéfiants, contrefaçons, produits dangereux ou interdits à l’importation ou au transport. Les conséquences d’une fausse déclaration sont à sa charge.",
      "Pour une création de marque (OEM / ODM), le Client garantit détenir les droits sur les noms, logos et modèles qu’il transmet.",
    ],
  },
  {
    code: "16",
    title: "Site et espace client",
    paragraphs: [
      "Le Client protège ses identifiants et signale toute utilisation suspecte. Le suivi et les notifications sont informatifs ; certaines références de suivi chinoises peuvent être partiellement masquées (accès au tracking complet sur demande validée par l’équipe), sans priver le Client d’information sur l’état de sa commande.",
      "Le site peut être interrompu pour maintenance. Ses contenus ne peuvent être copiés sans autorisation.",
    ],
  },
  {
    code: "17",
    title: "Données personnelles",
    paragraphs: [
      "BJ BUSINESS collecte les données nécessaires aux devis, commandes, livraisons et obligations légales. Elles ne sont pas vendues et ne sont transmises qu’aux prestataires utiles à la commande (fournisseurs, transporteurs, hébergeur) ou aux autorités lorsque la loi l’exige.",
      "Le Client peut demander l’accès, la rectification ou la suppression de ses données par e-mail (contactbjbusiness229@gmail.com), dans les conditions du Code du numérique, et saisir l’Autorité de Protection des Données Personnelles (APDP).",
    ],
  },
  {
    code: "18",
    title: "Force majeure",
    paragraphs: [
      "Aucune partie n’est responsable d’un manquement causé par un événement imprévisible, irrésistible et extérieur (catastrophe, guerre, épidémie, fermeture de frontières, décision d’une autorité). Si l’empêchement dépasse 60 jours, chaque partie peut mettre fin à la commande ; les sommes non engagées sont remboursées.",
    ],
  },
  {
    code: "19",
    title: "Réclamations et litiges",
    paragraphs: [
      "Toute réclamation est envoyée aux contacts officiels avec le numéro de commande. BJ BUSINESS en accuse réception sous 48 heures et apporte une réponse sous 15 jours.",
      "Les parties recherchent d’abord une solution amiable pendant 30 jours. À défaut, le litige relève des juridictions compétentes du Bénin, selon le droit béninois, notamment la loi n° 2017-20 portant Code du numérique. Cette démarche ne prive pas le Client de ses recours légaux.",
    ],
  },
  {
    code: "20",
    title: "Modification des conditions",
    paragraphs: [
      "BJ BUSINESS peut mettre à jour ces conditions. La version applicable à une commande est celle acceptée par le Client au moment de la signature ; aucune modification n’est rétroactive.",
    ],
  },
];
