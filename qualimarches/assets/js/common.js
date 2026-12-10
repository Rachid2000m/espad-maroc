/* ---------------------------------------------------------
   QualiMarchés — composants et utilitaires communs
   (en-tête, pied de page, icônes, modales, stockage local,
   formatage, cartes d'opportunités).
   --------------------------------------------------------- */
(function () {
  const C = window.QM_CONFIG;
  const D = window.QM_DATA;

  // ================= Icônes =================
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    building: '<path d="M3 21h18M5 21V10M19 21V10M9.5 21V10M14.5 21V10M2 10l10-6 10 6"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3.5 3 3.5 6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    shield: '<path d="M12 3 20 6v6c0 5-3.5 8.5-8 9.5C7.5 20.5 4 17 4 12V6z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1.5S10 8 12 8c2 0 6 0 6-1.5S14 4 12 8"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    seal: '<circle cx="12" cy="9" r="6"/><path d="m9 14.5-1.5 6.5 4.5-2.5 4.5 2.5-1.5-6.5"/><path d="m9.5 9 1.7 1.7L14.5 7.5"/>',
    scale: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
    gauge: '<path d="m12 14 4-4"/><path d="M3.5 18a9 9 0 1 1 17 0"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 6-9 16-10-1 10-4 16-9 17Z"/><path d="M4 21c3-5 7-8 11-10"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    filter: '<path d="M3 5h18M6 12h12M10 19h4"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  const FILL = {
    whatsapp: '<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.66a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41"/>',
    linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.85V21H9z"/>',
    facebook: '<path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8 1-.8z"/>',
    youtube: '<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9L15.6 12z"/>'
  };
  function icon(name) {
    if (FILL[name]) return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${FILL[name]}</svg>`;
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ""}</svg>`;
  }

  // ================= Formatage =================
  const DAY = 86400000;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const addDays = (n) => new Date(today.getTime() + n * DAY);
  const pad = (n) => String(n).padStart(2, "0");
  const fmtDate = (d) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  const fmtLong = (d) => d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  const nf0 = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
  const nf2 = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtNum = (n) => nf0.format(n);
  const fmtDH = (n, dec) => (dec ? nf2.format(n) : nf0.format(n)) + " DH";
  const fmtMDH = (n) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 }).format(n / 1e6) + " M DH";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const plural = (n, one, many) => `${fmtNum(n)} ${n > 1 ? many : one}`;

  // Enrichit les opportunités avec des dates réelles
  D.opportunites.forEach((o) => {
    o.datePub = addDays(-o.pub);
    o.dateLimite = addDays(o.limite);
    o.isNew = o.pub <= 2;
  });
  const domaine = (id) => D.domaines.find((d) => d.id === id) || { label: id, icon: "file" };
  const byId = (id) => D.opportunites.find((o) => String(o.id) === String(id));

  // ================= Stockage local =================
  const store = {
    get(key) { try { return JSON.parse(localStorage.getItem("qm_" + key)) || []; } catch (e) { return []; } },
    set(key, val) { try { localStorage.setItem("qm_" + key, JSON.stringify(val)); } catch (e) { /* stockage indisponible */ } },
    has(key, id) { return this.get(key).map(String).includes(String(id)); },
    toggle(key, id) {
      const list = this.get(key).map(String);
      const i = list.indexOf(String(id));
      if (i >= 0) list.splice(i, 1); else list.push(String(id));
      this.set(key, list);
      return i < 0;
    }
  };

  const session = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* indisponible */ } }
  };

  // ================= Toast =================
  let toastTimer;
  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2600);
  }

  // ================= Modale =================
  function openModal(html, opts = {}) {
    closeModal();
    const m = document.createElement("div");
    m.className = "modal is-open";
    m.innerHTML = `<div class="modal-backdrop" data-close></div>
      <div class="modal-dialog ${opts.wide ? "wide" : ""}" role="dialog" aria-modal="true" aria-label="${esc(opts.label || "Fenêtre")}">
        <button class="modal-close" data-close aria-label="Fermer">×</button>${html}</div>`;
    document.body.appendChild(m);
    document.body.style.overflow = "hidden";
    m.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
    const first = m.querySelector("input, select, textarea, button:not(.modal-close), a");
    (first || m.querySelector(".modal-close")).focus();
    return m;
  }
  function closeModal() {
    document.querySelectorAll(".modal").forEach((m) => m.remove());
    document.body.style.overflow = "";
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  function waLink() { return `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(C.whatsappMessage)}`; }
  function openWhatsApp() {
    const m = openModal(`
      <h3>Un accompagnement pour préparer votre soumission</h3>
      <p class="ar" lang="ar">مواكبة لإعداد ملف مشاركتك في طلبات العروض</p>
      <p class="sub" style="margin-top:10px">Analyse du dossier, préparation des pièces et dépôt : notre équipe vous répond sur WhatsApp. Le message est déjà préparé.</p>
      <div class="phone-line">${icon("whatsapp")} ${esc(C.whatsappDisplay)}</div>
      <div style="display:grid;gap:10px">
        <a class="btn btn-teal btn-lg" href="${waLink()}" target="_blank" rel="noopener">Continuer sur WhatsApp ${icon("external")}</a>
        <button class="btn btn-outline" data-copy>${icon("copy")} Copier le numéro</button>
        <a class="btn btn-outline" href="mailto:${esc(C.email)}">${icon("mail")} ${esc(C.email)}</a>
      </div>`, { label: "Accompagnement" });
    m.querySelector("[data-copy]").addEventListener("click", () => {
      (navigator.clipboard ? navigator.clipboard.writeText(C.whatsappDisplay) : Promise.reject()).then(
        () => toast("Numéro copié"), () => toast(C.whatsappDisplay));
    });
  }

  function requireAccount(action) {
    openModal(`
      <h3>Créez votre compte gratuit</h3>
      <p class="sub">Pour ${esc(action)}, connectez-vous ou créez un compte en moins d'une minute.</p>
      <div style="display:grid;gap:10px">
        <a class="btn btn-ink btn-lg" href="inscription.html">Créer un compte gratuitement ${icon("arrow")}</a>
        <a class="btn btn-outline" href="connexion.html">J'ai déjà un compte</a>
      </div>`, { label: "Compte requis" });
  }

  // ================= Alerte =================
  function openAlert(criteria) {
    const summary = criteria && criteria.length ? criteria.map((c) => `<span class="badge badge-teal">${esc(c)}</span>`).join(" ") : `<span class="badge badge-gray">Toutes les opportunités</span>`;
    const m = openModal(`
      <h3>Créer une alerte</h3>
      <p class="sub">Recevez par e-mail les nouvelles opportunités qui correspondent à ces critères.</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px">${summary}</div>
      <form class="form-grid" novalidate>
        <div class="form-field full"><label for="al-name">Nom de l'alerte</label>
          <input class="input" id="al-name" required value="${esc((criteria && criteria[0]) || "Mes missions")}"></div>
        <div class="form-field"><label for="al-mail">E-mail</label>
          <input class="input" id="al-mail" type="email" required placeholder="vous@cabinet.ma"></div>
        <div class="form-field"><label for="al-freq">Fréquence</label>
          <select class="select" id="al-freq"><option>Chaque jour</option><option>Deux fois par semaine</option><option>Chaque semaine</option></select></div>
        <div class="full"><button class="btn btn-blue btn-block btn-lg" type="submit">${icon("bell")} Enregistrer l'alerte</button></div>
        <p class="form-note full" data-msg></p>
      </form>`, { label: "Créer une alerte" });
    m.querySelector("form").addEventListener("submit", (e) => {
      e.preventDefault();
      const mail = m.querySelector("#al-mail");
      if (!mail.value || !mail.checkValidity()) { m.querySelector("[data-msg]").textContent = "Indiquez une adresse e-mail valide."; mail.focus(); return; }
      const alerts = store.get("alertes");
      alerts.push({ nom: m.querySelector("#al-name").value, email: mail.value, freq: m.querySelector("#al-freq").value, criteres: criteria || [], date: new Date().toISOString() });
      store.set("alertes", alerts);
      m.querySelector(".modal-dialog").innerHTML = `<button class="modal-close" data-close aria-label="Fermer">×</button>
        <h3>Alerte enregistrée</h3>
        <div class="alert alert-success" style="margin:14px 0 18px">Vous recevrez les nouvelles opportunités à l'adresse <strong>${esc(mail.value)}</strong> (${esc(alerts[alerts.length - 1].freq.toLowerCase())}).</div>
        <button class="btn btn-ink btn-block" data-close>Continuer</button>`;
    });
  }

  // ================= Badges & cartes =================
  function deadlineBadge(o) {
    const d = o.limite;
    const txt = d <= 0 ? "Clôture aujourd'hui" : d === 1 ? "Limite demain" : `Limite dans ${d} jours`;
    return `<span class="deadline ${d <= 5 ? "urgent" : ""}">${txt}</span>`;
  }
  function badges(o) {
    const b = [`<span class="badge badge-blue">${esc(domaine(o.domaine).label)}</span>`];
    if (o.type === "bc") b.push(`<span class="badge badge-teal">Bon de commande</span>`);
    if (o.type === "prive") b.push(`<span class="badge badge-gold">Consultation privée</span>`);
    if (o.tpe) b.push(`<span class="badge badge-teal" title="Ouvert ou réservé aux TPE/PME">TPE/PME</span>`);
    if (o.dce) b.push(`<span class="badge badge-teal">DCE disponible</span>`);
    if (o.isNew) b.push(`<span class="badge badge-red badge-dot">Nouveau</span>`);
    return b.join("");
  }
  function oppCard(o) {
    const fav = store.has("favoris", o.id), fol = store.has("suivis", o.id);
    return `<article class="opp ${o.type}" data-id="${o.id}">
      <div class="opp-main">
        <div class="opp-top"><span class="opp-ref">${esc(o.ref)}</span>${badges(o)}</div>
        <h3 class="opp-title"><a href="marche.html?id=${o.id}">${esc(o.objet)}</a></h3>
        <div class="opp-facts">
          <div class="fact"><small>Acheteur</small><div>${icon("building")}<span>${esc(o.acheteur)}</span></div></div>
          <div class="fact"><small>Date limite</small><div>${icon("calendar")}<span>${fmtDate(o.dateLimite)} ${esc(o.heure)}</span></div></div>
          <div class="fact"><small>Lieu d'exécution</small><div>${icon("pin")}<span>${esc(o.ville.toUpperCase())}</span></div></div>
          <div class="fact"><small>Procédure</small><div>${icon("file")}<span>${esc(o.procedure)}</span></div></div>
        </div>
      </div>
      <div class="opp-foot">
        <div class="money"><small>Estimation</small><strong>${fmtDH(o.estimation, true)}</strong></div>
        <div class="money caution"><small>Caution provisoire</small><strong>${o.caution ? fmtDH(o.caution, true) : "Non exigée"}</strong></div>
        <div class="opp-actions">
          <button class="btn btn-outline btn-sm btn-fav ${fav ? "is-on" : ""}" data-fav="${o.id}" aria-pressed="${fav}">${icon("star")} ${fav ? "Dans vos favoris" : "Ajouter aux favoris"}</button>
          <button class="btn btn-outline btn-sm btn-follow ${fol ? "is-on" : ""}" data-follow="${o.id}" aria-pressed="${fol}">${fol ? "Marché suivi" : "Suivre ce marché"}</button>
          <a class="btn btn-blue btn-sm" href="marche.html?id=${o.id}">Voir le détail ${icon("arrow")}</a>
        </div>
      </div>
    </article>`;
  }

  // Délégation : favoris / suivi sur toute la page
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-fav]");
    if (f) {
      const on = store.toggle("favoris", f.dataset.fav);
      document.querySelectorAll(`[data-fav="${f.dataset.fav}"]`).forEach((b) => {
        b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on);
        b.innerHTML = `${icon("star")} ${on ? "Dans vos favoris" : "Ajouter aux favoris"}`;
      });
      toast(on ? "Ajouté à vos favoris" : "Retiré de vos favoris");
      document.dispatchEvent(new CustomEvent("qm:favoris"));
      return;
    }
    const s = e.target.closest("[data-follow]");
    if (s) {
      const on = store.toggle("suivis", s.dataset.follow);
      document.querySelectorAll(`[data-follow="${s.dataset.follow}"]`).forEach((b) => {
        b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on);
        b.textContent = on ? "Marché suivi" : "Suivre ce marché";
      });
      toast(on ? "Vous serez averti des reports, rectificatifs et résultats" : "Suivi désactivé");
      return;
    }
    if (e.target.closest("[data-whatsapp]")) { e.preventDefault(); openWhatsApp(); }
  });

  // ================= Illustrations (guides) =================
  const PALETTES = [
    ["#0b1a33", "#13416b", "#d9a441", "#ffffff"],
    ["#0a5f4e", "#0e7c66", "#f7eddb", "#ffffff"],
    ["#f7f2ea", "#ead9b8", "#0b1a33", "#0e7c66"],
    ["#13284d", "#1f4fd1", "#d9a441", "#ffffff"],
    ["#eaf5f1", "#bfe2d6", "#0b1a33", "#0e7c66"],
    ["#3a2a0c", "#b8862e", "#f7eddb", "#ffffff"]
  ];
  function art(kind, i) {
    const [a, b, c, d] = PALETTES[i % PALETTES.length];
    const bg = `<defs><linearGradient id="g${i}${kind}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="200" fill="url(#g${i}${kind})"/>`;
    const deco = `<g opacity=".12" fill="none" stroke="${d}"><rect x="300" y="-20" width="90" height="90" transform="rotate(45 345 25)"/><rect x="300" y="-20" width="90" height="90"/><circle cx="40" cy="190" r="60"/></g>`;
    const shapes = {
      doc: `<g transform="translate(140 28)"><rect width="120" height="150" rx="10" fill="${d}"/><rect x="18" y="22" width="60" height="8" rx="4" fill="${c}"/><rect x="18" y="44" width="84" height="6" rx="3" fill="${a}" opacity=".25"/><rect x="18" y="58" width="74" height="6" rx="3" fill="${a}" opacity=".25"/><rect x="18" y="72" width="84" height="6" rx="3" fill="${a}" opacity=".25"/><circle cx="92" cy="120" r="20" fill="${c}"/><path d="m83 120 6 6 12-12" stroke="${a}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
      seal: `<g transform="translate(200 100)"><circle r="62" fill="${c}"/><circle r="50" fill="none" stroke="${a}" stroke-width="3" stroke-dasharray="4 5"/><text y="-6" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="22" fill="${a}">ISO/IEC</text><text y="22" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="24" fill="${a}">17025</text></g>`,
      shield: `<g transform="translate(150 22)"><path d="M50 0 100 20v42c0 40-22 68-50 82C22 130 0 102 0 62V20Z" fill="${c}"/><path d="m30 74 14 14 28-30" stroke="${a}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      list: `<g transform="translate(120 34)">${[0, 1, 2, 3].map((k) => `<g transform="translate(0 ${k * 34})"><rect width="160" height="24" rx="12" fill="${d}" opacity="${k === 3 ? ".55" : "1"}"/><circle cx="14" cy="12" r="7" fill="${k < 3 ? c : a}"/><rect x="30" y="9" width="${100 - k * 12}" height="6" rx="3" fill="${a}" opacity=".35"/></g>`).join("")}</g>`,
      search: `<g transform="translate(150 40)"><circle cx="45" cy="45" r="40" fill="none" stroke="${c}" stroke-width="12"/><path d="m75 75 30 30" stroke="${c}" stroke-width="14" stroke-linecap="round"/><path d="m28 46 12 12 22-24" stroke="${d}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      people: `<g transform="translate(120 48)"><circle cx="50" cy="30" r="22" fill="${c}"/><path d="M10 110a40 40 0 0 1 80 0z" fill="${c}"/><circle cx="110" cy="30" r="22" fill="${d}"/><path d="M70 110a40 40 0 0 1 80 0z" fill="${d}"/></g>`
    };
    return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">${bg}${deco}${shapes[kind] || shapes.doc}</svg>`;
  }
  function guideCard(g, i) {
    return `<a class="guide-card" href="guide.html?g=${g.slug}">
      <div class="guide-art">${art(g.art, i)}</div>
      <div class="guide-body"><span class="badge badge-teal" style="align-self:flex-start">${esc(g.cat)}</span>
        <h3>${esc(g.titre)}</h3><p>${esc(g.extrait)}</p><span class="read">${g.minutes} min de lecture</span></div></a>`;
  }

  // ================= En-tête / pied de page =================
  function brandHTML(light) {
    const [a, b] = C.nameParts;
    return `<img src="assets/img/logo.svg" alt="" width="36" height="36"><span>${esc(a)}<em>${esc(b)}</em></span>`;
  }
  function header(page) {
    const nav = [
      ["marches", "marches.html", "Appels d'offres"],
      ["bc", "marches.html?type=bc", "Bons de commande"],
      ["partenariats", "partenariats.html", "Partenariats"],
      ["guides", "guides.html", "Guides & FAQ"]
    ];
    const links = nav.map(([k, h, l]) => `<a href="${h}" class="${page === k ? "is-current" : ""}">${l}</a>`).join("");
    const demo = C.demo && !session.get("qm_demo_closed") ? `
      <div class="demo-bar" role="note"><div class="container">
        <span><strong>Version de démonstration :</strong> les opportunités, annonces et chiffres affichés sont des exemples fictifs. Branchez votre source de données pour publier les annonces réelles.</span>
        <button aria-label="Masquer le bandeau" data-demo-close>×</button></div></div>` : "";
    return `${demo}<a class="skip-link" href="#main">Aller au contenu</a>
      <header class="site-header"><div class="container">
        <a class="brand" href="index.html" aria-label="${esc(C.name)} — accueil">${brandHTML()}</a>
        <nav class="main-nav" aria-label="Navigation principale">${links}</nav>
        <div class="header-actions">
          <a class="btn btn-ghost btn-sm" href="connexion.html">Se connecter</a>
          <a class="btn btn-white btn-sm" href="inscription.html">Créer un compte</a>
        </div>
        <button class="nav-toggle" aria-label="Ouvrir le menu" aria-expanded="false" data-nav-toggle>${icon("menu")}</button>
      </div>
      <nav class="mobile-menu" aria-label="Navigation mobile">${nav.map(([k, h, l]) => `<a href="${h}">${l}</a>`).join("")}
        <a class="btn btn-ghost" href="connexion.html">Se connecter</a><a class="btn btn-white" href="inscription.html">Créer un compte</a></nav>
      </header>`;
  }
  function footer() {
    const year = new Date().getFullYear();
    const dom = D.domaines.slice(0, 6).map((d) => `<li><a href="marches.html?domaine=${d.id}">${esc(d.label)}</a></li>`).join("");
    const villes = ["Casablanca", "Rabat", "Marrakech", "Tanger", "Fès", "Agadir"].map((v) => `<li><a href="marches.html?ville=${encodeURIComponent(v)}">Appels d'offres ${v}</a></li>`).join("");
    return `<footer class="site-footer"><div class="container">
      <div class="footer-grid">
        <div class="footer-brand"><a class="brand" href="index.html">${brandHTML()}</a>
          <p>${esc(C.tagline)}</p><div class="motto">${esc(C.motto)}</div>
          <div class="socials"><a href="${C.socials.linkedin}" aria-label="LinkedIn">${icon("linkedin")}</a><a href="${C.socials.facebook}" aria-label="Facebook">${icon("facebook")}</a><a href="${C.socials.youtube}" aria-label="YouTube">${icon("youtube")}</a></div></div>
        <div><h4>Navigation</h4><ul>
          <li><a href="index.html">Accueil</a></li><li><a href="marches.html">Appels d'offres</a></li>
          <li><a href="marches.html?type=bc">Bons de commande</a></li><li><a href="marches.html?type=prive">Consultations privées</a></li>
          <li><a href="partenariats.html">Annonces de partenariat</a></li><li><a href="marches.html?vue=favoris">Mes favoris</a></li></ul></div>
        <div><h4>Guides</h4><ul>
          <li><a href="guides.html">Guides & FAQ</a></li>${D.guides.slice(0, 4).map((g) => `<li><a href="guide.html?g=${g.slug}">${esc(g.titre.split(":")[0])}</a></li>`).join("")}
          <li><a href="guides.html#faq">Questions fréquentes</a></li></ul></div>
        <div><h4>Par domaine</h4><ul>${dom}</ul></div>
        <div><h4>Par ville</h4><ul>${villes}</ul></div>
        <div><h4>Compte</h4><ul><li><a href="connexion.html">Connexion</a></li><li><a href="inscription.html">Inscription</a></li>
          <li><a href="#" data-whatsapp>Accompagnement</a></li><li><a href="mailto:${esc(C.email)}">Nous écrire</a></li></ul></div>
      </div>
      <div class="footer-bottom">
        <span>© ${year} ${esc(C.name)}. Tous droits réservés.</span>
        <span>Données issues des publications des acheteurs publics et des donneurs d'ordres. Les documents officiels font foi.</span>
        <span>Contact : <a href="mailto:${esc(C.email)}">${esc(C.email)}</a></span>
      </div></div></footer>
      <button class="fab" data-whatsapp aria-label="Accompagnement WhatsApp">${icon("whatsapp")}<span>Besoin d'aide pour répondre ?</span></button>`;
  }

  function mountLayout() {
    const page = document.body.dataset.page || "";
    const h = document.getElementById("site-header");
    const f = document.getElementById("site-footer");
    if (h) h.outerHTML = header(page);
    if (f) f.outerHTML = footer();
    const t = document.querySelector("[data-nav-toggle]");
    if (t) t.addEventListener("click", () => {
      const menu = document.querySelector(".mobile-menu");
      const open = menu.classList.toggle("is-open");
      t.setAttribute("aria-expanded", open);
    });
    const dc = document.querySelector("[data-demo-close]");
    if (dc) dc.addEventListener("click", () => { session.set("qm_demo_closed", "1"); dc.closest(".demo-bar").remove(); });
    document.querySelectorAll("[data-brand]").forEach((el) => { el.textContent = C.name; });
  }

  window.QM = {
    C, D, icon, esc, norm, plural, fmtDate, fmtLong, fmtNum, fmtDH, fmtMDH, today, addDays,
    domaine, byId, store, toast, openModal, closeModal, openWhatsApp, waLink, requireAccount, openAlert,
    deadlineBadge, badges, oppCard, art, guideCard, mountLayout
  };
  mountLayout();
})();
