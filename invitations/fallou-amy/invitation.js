(() => {
  // Réglages de l'invitation
  const DEBUT = new Date('2026-12-19T16:30:00Z'); // 16 h 30 à Dakar (UTC+0)
  const FIN = new Date('2026-12-20T00:00:00Z');
  const TITRE = 'Mariage d’El Fallou Dioum & Amy Gueye';
  const LIEU = 'Cité Fadia, derrière le Lycée LPA';
  const ALBUM = 'mariage-fallou-et-amy'; // lien de l'album dans les galeries
  const API = (window.GALERIES_CONFIG || {}).api;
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

  /* ----- Compte à rebours ----- */
  const unites = {};
  document.querySelectorAll('[data-unite]').forEach(el => { unites[el.dataset.unite] = el; });
  const deux = n => String(n).padStart(2, '0');
  function tic() {
    const reste = DEBUT - Date.now();
    if (reste <= 0) {
      $('compteur').hidden = true;
      const fin = $('rebours-fin');
      fin.hidden = false;
      fin.textContent = Date.now() < FIN.getTime() ? 'C’est aujourd’hui !' : 'Merci d’avoir partagé ce jour avec nous';
      return false;
    }
    const s = Math.floor(reste / 1000);
    unites.jours.textContent = Math.floor(s / 86400);
    unites.heures.textContent = deux(Math.floor(s / 3600) % 24);
    unites.minutes.textContent = deux(Math.floor(s / 60) % 60);
    unites.secondes.textContent = deux(s % 60);
    return true;
  }
  if (tic()) { const minuteur = setInterval(() => { if (!tic()) clearInterval(minuteur); }, 1000); }

  /* ----- Calendrier ----- */
  const format = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const details = `El Fallou Dioum & Amy Gueye ont la joie de vous inviter à leur mariage, à partir de 16 h 30.\n${location.href.split('#')[0]}`;
  if ($('agenda-google')) $('agenda-google').href = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE', text: TITRE, dates: `${format(DEBUT)}/${format(FIN)}`, location: LIEU, details
  });
  $('agenda-ics')?.addEventListener('click', () => {
    const echapper = t => t.replace(/[\\,;]/g, c => '\\' + c).replace(/\n/g, '\\n');
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Shams Studio//Invitation//FR', 'BEGIN:VEVENT',
      `UID:fallou-amy-20261219@shamstudio.site`, `DTSTAMP:${format(new Date())}`,
      `DTSTART:${format(DEBUT)}`, `DTEND:${format(FIN)}`,
      `SUMMARY:${echapper(TITRE)}`, `LOCATION:${echapper(LIEU)}`, `DESCRIPTION:${echapper(details)}`,
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mariage-fallou-amy.ics';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  });

  /* ----- Confirmation de présence ----- */
  const form = $('formulaire');
  const erreur = $('formulaire-erreur');

  form.addEventListener('submit', async e => {
    e.preventDefault();
    erreur.hidden = true;
    const champs = Object.fromEntries(new FormData(form));
    const manque = !champs.nom?.trim() ? 'votre nom' : !champs.present ? 'si vous serez présent·e' : '';
    if (manque) { erreur.textContent = `Merci d’indiquer ${manque}.`; erreur.hidden = false; return; }
    if (!API) { erreur.textContent = 'L’envoi n’est pas disponible pour le moment.'; erreur.hidden = false; return; }
    const bouton = form.querySelector('[type="submit"]');
    bouton.disabled = true;
    bouton.textContent = 'Envoi…';
    try {
      const rep = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // évite le pré-vol CORS d'Apps Script
        body: JSON.stringify({ type: 'presence', g: ALBUM, ...champs })
      });
      const r = await rep.json();
      if (r.erreur) throw new Error(r.erreur);
      form.hidden = true;
      $('merci').hidden = false;
      $('merci').textContent = champs.present === 'oui' ? 'Merci, nous avons hâte de vous voir !' : 'Merci de nous avoir prévenus, vous nous manquerez.';
    } catch (err) {
      bouton.disabled = false;
      bouton.textContent = 'Confirmer ma présence';
      erreur.textContent = 'L’envoi a échoué, merci de réessayer dans un instant.';
      erreur.hidden = false;
    }
  });
})();
