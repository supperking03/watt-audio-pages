export default {
  common: {
    heading: "Guides d'écoute par site",
    screenshot: (n) => `Watt Audio lit une histoire de ${n} chapitre par chapitre, avec réglage de la vitesse et minuteur de sommeil.`,
    phone: () => ({
      h: "La solution gratuite déjà dans votre téléphone",
      p: [
        "Sur iPhone, activez Réglages → Accessibilité → Contenu énoncé → Énoncer l'écran, puis balayez vers le bas avec deux doigts sur le chapitre. Sur Android, activez « Sélectionner pour prononcer » dans Accessibilité et touchez le texte.",
        "Pour un chapitre court, cela suffit. Pour une longue histoire, c'est vite pénible : le téléphone lit aussi les menus et les commentaires, et il faut ouvrir soi-même chaque chapitre."
      ]
    }),
    watt: (n) => ({
      h: `Écouter ${n} avec Watt Audio`,
      p: ["Collez le lien de l'histoire et Watt Audio vous lit les chapitres dans l'ordre. Verrouillez le téléphone, glissez-le dans votre poche, la lecture continue."],
      ul: [
        "Le chapitre suivant démarre tout seul.",
        "L'app retient où vous en étiez dans chaque histoire.",
        "Vous réglez la vitesse et le minuteur de sommeil.",
        "Les histoires de plusieurs sites sont réunies sur la même étagère."
      ]
    }),
    steps: (n) => [
      `Ouvrez l'histoire sur ${n} et copiez son lien.`,
      "Ouvrez Watt Audio sur Android ou iPhone et collez le lien.",
      "Choisissez une voix dans la langue de l'histoire et lancez le premier chapitre.",
      "Réglez la vitesse, verrouillez l'écran et laissez la lecture continuer."
    ],
    tips: ["Écoutez un chapitre avant de choisir une voix. Celle qui convient à une comédie ne convient pas toujours à un drame."],
    faq: (n) => [
      ["Watt Audio est-il gratuit ?", "Oui. Le téléchargement est gratuit, sans limite de chapitres ni de durée, et les voix françaises sont gratuites. Watt Audio Plus est facultatif et ajoute par exemple le téléchargement hors connexion et d'autres musiques de fond."],
      [`Watt Audio appartient-il à ${n} ?`, `Non. C'est une app indépendante, sans lien avec ${n}. L'audio est réservé à votre écoute personnelle.`]
    ]
  },
  pages: {
    "does-ao3-have-text-to-speech": {
      name: "AO3",
      title: "AO3 peut-il lire à voix haute ? Écouter des fanfictions AO3",
      description: "AO3 n'a ni bouton d'écoute ni app officielle. Voici comment écouter des fanfictions AO3 sur téléphone, même celles réservées aux inscrits.",
      lead: "Non, AO3 ne lit pas les textes à voix haute. C'est un site de lecture, sans app officielle. Vous pouvez quand même écouter presque toutes les fanfictions, car AO3 permet de télécharger chaque œuvre en EPUB.",
      audience: "lecteurs de fanfictions qui veulent écouter AO3",
      keywords: ["écouter AO3", "AO3 audio", "AO3 en français", "fanfiction audio", "AO3 synthèse vocale", "AO3 EPUB", "podfic"],
      answer: {
        h: "Y a-t-il des fanfictions audio sur AO3 ?",
        p: [
          "Oui, quelques-unes : les podfics, enregistrés par des fans. Cherchez le tag Podfic avec votre fandom. La plupart sont en anglais.",
          "Pour les autres, y compris les fanfictions en français, il faut la voix du téléphone ou une app qui lit les histoires."
        ]
      },
      detail: {
        h: "Œuvres réservées, EPUB et notes d'auteur",
        p: [
          "Certains auteurs réservent leurs textes aux personnes connectées. Le lien peut alors ne pas s'ouvrir dans une autre app. Connectez-vous à AO3, touchez Download, choisissez EPUB, puis ouvrez le fichier dans Watt Audio.",
          "Avec un lien, l'app lit seulement l'histoire. Les tags, le résumé et les notes sont ignorés : vérifiez donc les avertissements sur AO3 avant de commencer."
        ]
      },
      tips: ["Pour trouver des textes en français, utilisez le filtre Language dans la recherche AO3.", "Touchez Subscribe sur AO3 pour recevoir un e-mail à chaque nouveau chapitre."],
      faq: [
        ["AO3 a-t-il une app officielle ?", "Non. Les apps dont le nom contient AO3 sont créées par d'autres personnes."],
        ["Peut-on écouter une série entière ?", "Oui. Ajoutez chaque œuvre avec son propre lien et écoutez-les dans l'ordre."]
      ]
    },
    "does-webnovel-have-text-to-speech": {
      name: "Webnovel",
      title: "Webnovel en audio : comment écouter, et que faire si le son ne marche pas",
      description: "L'app Webnovel lit les chapitres à voix haute, mais l'audio tombe parfois en panne. Les vérifications à faire et une autre façon d'écouter.",
      lead: "L'app Webnovel a son propre lecteur audio. Mais il arrive que le son disparaisse, qu'une erreur réseau s'affiche ou que la voix s'emballe. Commencez par les vérifications ci-dessous.",
      audience: "lecteurs de web novels qui préfèrent écouter",
      keywords: ["Webnovel audio", "Webnovel audio ne marche pas", "écouter Webnovel", "web novel audio", "Webnovel synthèse vocale", "light novel audio"],
      answer: {
        h: "L'audio de Webnovel ne marche pas : que vérifier ?",
        p: ["Suivez cet ordre."],
        ul: [
          "Connexion : passez du Wi-Fi aux données mobiles, ou l'inverse.",
          "App : mettez-la à jour, fermez-la complètement et rouvrez-la.",
          "Voix et vitesse : revenez à la vitesse normale et essayez une autre voix.",
          "Chapitre : un chapitre non débloqué ne peut pas être lu."
        ]
      },
      detail: {
        h: "Les chapitres payants",
        p: [
          "Beaucoup de romans commencent gratuitement, puis demandent des pièces. Watt Audio lit les chapitres ouverts et montre où s'arrête la partie gratuite. Il ne débloque pas les chapitres payants.",
          "Si vous ne lisez que sur Webnovel et que son audio fonctionne, gardez-le. Une autre app devient utile si vous suivez aussi des histoires sur Wattpad, AO3 ou en EPUB."
        ]
      },
      tips: ["Vérifiez la langue du roman avant de choisir la voix. Beaucoup sont en anglais.", "Avant un long trajet, regardez jusqu'à quel chapitre c'est gratuit."],
      faq: [
        ["Webnovel propose-t-il des livres audio ?", "Son app lit avec une voix de synthèse. Ce n'est pas un livre audio enregistré par un narrateur."],
        ["Peut-on écouter écran éteint ?", "Oui, dans Watt Audio la lecture continue quand le téléphone est verrouillé."]
      ]
    },
    "does-royal-road-have-text-to-speech": {
      name: "Royal Road",
      title: "Royal Road a-t-il une fonction audio ? Écouter du LitRPG",
      description: "L'app Royal Road lit les chapitres depuis son menu Audio. Comment l'utiliser, où trouver les livres audio officiels, et conseils pour le LitRPG.",
      lead: "Oui, l'app Royal Road lit les chapitres depuis son menu Audio. Les histoires sont en anglais : écouter est donc aussi une bonne façon de travailler son oreille tout en suivant un roman de fantasy.",
      audience: "lecteurs de fantasy et de LitRPG en anglais",
      keywords: ["Royal Road audio", "Royal Road synthèse vocale", "écouter Royal Road", "LitRPG audio", "livre audio LitRPG", "apprendre l'anglais avec des romans"],
      answer: {
        h: "Ce que propose l'app Royal Road",
        p: [
          "Ouvrez un chapitre dans l'app, puis le menu Audio. Vous y trouverez aussi la liste Pronunciations, pour corriger la prononciation des noms.",
          "Télécharger des chapitres pour lire hors connexion fait partie de Royal Road Premium. Dans un navigateur, utilisez la lecture vocale du téléphone."
        ]
      },
      detail: {
        h: "Tableaux de statistiques et chapitres retirés",
        p: [
          "Le LitRPG est rempli de tableaux de statistiques. On les parcourt en deux secondes, mais les entendre peut prendre une minute. Les histoires aux messages système courts passent bien mieux à l'oral.",
          "S'il manque les premiers chapitres, l'auteur les a peut-être retirés pour publier sur Kindle ou en livre audio. Cherchez le titre sur Audible."
        ]
      },
      tips: ["Pour progresser en anglais, lisez d'abord le chapitre, puis écoutez-le à 0.9x.", "Quand un long tableau commence, avancez."],
      faq: [
        ["Y a-t-il des histoires en français sur Royal Road ?", "C'est un site en anglais. Pour des histoires en français, essayez Wattpad ou AO3."],
        ["Royal Road vend-il des livres audio ?", "Pas sur le site. Certaines séries connues ont un livre audio officiel, par exemple sur Audible."]
      ]
    },
    "does-fanfiction-net-have-text-to-speech": {
      name: "FanFiction.net",
      title: "FanFiction.net : comment écouter les histoires sur téléphone",
      description: "L'app FanFiction.net a une synthèse vocale, mais le site est moins pratique. Comment écouter de longues fanfictions en français, écran éteint.",
      lead: "L'app officielle FanFiction.net propose la synthèse vocale. Sur le site, c'est moins simple. Comme beaucoup de fanfictions françaises des années 2000 et 2010 n'existent que là, voici comment les écouter.",
      audience: "lecteurs de fanfictions françaises et anglaises",
      keywords: ["FanFiction.net audio", "écouter FanFiction.net", "fanfiction audio français", "FanFiction.net audio ne marche pas", "FFN audio", "écouter fanfiction"],
      answer: {
        h: "App ou site web ?",
        p: [
          "Dans l'app officielle, ouvrez l'histoire et lancez la synthèse vocale. Si le son se coupe, mettez l'app à jour et vérifiez que le téléphone a une voix dans la langue du texte.",
          "Sur le site, sélectionner et copier le texte est limité. Les outils où il faut coller du texte sont donc peu pratiques. Passer par le lien de l'histoire est plus simple."
        ]
      },
      detail: {
        h: "Trouver des fanfictions en français",
        p: [
          "Sur la page d'un fandom, ouvrez les filtres et choisissez French. Harry Potter et Twilight ont de nombreux textes en français.",
          "Regardez si l'histoire porte la mention Complete. Beaucoup d'anciennes fanfictions se sont arrêtées en route, et certains auteurs les ont reprises sur AO3 ou Wattpad."
        ]
      },
      tips: ["Les anciens chapitres commencent souvent par des réponses aux reviews. Avancez un peu.", "Copiez le lien de l'histoire, pas celui de la liste du fandom."],
      faq: [
        ["Peut-on télécharger une fanfiction en MP3 ?", "Watt Audio ne télécharge pas de MP3. Les chapitres s'écoutent dans l'app."],
        ["Et pour les textes en anglais ?", "Cela fonctionne. Choisissez une voix anglaise."]
      ]
    }
  }
};
