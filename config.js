/* =====================================================================
   CONFIGURATION DU SITE — c'est le SEUL fichier à modifier
   ---------------------------------------------------------------------
   ⚠️ Ce site est public sur GitHub Pages : ne mets ici AUCUN mot de passe.
   ===================================================================== */

window.SITE = {
  // --- Les prénoms --------------------------------------------------
  herName: "Melshi",
  fromName: "Celui qui t'aime", // signature de la lettre (ou ton prénom)
  certificateNames: "Franck Vainqueur & Melshi", // noms écrits sur le certificat de couple

  // --- Musique ------------------------------------------------------
  // "noel"  : chant de Noël joué à l'ouverture du site (quand elle ouvre le cadeau).
  //           Dépose ton fichier dans music/ (ex : music/noel.mp3).
  //           S'il est absent, une petite mélodie "Jingle Bells" est jouée automatiquement.
  // "amour" : musique qui prend le relais quand elle dit OUI.
  music: {
    noel: "music/noel.mp3",
    amour: "music/amoureux.mp3",
  },

  // --- Photos -------------------------------------------------------
  // Dépose tes photos dans le dossier photos/ puis ajoute une ligne par photo.
  // Formats conseillés : .jpg / .jpeg / .webp (moins de 1 Mo chacune si possible).
  photos: [
    { src: "photos/photo1.jpg", caption: "Même sans le vouloir, tu fais fleurir mes journées 🌼" },
    { src: "photos/photo2.jpg", caption: "Melshi, mon cadeau du ciel ✨" },
    { src: "photos/photo3.jpg", caption: "Une fleur pour cacher ton sourire… c'est pourtant lui que je préfère 🌸" },
    { src: "photos/photosdouble.jpg", caption: "Toi et moi, en violet — comme si le ciel avait déjà choisi 💜" },
  ],

  // --- Vidéos -------------------------------------------------------
  // Dépose tes vidéos dans le dossier videos/ (format .mp4, moins de 50 Mo chacune :
  // GitHub refuse les fichiers de plus de 100 Mo).
  // "poster" = image affichée avant la lecture (optionnel).
  // "webm"   = copie de secours (optionnel). Pour la créer :
  //            ffmpeg -i videos/x.mp4 -c:v libvpx-vp9 -crf 34 -b:v 0 -c:a libopus videos/x.webm
  videos: [
    {
      src: "videos/melshi.mp4",
      webm: "videos/melshi.webm", // copie de secours pour les navigateurs qui ne lisent pas le MP4
      poster: "photos/video-apercu.jpg",
      caption:
        "Ta voix ne gagnera peut-être jamais un concours de chant 😄… mais quand tu parles, elle devient ma mélodie préférée. J'aime tellement t'entendre 🥰",
    },
  ],

  // --- Compte à rebours ---------------------------------------------
  // Laisse "" pour compter jusqu'à Noël, puis jusqu'au Nouvel An, automatiquement,
  // ou mets une date précise, ex : "2026-12-31T23:59:00"
  countdownDate: "",

  // --- Réponse par WhatsApp -----------------------------------------
  // Ton numéro au format international SANS le "+" ni espaces (ex : 243812345678).
  // Sa réponse (Oui ou Non) et son souhait t'arriveront directement sur ce numéro.
  // Si tu laisses "", WhatsApp s'ouvrira quand même mais elle devra choisir le contact.
  whatsappNumber: "243891754005",

  // --- Notification Telegram (optionnel) ----------------------------
  // Pour être prévenu de sa réponse même si elle n'envoie rien.
  // Attention : le token sera visible publiquement. Utilise un bot dédié à ce site.
  telegram: {
    botToken: "",
    chatId: "",
  },
};
