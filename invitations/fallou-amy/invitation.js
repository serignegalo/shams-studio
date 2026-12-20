(() => {
  const MUSIQUE = 'tvqTdceUYu0'; // identifiant de la vidéo YouTube (vide = pas de musique)

  const $ = id => document.getElementById(id);

  /* ----- Musique (lecteur YouTube, préparé avant l'ouverture) ----- */
  let lecteur = null, lecteurPret = false, musiqueVoulue = false;
  function jouer() {
    musiqueVoulue = true;
    if (!lecteurPret) return; // démarrera dès que le lecteur est prêt
    $('musique').hidden = false;
    $('musique-note').hidden = true;
    lecteur.playVideo();
  }
  function couper() {
    musiqueVoulue = false;
    if (lecteurPret) lecteur.pauseVideo();
    $('musique').hidden = true;
    $('musique-note').hidden = false;
  }
  if (MUSIQUE) {
    window.onYouTubeIframeAPIReady = () => {
      $('musique').hidden = false; // caché derrière les portes le temps du chargement
      lecteur = new YT.Player('lecteur-youtube', {
        width: 200, height: 200, videoId: MUSIQUE, host: 'https://www.youtube-nocookie.com',
        playerVars: { playsinline: 1, rel: 0, loop: 1, playlist: MUSIQUE },
        events: {
          onReady: () => { lecteurPret = true; if (musiqueVoulue) jouer(); },
          onError: () => { lecteurPret = false; $('musique').hidden = true; $('musique-note').hidden = true; }
        }
      });
    };
    const api = document.createElement('script');
    api.src = 'https://www.youtube.com/iframe_api';
    document.head.append(api);
    $('musique-fermer').addEventListener('click', couper);
    $('musique-note').addEventListener('click', jouer);
  }

  /* ----- Enveloppe ----- */
  function ouvrir() {
    if (MUSIQUE) jouer();
    document.body.classList.add('ouverte');
    setTimeout(() => {
      document.body.classList.remove('fermee');
      $('enveloppe').hidden = true;
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2200);
  }
  $('ouvrir').addEventListener('click', ouvrir);
  $('enveloppe').addEventListener('click', e => { if (e.target.closest('.porte, .medaillon')) ouvrir(); });
})();
