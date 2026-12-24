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
    lui: 'Mamadou',
    elle: 'Oumou',
    initiales: 'M & O',                 // sur le cachet de l'enveloppe
    familles: 'Mamadou Gueye et Oumou Fadiga'
  },

  /* ----- Date et lieu principal ----- */
  date: '2026-12-26T17:00',             // AAAA-MM-JJTHH:MM (heure de Dakar)
  lieu: {
    nom: 'Cité Patte d’Oie',
    precision: 'Dakar',
    lat: 14.747795,
    lon: -17.437218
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
    etiquettes: ['Takk Diakk · 17h', 'Sam. 26 déc. 2026'],
    titre: 'Vous êtes invités',
    consigne: 'Touchez pour ouvrir'
  },

  /* ----- Grande photo du haut ----- */
  heros: {
    photo: 'photos/oumou.jpg',
    position: '39% 25%',                // cadrage de la photo (object-position)
    photo2: 'photos/mamadou.jpg',       // 2e portrait, affiché à côté du premier
    position2: '26% 5%',
    surtitre: 'Nous nous marions',
    ligne: 'Takk Diakk à 17h'
  },

  /* ----- Verset et mot d'accueil (null pour masquer le verset) ----- */
  verset: {
    arabe: 'وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    francais: '« Et Il a mis entre vous de l’affection et de la bonté. »',
    reference: 'Sourate Ar-Rûm · verset 21'
  },
  accueil: [
    'Alhamdoulilah ! C’est avec une immense joie et beaucoup d’émotion que nous vous annonçons une heureuse nouvelle : notre union se concrétise, InchaAllah !',
    'À cette occasion, Monsieur et Madame Gueye ont le plaisir de vous inviter à célébrer leur mariage.'
  ],

  /* ----- Calendrier « Le grand jour » ----- */
  grandJour: {
    titre: 'Le grand jour',
    texte: 'Parmi tous les jours de notre vie, celui-ci portera nos deux noms.'
  },

  /* ----- Notre histoire (un paragraphe par ligne du tableau) ----- */
  histoire: null,

  /* ----- Galerie (carrousel) ----- */
  galerie: {
    surtitre: 'Les mariés',
    titre: 'Mamadou & Oumou',
    photos: ['photos/oumou.jpg', 'photos/mamadou.jpg']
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
    sousTitre: '',
    etapes: [
      { moment: 'En fin d’après-midi', titre: 'Takk Diakk', heure: '17h00', texte: 'Célébration religieuse de notre union', icone: 'mosquee', photo: '' }
    ]
  },

  /* ----- Lieu : carte, Google Maps et Yango ----- */
  itineraire: {
    titre: 'Le lieu',
    yango: true,
    contacts: []                         // ex. : [{ nom: 'Famille', tel: '+221 77 000 00 00' }]
  },

  /* ----- Confirmation de présence -----
     mode 'whatsapp' : l'invité vous envoie sa réponse sur WhatsApp (aucune installation)
     mode 'drive'    : réponses enregistrées dans le CSV du Drive (album Shams Studio requis)
     null pour masquer la section */
  presence: null,  // ex. : { mode: 'whatsapp', whatsapp: '221770000000', album: '', dateLimite: '' }

  /* ----- Album photo après le mariage (null pour masquer) ----- */
  album: null,          // ex. : { lien: 'mariage-moussa-et-awa', texte: 'Retrouvez les photos du mariage.' }

  /* ----- Merci ----- */
  merci: {
    titre: 'Merci du fond du cœur',
    photo: '',
    paragraphes: [
      'Nous espérons sincèrement vous compter parmi nous pour partager ce merveilleux moment.',
      'Fi Dunya wal akhira, InchaAllah.'
    ]
  }
};
