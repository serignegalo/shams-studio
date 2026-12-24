/* Moteur de l'invitation : construit la page à partir de config.js.
   Rien à modifier ici pour une nouvelle invitation. */
(() => {
  const C = window.INVITATION;
  const racine = document.getElementById('invitation');
  if (!C || !racine) return;

  /* ----- Outils ----- */
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const paras = (liste, cls = 'texte') => (liste || []).map(p => `<p class="${cls}">${esc(p)}</p>`).join('');

  // Heure de Dakar = UTC : on lit la date comme UTC et on l'affiche en UTC
  const DATE = new Date(C.date + (C.date.length <= 16 ? ':00Z' : 'Z'));
  const fmt = o => new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', ...o }).format(DATE);
  const majuscule = t => t.charAt(0).toUpperCase() + t.slice(1);
  const dateLongue = majuscule(fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
  const heure = fmt({ hour: '2-digit', minute: '2-digit' }).replace(':', 'h').replace(/h00$/, 'h');
  const { lui, elle } = C.maries;
  const noms = `${esc(lui)} <i>&amp;</i> ${esc(elle)}`;
  const lieuComplet = [C.lieu.nom, C.lieu.precision].filter(Boolean).join(', ');

  /* ----- Couleurs ----- */
  const coul = C.couleurs || {};
  for (const [cle, val] of Object.entries(coul)) document.documentElement.style.setProperty('--' + cle, val);

  /* ----- Icônes ----- */
  const ICONES = {
    mosquee: '<path d="M12 3c2.5 2 5 3.3 5 6.5V11H7V9.5C7 6.3 9.5 5 12 3zM12 1v2M5 21V11h14v10M3 21h18M10 21v-4a2 2 0 0 1 4 0v4M3.5 21V8.5M20.5 21V8.5M3.5 8.5l-.8-1.5h1.6zM20.5 8.5l-.8-1.5h1.6z"/>',
    bague: '<circle cx="12" cy="14.5" r="6.5"/><path d="M9 4h6l-3 4zM9 4l3 4 3-4"/>',
    musique: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    repas: '<path d="M4 3v7a3 3 0 0 0 3 3v8M7 3v7M10 3v7a3 3 0 0 1-3 3M17 21V3c-2.5 1.5-3.5 4-3.5 8h3.5"/>',
    coeur: '<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.2 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    verre: '<path d="M8 3h8l-.6 6a3.4 3.4 0 0 1-6.8 0zM12 12.4V20M8.5 21h7"/>'
  };
  const icone = nom => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[nom] || ICONES.coeur}</svg>`;
  const rose = '<div class="separateur" aria-hidden="true"><span></span><svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.2 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg><span></span></div>';

  /* ----- Sections ----- */
  const S = [];
  const nav = [];

  // Ouverture : enveloppe
  const O = C.ouverture || {};
  S.push(`
  <div class="ouverture" id="ouverture" role="dialog" aria-modal="true" aria-label="Invitation de ${esc(lui)} et ${esc(elle)}">
    <div class="ouverture-contenu">
      ${O.bismillah ? '<p class="bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>' : ''}
      ${(O.etiquettes || []).length ? `<p class="etiquettes">${O.etiquettes.map(e => `<span>${esc(e)}</span>`).join('')}</p>` : ''}
      <span class="filet" aria-hidden="true"></span>
      <p class="ouverture-noms">${noms}</p>
      <p class="petites-capitales">${esc(dateLongue)}</p>
      <span class="filet" aria-hidden="true"></span>
      <button class="enveloppe" id="ouvrir" type="button" aria-label="Ouvrir l’invitation">
        <span class="env-fond"></span>
        <span class="env-carte"><span>${esc(O.titre || 'Vous êtes invités')}</span></span>
        <span class="env-poche"></span>
        <span class="env-rabat"></span>
        <span class="env-cachet">${esc(C.maries.initiales || '')}</span>
      </button>
      <p class="consigne">${esc(O.consigne || 'Touchez pour ouvrir')}</p>
    </div>
  </div>`);

  // Grande photo
  const H = C.heros || {};
  S.push(`
  <header class="heros" id="haut">
    <div class="heros-photos">
      <img src="${esc(H.photo)}" alt="" style="object-position:${esc(H.position || 'center')}">
      ${H.photo2 ? `<img src="${esc(H.photo2)}" alt="" style="object-position:${esc(H.position2 || 'center')}">` : ''}
    </div>
    <div class="heros-carte">
      <p class="petites-capitales">${esc(H.surtitre || 'Nous nous marions')}</p>
      <h1 class="heros-noms">${noms}</h1>
      ${C.maries.familles ? `<p class="heros-familles">${esc(C.maries.familles)}</p>` : ''}
      <p class="petites-capitales">${esc(dateLongue)} · ${esc(C.lieu.nom)}</p>
      ${H.ligne ? `<p class="heros-ligne"><span></span>${esc(H.ligne)}<span></span></p>` : ''}
    </div>
    <a class="defiler" href="#accueil" aria-label="Découvrir l’invitation"><span></span></a>
  </header>`);

  // Verset et accueil
  if (C.verset || C.accueil) {
    const V = C.verset;
    S.push(`
  <section class="section section-sable" id="accueil">
    ${V ? `<p class="verset-arabe" lang="ar" dir="rtl">﴿ ${esc(V.arabe)} ﴾</p>
    <p class="verset">${esc(V.francais)}</p>
    <p class="verset-ref">${esc(V.reference)}</p>
    <span class="filet filet-court" aria-hidden="true"></span>` : ''}
    ${paras([].concat(C.accueil || []), 'accueil')}
  </section>`);
  }

  // Calendrier
  if (C.grandJour) {
    const lundi = new Date(DATE);
    lundi.setUTCDate(DATE.getUTCDate() - ((DATE.getUTCDay() + 6) % 7));
    const jours = Array.from({ length: 7 }, (_, i) => { const d = new Date(lundi); d.setUTCDate(lundi.getUTCDate() + i); return d; });
    const nomJour = d => new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', weekday: 'short' }).format(d).replace('.', '');
    S.push(`
  <section class="section" id="date">
    <h2>${esc(C.grandJour.titre)}</h2>
    <p class="sous-titre">${esc(C.grandJour.texte)}</p>
    <p class="mois"><span>${esc(fmt({ month: 'long', year: 'numeric' }))}</span></p>
    <div class="semaine">
      ${jours.map(d => {
        const jj = d.getUTCDate() === DATE.getUTCDate();
        return `<div class="${jj ? 'jour-j' : ''}"><span>${esc(nomJour(d))}</span><strong>${d.getUTCDate()}</strong>${jj ? '<svg viewBox="0 0 60 56" aria-hidden="true"><path d="M30 53S3 37 3 18A14 14 0 0 1 30 11a14 14 0 0 1 27 7c0 19-27 35-27 35z"/></svg>' : ''}</div>`;
      }).join('')}
    </div>
    ${rose}
  </section>`);
  }

  // Histoire
  if (C.histoire) {
    nav.push(['histoire', 'Histoire']);
    S.push(`
  <section class="section section-sable" id="histoire">
    <p class="surtitre">${esc(C.histoire.surtitre)}</p>
    <h2>${esc(C.histoire.titre)}</h2>
    <div class="lettre">
      ${paras(C.histoire.paragraphes)}
      <p class="signature">${esc(lui)} &amp; ${esc(elle)}</p>
    </div>
  </section>`);
  }

  // Galerie
  const photos = C.galerie?.photos || [];
  if (photos.length) {
    nav.push(['galerie', 'Galerie']);
    S.push(`
  <section class="section" id="galerie">
    <p class="surtitre">${esc(C.galerie.surtitre)}</p>
    <h2>${esc(C.galerie.titre)}</h2>
    <div class="carrousel" aria-roledescription="carrousel">
      <div class="cadre-or">
        ${photos.map((p, i) => `<img class="diapo${i ? '' : ' active'}" src="${esc(p)}" alt="${esc(lui)} et ${esc(elle)}, photo ${i + 1}"${i ? ' loading="lazy"' : ''}>`).join('')}
      </div>
      ${photos.length > 1 ? `<button class="fleche fleche-g" type="button" aria-label="Photo précédente">‹</button>
      <button class="fleche fleche-d" type="button" aria-label="Photo suivante">›</button>` : ''}
    </div>
    ${photos.length > 1 ? `<div class="points">${photos.map((_, i) => `<button type="button" class="${i ? '' : 'active'}" data-i="${i}" aria-label="Photo ${i + 1}"></button>`).join('')}</div>` : ''}
  </section>`);
  }

  // Compte à rebours
  if (C.rebours) {
    S.push(`
  <section class="section section-sable" id="rebours">
    <p class="surtitre">${esc(C.rebours.surtitre)}</p>
    <h2>${esc(C.rebours.titre)}</h2>
    <p class="petites-capitales accent">${esc(dateLongue)} · ${esc(heure)} · ${esc(C.lieu.nom)}</p>
    <div class="compteur" id="compteur">
      ${['Jours', 'Heures', 'Min', 'Sec'].map(u => `<div><strong>--</strong><span>${u}</span></div>`).join('')}
    </div>
    <p class="rebours-fin" id="rebours-fin" hidden>${esc(C.rebours.apres)}</p>
    <button class="bouton bouton-contour" id="agenda" type="button">Ajouter à mon calendrier</button>
  </section>`);
  }

  // Programme
  const etapes = C.programme?.etapes || [];
  if (etapes.length) {
    nav.push(['programme', 'Programme']);
    S.push(`
  <section class="section" id="programme">
    ${rose}
    <h2>${esc(C.programme.titre)}</h2>
    <p class="sous-titre">${esc(C.programme.sousTitre)}</p>
    <p class="mois"><span>${esc(dateLongue)}</span></p>
    <ol class="etapes">
      ${etapes.map((e, i) => `
      <li class="etape">
        <p class="etape-moment">${icone(e.icone)}${esc(e.moment)}</p>
        <div class="etape-visuel${e.photo ? '' : ' sans-photo'}">
          ${e.photo ? `<img src="${esc(e.photo)}" alt="" loading="lazy">` : ''}
          <span class="etape-icone">${icone(e.icone)}</span>
        </div>
        <h3><span>${String(i + 1).padStart(2, '0')}</span>${esc(e.titre)}</h3>
        <p class="etape-heure">${esc(e.heure)}</p>
        <p class="texte">${esc(e.texte)}</p>
      </li>`).join('')}
    </ol>
  </section>`);
  }

  // Lieu
  if (C.itineraire) {
    nav.push(['lieu', 'Lieu']);
    const { lat, lon } = C.lieu;
    const yango = 'https://yango.go.link/route?' + new URLSearchParams({
      'end-lat': lat, 'end-lon': lon, ref: 'shamstudiosite', adj_t: 'vokme8e_nd9s9z9', lang: 'fr', adj_deeplink_js: 1,
      adj_fallback: `https://yango.com/fr_sn/order/?gto=${lon},${lat}&ref=shamstudiosite`
    });
    const contacts = C.itineraire.contacts || [];
    S.push(`
  <section class="section section-sable" id="lieu">
    <p class="surtitre">Comment nous rejoindre</p>
    <h2>${esc(C.itineraire.titre || 'Le lieu')}</h2>
    <div class="carte-lieu">
      <div class="carte-lieu-tete">
        ${H.ligne ? `<p class="petites-capitales">${esc(H.ligne)}</p>` : ''}
        <p class="lieu-nom">${esc(C.lieu.nom)}</p>
        ${C.lieu.precision ? `<p class="lieu-precision">${esc(C.lieu.precision)}</p>` : ''}
      </div>
      <iframe src="https://www.google.com/maps?q=${lat},${lon}&z=16&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Carte : ${esc(lieuComplet)}"></iframe>
      <div class="carte-lieu-boutons">
        <a href="https://www.google.com/maps/search/?api=1&query=${lat},${lon}" target="_blank" rel="noopener">Google Maps</a>
        ${C.itineraire.yango ? `<a class="yango" href="${esc(yango)}">Y aller avec Yango</a>` : ''}
      </div>
    </div>
    ${contacts.length ? `<div class="contacts">${contacts.map(c => `<a class="tel" href="tel:${esc(c.tel.replace(/[^\d+]/g, ''))}"><span>${esc(c.nom)}</span>${esc(c.tel)}</a>`).join('')}</div>` : ''}
  </section>`);
  }

  // Présence
  const P = C.presence;
  if (P) {
    nav.push(['presence', 'Réponse']);
    S.push(`
  <section class="section" id="presence">
    <p class="surtitre">Confirmation de présence</p>
    <h2>Serez-vous des nôtres ?</h2>
    ${P.dateLimite ? `<p class="sous-titre">${esc(P.dateLimite)}</p>` : ''}
    <form class="formulaire" id="formulaire" novalidate>
      <label class="piege" aria-hidden="true">Ne pas remplir <input name="site" tabindex="-1" autocomplete="off"></label>
      <label>Nom complet<input name="nom" required autocomplete="name" maxlength="120"></label>
      <fieldset>
        <legend>Serez-vous présent·e ?</legend>
        <div class="choix-groupe">
          <label class="choix"><input type="radio" name="present" value="oui"> Oui, avec joie</label>
          <label class="choix"><input type="radio" name="present" value="non"> J’ai un empêchement</label>
        </div>
      </fieldset>
      <label>Un mot pour les mariés (facultatif)<textarea name="message" rows="3" maxlength="1000"></textarea></label>
      <p class="formulaire-erreur" id="formulaire-erreur" role="alert" hidden></p>
      <button class="bouton" type="submit">${P.mode === 'whatsapp' ? 'Envoyer sur WhatsApp' : 'Confirmer ma présence'}</button>
    </form>
    <p class="merci-reponse" id="merci-reponse" hidden></p>
  </section>`);
  }

  // Album
  if (C.album?.lien) {
    S.push(`
  <section class="section section-sable" id="album">
    <p class="surtitre">L’album photo</p>
    <h2>Revivez la journée</h2>
    <p class="sous-titre">${esc(C.album.texte || '')}</p>
    <a class="bouton" href="../../galeries/galerie.html?g=${encodeURIComponent(C.album.lien)}">Voir l’album</a>
  </section>`);
  }

  // Merci
  if (C.merci) {
    nav.push(['merci', 'Merci']);
    S.push(`
  <section class="section section-fonce" id="merci">
    <h2>${esc(C.merci.titre)}</h2>
    ${C.merci.photo ? `<div class="arche"><img src="${esc(C.merci.photo)}" alt="${esc(lui)} et ${esc(elle)}" loading="lazy"></div>` : ''}
    ${paras(C.merci.paragraphes)}
    <p class="pied">${esc(lui)} &amp; ${esc(elle)} · ${esc(fmt({ day: 'numeric', month: 'long', year: 'numeric' }))}</p>
    <p class="credit">Invitation réalisée par <a href="../../">Shams Studio</a></p>
  </section>`);
  }

  // Menu et musique
  S.push(`<nav class="menu" aria-label="Sections">${nav.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</nav>`);
  if (C.musique) S.push(`<button class="bouton-musique" id="bouton-musique" type="button" aria-label="Couper la musique" aria-pressed="true"><span></span><span></span><span></span><span></span></button><audio id="audio" src="${esc(C.musique)}" loop preload="auto"></audio>`);

  // Pétales qui tombent
  S.push(`<div class="petales" aria-hidden="true">${Array.from({ length: 14 }, (_, i) =>
    `<i style="--x:${(i * 7.3 + 3) % 100}%;--d:${11 + (i * 5) % 9}s;--t:-${(i * 3.7) % 14}s;--s:${0.6 + (i % 4) * 0.2}"></i>`).join('')}</div>`);

  racine.classList.toggle('noms-longs', (lui + elle).length > 11); // noms longs : plus petits, sur une ligne
  racine.innerHTML = S.join('\n');

  /* ===== Comportements ===== */

  // Ouverture
  const audio = $('#audio');
  function ouvrir() {
    document.body.classList.add('ouverte');
    if (audio) audio.play().catch(() => majMusique(false));
    setTimeout(() => {
      document.body.classList.remove('fermee');
      $('#ouverture').hidden = true;
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1900);
  }
  $('#ouvrir').addEventListener('click', ouvrir);

  // Musique
  function majMusique(joue) {
    const b = $('#bouton-musique');
    if (!b) return;
    b.classList.toggle('arret', !joue);
    b.setAttribute('aria-pressed', joue);
    b.setAttribute('aria-label', joue ? 'Couper la musique' : 'Mettre la musique');
  }
  if (audio) {
    $('#bouton-musique').addEventListener('click', () => audio.paused ? audio.play() : audio.pause());
    audio.addEventListener('play', () => majMusique(true));
    audio.addEventListener('pause', () => majMusique(false));
  }

  // Apparition au défilement
  const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vu'); obs.unobserve(e.target); } }), { threshold: 0.15 });
  $$('.section').forEach(s => obs.observe(s));

  // Menu : section en cours
  const liens = $$('.menu a');
  const obsMenu = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) liens.forEach(a => a.classList.toggle('actif', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  nav.forEach(([id]) => obsMenu.observe(document.getElementById(id)));

  // Carrousel
  const diapos = $$('.diapo'), points = $$('.points button');
  let n = 0, minuterie;
  function montre(i) {
    n = (i + diapos.length) % diapos.length;
    diapos.forEach((d, k) => d.classList.toggle('active', k === n));
    points.forEach((p, k) => p.classList.toggle('active', k === n));
  }
  const relance = () => { clearInterval(minuterie); minuterie = setInterval(() => montre(n + 1), 5000); };
  if (diapos.length > 1) {
    $('.fleche-g').addEventListener('click', () => { montre(n - 1); relance(); });
    $('.fleche-d').addEventListener('click', () => { montre(n + 1); relance(); });
    points.forEach(p => p.addEventListener('click', () => { montre(+p.dataset.i); relance(); }));
    let x0 = null;
    const cadre = $('.cadre-or');
    cadre.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    cadre.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { montre(n + (dx < 0 ? 1 : -1)); relance(); }
      x0 = null;
    });
    relance();
  }

  // Compte à rebours
  const cases = $$('#compteur strong');
  function tic() {
    const reste = DATE - Date.now();
    if (reste <= 0) { $('#compteur').hidden = true; $('#rebours-fin').hidden = false; $('#agenda').hidden = true; return false; }
    const s = Math.floor(reste / 1000);
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
      .forEach((v, i) => { cases[i].textContent = String(v).padStart(2, '0'); });
    return true;
  }
  if (cases.length && tic()) { const m = setInterval(() => { if (!tic()) clearInterval(m); }, 1000); }

  // Calendrier (.ics)
  $('#agenda')?.addEventListener('click', () => {
    const f = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const fin = new Date(DATE.getTime() + 6 * 3600e3);
    const e = t => String(t).replace(/[\\,;]/g, c => '\\' + c).replace(/\n/g, '\\n');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Shams Studio//Invitation//FR', 'BEGIN:VEVENT',
      `UID:${f(DATE)}-${encodeURIComponent(lui + elle)}@shamstudio.site`, `DTSTAMP:${f(new Date())}`,
      `DTSTART:${f(DATE)}`, `DTEND:${f(fin)}`, `SUMMARY:${e(`Mariage de ${lui} & ${elle}`)}`,
      `LOCATION:${e(lieuComplet)}`, `DESCRIPTION:${e(location.href.split('#')[0])}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    a.download = `mariage-${lui}-${elle}.ics`.toLowerCase();
    document.body.append(a); a.click(); a.remove();
  });

  // Confirmation de présence
  const form = $('#formulaire');
  if (form) {
    const erreur = $('#formulaire-erreur');
    const API = (window.GALERIES_CONFIG || {}).api;
    const remercier = oui => {
      form.hidden = true;
      $('#merci-reponse').hidden = false;
      $('#merci-reponse').textContent = oui ? 'Merci, nous avons hâte de vous voir !' : 'Merci de nous avoir prévenus, vous nous manquerez.';
    };
    form.addEventListener('submit', async ev => {
      ev.preventDefault();
      erreur.hidden = true;
      const champs = Object.fromEntries(new FormData(form));
      const manque = !champs.nom?.trim() ? 'votre nom' : !champs.present ? 'si vous serez présent·e' : '';
      if (manque) { erreur.textContent = `Merci d’indiquer ${manque}.`; erreur.hidden = false; return; }
      const oui = champs.present === 'oui';

      if (P.mode === 'whatsapp') {
        const texte = `Bonjour ${lui} & ${elle} !\n${champs.nom.trim()} — ${oui ? 'Présent·e au mariage, avec joie' : 'Ne pourra pas venir au mariage'}.` +
          (champs.message.trim() ? `\n\n« ${champs.message.trim()} »` : '');
        window.open(`https://wa.me/${P.whatsapp}?text=${encodeURIComponent(texte)}`, '_blank', 'noopener');
        remercier(oui);
        return;
      }

      const bouton = form.querySelector('[type="submit"]');
      bouton.disabled = true;
      bouton.textContent = 'Envoi…';
      try {
        if (!API || !P.album) throw new Error('Réglage manquant');
        const r = await (await fetch(API, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // évite le pré-vol CORS d'Apps Script
          body: JSON.stringify({ type: 'presence', g: P.album, ...champs })
        })).json();
        if (r.erreur) throw new Error(r.erreur);
        remercier(oui);
      } catch {
        bouton.disabled = false;
        bouton.textContent = 'Confirmer ma présence';
        erreur.textContent = 'L’envoi a échoué, merci de réessayer dans un instant.';
        erreur.hidden = false;
      }
    });
  }
})();
