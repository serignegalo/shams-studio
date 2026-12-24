/* =====================================================================
   RÉGLAGES DE L'INVITATION — le seul fichier à modifier
   ---------------------------------------------------------------------
   • Mettez une section à null pour la masquer (ex. : galerie: null).
   • Les photos vont dans le dossier « photos/ » (JPG, 1200 px de large suffit).
   • Les heures sont celles de Dakar.
   • N'oubliez pas les 4 lignes « PARTAGE » en haut de index.html :
     WhatsApp ne lit pas ce fichier, il lit seulement index.html.
   ===================================================================== */
window.INVITATION = {

  /* ----- Les mariés ----- */
  maries: {
    lui: 'Moussa',
    elle: 'Awa',
    initiales: 'M & A',                 // sur le cachet de l'enveloppe
    familles: 'Les familles Ndiaye et Diop'  // '' pour ne rien afficher
  },

  /* ----- Date et lieu principal ----- */
  date: '2027-06-12T17:00',             // AAAA-MM-JJTHH:MM (heure de Dakar)
  lieu: {
    nom: 'Cambérène 2',
    precision: 'Dakar',                 // quartier, repère… ('' si rien)
    lat: 14.770247,                     // coordonnées : clic droit sur Google Maps
    lon: -17.421480
  },

  /* ----- Couleurs (facultatif : supprimez la ligne pour garder l'ivoire) ----- */
  couleurs: {
    fond: '#FBF6EE',      // fond clair
    sable: '#F3E6D6',     // fond des sections alternées
    accent: '#B8915A',    // or / doré
    fonce: '#4A2C22'      // texte, boutons, section « Merci »
  },

  /* ----- Musique : fichier MP3 dans le dossier (ou '' pour aucune) ----- */
  musique: '',          // ex. : 'musique.mp3'

  /* ----- Écran d'ouverture (enveloppe) ----- */
  ouverture: {
    bismillah: true,
    etiquettes: ['Takk · 17h', 'Sam. 12 juin 2027'],
    titre: 'Vous êtes invités',
    consigne: 'Touchez pour ouvrir'
  },

  /* ----- Grande photo du haut ----- */
  heros: {
    photo: 'photos/exemple-heros.svg',
    position: 'center 30%',             // cadrage de la photo (object-position)
    photo2: '',                         // facultatif : 2e portrait, affiché à côté du premier
    position2: 'center',
    surtitre: 'Nous nous marions',
    ligne: 'Takk 17h · Soirée 21h'
  },

  /* ----- Verset et mot d'accueil (null pour masquer le verset) ----- */
  verset: {
    arabe: 'وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    francais: '« Et Il a mis entre vous de l’affection et de la bonté. »',
    reference: 'Sourate Ar-Rûm · verset 21'
  },
  accueil: 'C’est avec une immense joie que nous vous invitons à célébrer notre union. Votre présence rendra ce moment encore plus précieux.',

  /* ----- Calendrier « Le grand jour » ----- */
  grandJour: {
    titre: 'Le grand jour',
    texte: 'Parmi tous les jours de notre vie, celui-ci portera nos deux noms.'
  },

  /* ----- Notre histoire (un paragraphe par ligne du tableau) ----- */
  histoire: {
    surtitre: 'Notre histoire',
    titre: 'Une évidence',
    paragraphes: [
      'Depuis notre rencontre, notre histoire est bien plus qu’une histoire d’amour : une complicité qui grandit chaque jour.',
      'Aujourd’hui, le cœur plein de joie, nous franchissons une nouvelle étape, main dans la main, pour la vie.'
    ]
  },

  /* ----- Galerie (carrousel) ----- */
  galerie: {
    surtitre: 'Galerie',
    titre: 'Nos précieux instants',
    photos: [
      'photos/exemple-1.svg',
      'photos/exemple-2.svg',
      'photos/exemple-3.svg'
    ]
  },

  /* ----- Compte à rebours ----- */
  rebours: {
    surtitre: 'Le grand jour approche',
    titre: 'Notre mariage',
    apres: 'Merci d’avoir partagé ce jour avec nous'   // affiché une fois la date passée
  },

  /* ----- Programme : autant d'étapes que vous voulez -----
     icone : 'mosquee', 'bague', 'musique', 'repas', 'coeur' ou 'verre'
     photo : facultative ('' = un grand médaillon avec l'icône) */
  programme: {
    titre: 'Notre programme',
    sousTitre: 'Une journée de foi, d’amour et de partage',
    etapes: [
      { moment: 'En fin d’après-midi', titre: 'Takk', heure: '17h00', texte: 'Célébration religieuse de notre union', icone: 'mosquee', photo: '' },
      { moment: 'Le soir', titre: 'Soirée', heure: 'À partir de 21h00', texte: 'Une soirée conviviale pour célébrer ensemble', icone: 'musique', photo: '' }
    ]
  },

  /* ----- Lieu : carte, Google Maps et Yango ----- */
  itineraire: {
    titre: 'Le lieu',
    yango: true,
    contacts: [                          // [] pour ne pas afficher de numéros
      { nom: 'Famille', tel: '+221 77 000 00 00' }
    ]
  },

  /* ----- Confirmation de présence -----
     mode 'whatsapp' : l'invité vous envoie sa réponse sur WhatsApp (aucune installation)
     mode 'drive'    : réponses enregistrées dans le CSV du Drive (album Shams Studio requis)
     null pour masquer la section */
  presence: {
    mode: 'whatsapp',
    whatsapp: '221770000000',            // numéro sans + ni espaces
    album: '',                           // mode 'drive' : lien de l'album (ex. 'mariage-moussa-et-awa')
    dateLimite: 'Merci de répondre avant le 1er juin 2027'
  },

  /* ----- Album photo après le mariage (null pour masquer) ----- */
  album: null,          // ex. : { lien: 'mariage-moussa-et-awa', texte: 'Retrouvez les photos du mariage.' }

  /* ----- Merci ----- */
  merci: {
    titre: 'Merci du fond du cœur',
    photo: 'photos/exemple-merci.svg',
    paragraphes: [
      'Merci pour votre amour, vos prières et votre présence à nos côtés.',
      'Que vous soyez près de nous ou loin, chacun de vous a une place dans notre histoire.'
    ]
  }
};
