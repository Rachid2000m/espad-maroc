/* ---------------------------------------------------------
   QualiMarchés — composants et utilitaires communs
   (en-tête, pied de page, icônes, modales, formulaires de
   demande, stockage local, formatage, cartes de marchés).
   --------------------------------------------------------- */
(function () {
  const C = window.QM_CONFIG;
  const D = window.QM_DATA;

  // ================= Icônes =================
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    building: '<path d="M3 21h18M5 21V10M19 21V10M9.5 21V10M14.5 21V10M2 10l10-6 10 6"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3.5 3 3.5 6"/>',
    star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    shield: '<path d="M12 3 20 6v6c0 5-3.5 8.5-8 9.5C7.5 20.5 4 17 4 12V6z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    seal: '<circle cx="12" cy="9" r="6"/><path d="m9 14.5-1.5 6.5 4.5-2.5 4.5 2.5-1.5-6.5"/><path d="m9.5 9 1.7 1.7L14.5 7.5"/>',
    gauge: '<path d="m12 14 4-4"/><path d="M3.5 18a9 9 0 1 1 17 0"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    filter: '<path d="M3 5h18M6 12h12M10 19h4"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    crane: '<path d="M4 21V5l7-2v18M4 9h16M17 9v5M15 14h4v3h-4zM2 21h12"/>',
    box: '<path d="m21 8-9-5-9 5v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11l2 2 4-4M9 17h6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    grad: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5M3 21v-5h5"/>',
    handshake: '<path d="m11 17 2 2a1 1 0 0 0 1.4 0l4.3-4.3a1 1 0 0 0 0-1.4L14 8.6 11 6H7L2 11l3 3"/><path d="m14 8.6-3 3a1.4 1.4 0 0 1-2-2L12 6.4M5 14l3 3a1 1 0 0 0 1.4 0L11 15.4"/><path d="M18.7 13.3 22 10l-5-4h-3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>'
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
  const fmtShort = (d) => d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  const nf0 = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
  const fmtNum = (n) => nf0.format(n);
  const fmtDH = (n) => nf0.format(n) + " DH";
  const fmtMDH = (n) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 }).format(n / 1e6) + " M DH";
  const fmtShortDH = (n) => (n >= 1e6 ? fmtMDH(n) : fmtNum(Math.round(n / 1000)) + " k DH");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const plural = (n, one, many) => `${fmtNum(n)} ${n > 1 ? many : one}`;

  // Enrichit les marchés avec des dates réelles
  D.marches.forEach((o) => {
    o.datePub = addDays(-o.pub);
    o.dateLimite = addDays(o.limite);
    o.dateVisite = o.visite != null ? addDays(o.visite) : null;
    o.isNew = o.pub <= 1;
  });
  const secteur = (id) => D.secteurs.find((s) => s.id === id) || { id, label: id };
  const categorie = (id) => D.categories.find((c) => c.id === id) || { id, label: id, icon: "file" };
  const byId = (id) => D.marches.find((o) => String(o.id) === String(id));
  const ouverts = () => D.marches.filter((o) => o.limite >= 0);

  // ================= Stockage local =================
  const store = {
    get(key) { try { const v = JSON.parse(localStorage.getItem("qm_" + key)); return Array.isArray(v) ? v : []; } catch (e) { return []; } },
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
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
  }

  // ================= Modale =================
  let lastFocus = null;
  function openModal(html, opts = {}) {
    closeModal(true);
    lastFocus = document.activeElement;
    const m = document.createElement("div");
    m.className = "modal";
    m.innerHTML = `<div class="modal-bg" data-close></div>
      <div class="modal-box ${opts.wide ? "wide" : ""}" role="dialog" aria-modal="true" aria-label="${esc(opts.label || "Fenêtre")}">
        <button class="modal-x" type="button" data-close aria-label="Fermer">×</button><div data-modal-body>${html}</div></div>`;
    document.body.appendChild(m);
    document.body.style.overflow = "hidden";
    m.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
    const first = m.querySelector("[data-modal-body] input, [data-modal-body] select, [data-modal-body] textarea, [data-modal-body] a, [data-modal-body] button");
    (first || m.querySelector(".modal-x")).focus();
    return m;
  }
  function closeModal(silent) {
    const had = document.querySelector(".modal");
    document.querySelectorAll(".modal").forEach((m) => m.remove());
    document.body.style.overflow = "";
    if (had && silent !== true && lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // ================= Contact : WhatsApp, e-mail =================
  const waLink = (text) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text || C.whatsappMessage)}`;
  const mailLink = (subject, body) => `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body || "")}`;

  function openWhatsApp(text) {
    const m = openModal(`
      <h3>Parlons de votre projet</h3>
      <p class="sub">Audit qualité, outils informatisés ou réponse à un appel d'offres : écrivez-nous sur WhatsApp, le message est déjà préparé.</p>
      <div class="phone">${icon("whatsapp")} ${esc(C.whatsappDisplay)}</div>
      <div style="display:grid;gap:10px">
        <a class="btn btn-wa btn-lg" href="${waLink(text)}" target="_blank" rel="noopener">${icon("whatsapp")} Continuer sur WhatsApp</a>
        <button class="btn btn-line" type="button" data-copy>${icon("copy")} Copier le numéro</button>
        <a class="btn btn-line" href="tel:${esc(C.phone)}">${icon("phone")} ${esc(C.phoneDisplay)}</a>
      </div>`, { label: "Nous contacter sur WhatsApp" });
    m.querySelector("[data-copy]").addEventListener("click", () => {
      (navigator.clipboard ? navigator.clipboard.writeText(C.whatsappDisplay) : Promise.reject()).then(
        () => toast("Numéro copié"), () => toast(C.whatsappDisplay));
    });
  }

  // ================= Formulaire de demande (devis, démo, accompagnement) =================
  const BESOINS = {
    audit: "Audit & certification ISO",
    outils: "Outils qualité informatisés (démo)",
    ao: "Accompagnement appel d'offres",
    autre: "Autre demande"
  };
  let formSeq = 0;
  function leadForm(opts = {}) {
    const id = "lf" + (++formSeq);
    const besoin = BESOINS[opts.besoin] ? opts.besoin : "ao";
    const m = opts.marche ? byId(opts.marche) : null;
    const msg = opts.message || (m ? `Nous souhaitons être accompagnés pour répondre au marché ${m.ref} : ${m.objet}` : "");
    return `<form class="form-grid" data-lead-form novalidate ${m ? `data-marche="${m.id}"` : ""}>
      <div class="field"><label for="${id}-nom">Nom et prénom</label><input class="input" id="${id}-nom" name="nom" autocomplete="name" required></div>
      <div class="field"><label for="${id}-ent">Entreprise</label><input class="input" id="${id}-ent" name="entreprise" autocomplete="organization"></div>
      <div class="field"><label for="${id}-tel">Téléphone</label><input class="input" id="${id}-tel" name="tel" type="tel" autocomplete="tel" placeholder="06 00 00 00 00"></div>
      <div class="field"><label for="${id}-mail">E-mail</label><input class="input" id="${id}-mail" name="email" type="email" autocomplete="email" placeholder="vous@entreprise.ma"></div>
      <div class="field full"><label for="${id}-besoin">Votre besoin</label>
        <select class="select" id="${id}-besoin" name="besoin">${Object.entries(BESOINS).map(([k, v]) => `<option value="${k}" ${k === besoin ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></div>
      <div class="field full"><label for="${id}-msg">Message <small>(facultatif)</small></label>
        <textarea class="textarea" id="${id}-msg" name="message" placeholder="Votre secteur, la norme visée, le marché qui vous intéresse…">${esc(msg)}</textarea></div>
      <label class="check full"><input type="checkbox" name="ok" value="1" required> <span>J'accepte d'être recontacté au sujet de ma demande. Mes informations restent confidentielles.</span></label>
      <p class="note full" data-msg role="alert"></p>
      <div class="full"><button class="btn btn-coral btn-lg btn-block" type="submit">${icon("send")} ${esc(opts.cta || "Envoyer ma demande")}</button></div>
    </form>`;
  }

  function leadText(d) {
    const lines = [
      `Bonjour, je vous contacte depuis le site ${C.name}.`,
      `Besoin : ${BESOINS[d.besoin] || d.besoin}`,
      `Nom : ${d.nom}`
    ];
    if (d.entreprise) lines.push(`Entreprise : ${d.entreprise}`);
    if (d.tel) lines.push(`Téléphone : ${d.tel}`);
    if (d.email) lines.push(`E-mail : ${d.email}`);
    if (d.message) lines.push("", d.message);
    return lines.join("\n");
  }

  function sentPanel(d, viaServer) {
    const text = leadText(d);
    const subject = `${BESOINS[d.besoin] || "Demande"} — ${d.entreprise || d.nom}`;
    return `<div class="sent" tabindex="-1">
      <div class="alert alert-ok"><strong>Merci ${esc(d.nom.split(" ")[0])} !</strong> ${viaServer
        ? "Votre demande a bien été envoyée. Nous revenons vers vous rapidement."
        : "Votre demande est prête. Envoyez-la en un clic par WhatsApp ou par e-mail : elle arrive directement à notre équipe."}</div>
      <a class="btn btn-wa btn-lg btn-block" href="${waLink(text)}" target="_blank" rel="noopener">${icon("whatsapp")} ${viaServer ? "Nous écrire aussi sur WhatsApp" : "Envoyer via WhatsApp"}</a>
      ${viaServer ? "" : `<a class="btn btn-line btn-block" href="${mailLink(subject, text)}">${icon("mail")} Envoyer par e-mail</a>`}
      <p class="note">Vous pouvez aussi nous appeler au <a href="tel:${esc(C.phone)}">${esc(C.phoneDisplay)}</a>.</p>
    </div>`;
  }

  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-lead-form]");
    if (!f) return;
    e.preventDefault();
    const d = {};
    new FormData(f).forEach((v, k) => { d[k] = String(v).trim(); });
    const say = (txt, field) => { f.querySelector("[data-msg]").textContent = txt; if (field) f.querySelector(`[name="${field}"]`).focus(); };
    if (!d.nom) return say("Indiquez votre nom.", "nom");
    if (!d.tel && !d.email) return say("Indiquez un téléphone ou un e-mail pour que nous puissions vous répondre.", "tel");
    if (d.email && !f.querySelector('[name="email"]').checkValidity()) return say("L'adresse e-mail ne semble pas valide.", "email");
    if (!d.ok) return say("Merci de cocher la case d'accord pour être recontacté.", "ok");
    delete d.ok;
    if (f.dataset.marche) d.marche = f.dataset.marche;
    d.date = new Date().toISOString();
    const all = store.get("demandes"); all.push(d); store.set("demandes", all);
    const done = (viaServer) => {
      const box = document.createElement("div");
      box.innerHTML = sentPanel(d, viaServer);
      const panel = box.firstElementChild;
      f.replaceWith(panel);
      panel.focus();
    };
    if (C.formEndpoint) {
      const btn = f.querySelector('[type="submit"]');
      btn.disabled = true;
      fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) })
        .then((r) => done(r.ok), () => done(false));
    } else done(false);
  });

  function openQuote(opts = {}) {
    const titles = {
      audit: ["Demander un devis d'audit", "Décrivez votre activité et la norme visée : nous revenons vers vous avec une proposition."],
      outils: ["Demander une démonstration", "Nous vous présentons les outils qualité sur vos propres cas d'usage."],
      ao: ["Être accompagné sur un appel d'offres", "Analyse du dossier, montage des pièces, relecture et dépôt : parlons de votre marché."],
      autre: ["Demander un devis", "Dites-nous en quelques mots ce dont vous avez besoin."]
    };
    const [h, p] = titles[opts.besoin] || titles.autre;
    const m = opts.marche ? byId(opts.marche) : null;
    openModal(`<h3>${esc(h)}</h3><p class="sub">${esc(p)}</p>
      ${m ? `<div class="alert alert-info" style="margin-bottom:16px"><strong>${esc(m.ref)}</strong> — ${esc(m.objet)}</div>` : ""}
      ${leadForm(opts)}`, { wide: true, label: h });
  }

  function requireAccount(action) {
    openModal(`
      <h3>Créez votre espace client gratuit</h3>
      <p class="sub">Pour ${esc(action)}, connectez-vous ou créez votre espace en moins d'une minute.</p>
      <div style="display:grid;gap:10px">
        <a class="btn btn-cobalt btn-lg" href="inscription.html">Créer mon espace ${icon("arrow")}</a>
        <a class="btn btn-line" href="connexion.html">J'ai déjà un compte</a>
      </div>`, { label: "Espace client" });
  }

  // ================= Alerte =================
  function openAlert(criteria) {
    const summary = criteria && criteria.length ? criteria.map((c) => `<span class="tag tag-cobalt">${esc(c)}</span>`).join(" ") : `<span class="tag tag-gray">Tous les marchés</span>`;
    const m = openModal(`
      <h3>Recevoir les nouveaux marchés par e-mail</h3>
      <p class="sub">Une alerte gratuite avec les marchés publics qui correspondent à ces critères.</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px">${summary}</div>
      <form class="form-grid" novalidate>
        <div class="field full"><label for="al-name">Nom de l'alerte</label>
          <input class="input" id="al-name" required value="${esc((criteria && criteria[0]) || "Mes marchés")}"></div>
        <div class="field"><label for="al-mail">E-mail</label>
          <input class="input" id="al-mail" type="email" required placeholder="vous@entreprise.ma"></div>
        <div class="field"><label for="al-freq">Fréquence</label>
          <select class="select" id="al-freq"><option>Chaque jour</option><option>Deux fois par semaine</option><option>Chaque semaine</option></select></div>
        <p class="note full" data-msg role="alert"></p>
        <div class="full"><button class="btn btn-cobalt btn-block btn-lg" type="submit">${icon("bell")} Activer l'alerte</button></div>
      </form>`, { label: "Créer une alerte" });
    m.querySelector("form").addEventListener("submit", (e) => {
      e.preventDefault();
      const mail = m.querySelector("#al-mail");
      if (!mail.value || !mail.checkValidity()) { m.querySelector("[data-msg]").textContent = "Indiquez une adresse e-mail valide."; mail.focus(); return; }
      const alerts = store.get("alertes");
      alerts.push({ nom: m.querySelector("#al-name").value, email: mail.value, freq: m.querySelector("#al-freq").value, criteres: criteria || [], date: new Date().toISOString() });
      store.set("alertes", alerts);
      m.querySelector("[data-modal-body]").innerHTML = `
        <h3>Alerte enregistrée</h3>
        <div class="alert alert-ok" style="margin:14px 0 18px">Vous recevrez les nouveaux marchés à l'adresse <strong>${esc(mail.value)}</strong> (${esc(alerts[alerts.length - 1].freq.toLowerCase())}).</div>
        <button class="btn btn-ink btn-block" type="button" data-close>Continuer</button>`;
      m.querySelector("[data-modal-body] [data-close]").focus();
    });
  }

  // ================= Badges & cartes de marchés =================
  function dueText(o) {
    const d = o.limite;
    return d <= 0 ? "Clôture aujourd'hui" : d === 1 ? "Clôture demain" : `J-${d}`;
  }
  function dueBadge(o) { return `<span class="due ${o.limite <= 7 ? "soon" : ""}" title="Date limite : ${fmtDate(o.dateLimite)} à ${esc(o.heure)}">${dueText(o)}</span>`; }
  function isoShort(s) {
    const m = String(s).match(/ISO(?:\/IEC)?\s?\d+/);
    return m ? m[0] : "Certification";
  }
  function tags(o, opts = {}) {
    const t = [];
    if (opts.cat !== false) t.push(`<span class="tag tag-gray">${esc(categorie(o.categorie).label)}</span>`);
    t.push(`<span class="tag tag-cobalt">${esc(secteur(o.secteur).label)}</span>`);
    if (o.type === "bc") t.push(`<span class="tag tag-mint">Bon de commande</span>`);
    if (o.iso) t.push(`<span class="tag tag-coral" title="${esc(o.iso)}">${icon("seal")} ${esc(isoShort(o.iso))}</span>`);
    if (o.tpe) t.push(`<span class="tag tag-gold" title="Ouvert ou réservé aux TPE/PME">TPE/PME</span>`);
    if (o.isNew) t.push(`<span class="tag tag-ink tag-dot">Nouveau</span>`);
    return t.join("");
  }

  // Ligne compacte (accueil, pages services)
  function trow(o) {
    const cat = categorie(o.categorie);
    return `<a class="trow" href="marche.html?id=${o.id}">
      <span class="ico ico-${o.categorie}" title="${esc(cat.label)}">${icon(cat.icon)}</span>
      <div>
        <div class="tags">${tags(o, { cat: false })}</div>
        <h3>${esc(o.objet)}</h3>
        <div class="meta"><span>${icon("building")} ${esc(o.acheteur)}</span><span>${icon("pin")} ${esc(o.ville)}</span></div>
      </div>
      <div class="side"><strong>${fmtShortDH(o.estimation)}</strong>${dueBadge(o)}</div>
    </a>`;
  }

  // Carte complète (liste des marchés)
  function oppCard(o) {
    const fav = store.has("favoris", o.id);
    return `<article class="opp" data-id="${o.id}">
      <div class="opp-main">
        <div class="opp-top"><span class="opp-ref">${esc(o.ref)}</span>${tags(o)}</div>
        <h3 class="opp-title"><a href="marche.html?id=${o.id}">${esc(o.objet)}</a></h3>
        <div class="facts">
          <div class="fact"><small>Acheteur</small><div>${icon("building")}<span>${esc(o.acheteur)}</span></div></div>
          <div class="fact"><small>Lieu</small><div>${icon("pin")}<span>${esc(o.ville)}</span></div></div>
          <div class="fact"><small>Date limite</small><div>${icon("calendar")}<span>${fmtDate(o.dateLimite)} · ${esc(o.heure)}</span></div></div>
          <div class="fact"><small>Clôture</small><div>${dueBadge(o)}</div></div>
        </div>
        ${o.iso ? `<div class="iso-hint">${icon("seal")}<span><b>${esc(o.iso)}</b> — pas encore certifié ? <a href="audit.html">Découvrir notre accompagnement ISO</a></span></div>` : ""}
      </div>
      <div class="opp-foot">
        <div class="money est"><small>Estimation</small><strong>${fmtDH(o.estimation)}</strong></div>
        <div class="money"><small>Caution provisoire</small><strong>${o.caution ? fmtDH(o.caution) : "Non exigée"}</strong></div>
        <div class="opp-actions">
          <button class="btn btn-line btn-sm ${fav ? "is-on" : ""}" type="button" data-fav="${o.id}" aria-pressed="${fav}">${icon("star")} ${fav ? "Sauvegardé" : "Sauvegarder"}</button>
          <a class="btn btn-soft btn-sm" href="marche.html?id=${o.id}">Détail</a>
          <button class="btn btn-coral btn-sm" type="button" data-quote="ao" data-marche="${o.id}">${icon("handshake")} Être accompagné</button>
        </div>
      </div>
    </article>`;
  }

  // Délégation : favoris, suivi, devis, WhatsApp
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-fav]");
    if (f) {
      const on = store.toggle("favoris", f.dataset.fav);
      document.querySelectorAll(`[data-fav="${f.dataset.fav}"]`).forEach((b) => {
        b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on);
        b.innerHTML = `${icon("star")} ${on ? "Sauvegardé" : "Sauvegarder"}`;
      });
      toast(on ? "Marché sauvegardé dans vos favoris" : "Retiré de vos favoris");
      document.dispatchEvent(new CustomEvent("qm:favoris"));
      return;
    }
    const s = e.target.closest("[data-follow]");
    if (s) {
      const on = store.toggle("suivis", s.dataset.follow);
      document.querySelectorAll(`[data-follow="${s.dataset.follow}"]`).forEach((b) => {
        b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on);
        b.innerHTML = `${icon("bell")} ${on ? "Marché suivi" : "Suivre ce marché"}`;
      });
      toast(on ? "Vous serez averti des reports, rectificatifs et résultats" : "Suivi désactivé");
      return;
    }
    const q = e.target.closest("[data-quote]");
    if (q) { e.preventDefault(); openQuote({ besoin: q.dataset.quote || "autre", marche: q.dataset.marche }); return; }
    const w = e.target.closest("[data-whatsapp]");
    if (w) { e.preventDefault(); openWhatsApp(w.dataset.whatsapp || ""); }
  });

  // ================= Modules des outils (onglets + maquette) =================
  function stateTag(s) {
    const k = norm(s);
    const cls = /approuve|conforme|emis|^a$|realise|atteint/.test(k) ? "tag-mint" : /revision|planifier|eleve|j\+3/.test(k) ? "tag-coral" : "tag-cobalt";
    return `<span class="tag ${cls}">${esc(s)}</span>`;
  }
  function appView(mod) {
    const side = D.modules.map((x) => `<i class="${x.id === mod.id ? "on" : ""}">${icon(x.icon)}</i>`).join("");
    const cards = mod.kpis.map(([l, v, c]) => `<div class="app-card"><small>${esc(l)}</small><strong class="${c || ""}">${esc(v)}</strong></div>`).join("");
    let body;
    if (mod.bars) {
      const max = Math.max(...mod.bars);
      body = `<div class="app-bars">${mod.bars.map((b, i) => `<i class="${i === mod.bars.length - 1 ? "hi" : ""}" style="height:${Math.round((b / max) * 100)}%"></i>`).join("")}</div>
        <div class="app-table"><div class="app-tr"><span>Objectif</span><span>Pilote</span><span>Suivi</span></div>
          <div class="app-tr"><b>Satisfaction client ≥ 4 / 5</b><span>Direction</span>${stateTag("Atteint")}</div>
          <div class="app-tr"><b>Réclamations traitées sous 10 j</b><span>Qualité</span>${stateTag("En hausse")}</div></div>`;
    } else {
      body = `<div class="app-table"><div class="app-tr">${mod.cols.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
        ${mod.rows.map((r) => `<div class="app-tr"><b>${esc(r[0])}</b><span>${esc(r[1])}</span>${stateTag(r[2])}</div>`).join("")}</div>`;
    }
    return `<div class="app">
      <div class="app-side" aria-hidden="true"><img class="logo" src="assets/img/logo.svg" alt="">${side}</div>
      <div class="app-main">
        <div class="app-head"><b>${esc(mod.titre)}</b><span class="fake-btn" aria-hidden="true">+ Nouveau</span></div>
        <div class="app-cards">${cards}</div>
        ${body}
        <p class="app-note">Aperçu avec des données d'exemple</p>
      </div></div>`;
  }
  function mountModules(root) {
    const tabs = root.querySelector("[data-mod-tabs]");
    const view = root.querySelector("[data-mod-view]");
    if (!tabs || !view) return;
    const uid = "m" + Math.random().toString(36).slice(2, 7);
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Modules des outils qualité");
    tabs.innerHTML = D.modules.map((m, i) => `<button type="button" role="tab" id="${uid}-${m.id}" aria-controls="${uid}-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-mod="${m.id}">
      <span class="mi">${icon(m.icon)}</span><span><b>${esc(m.titre)}</b><small>${esc(m.court)}</small></span></button>`).join("");
    view.id = uid + "-panel";
    view.setAttribute("role", "tabpanel");
    const show = (id, focus) => {
      tabs.querySelectorAll("[data-mod]").forEach((b) => {
        const on = b.dataset.mod === id;
        b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1;
        if (on && focus) b.focus();
      });
      view.setAttribute("aria-labelledby", `${uid}-${id}`);
      view.innerHTML = appView(D.modules.find((m) => m.id === id));
    };
    tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-mod]"); if (b) show(b.dataset.mod); });
    tabs.addEventListener("keydown", (e) => {
      if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
      e.preventDefault();
      const ids = D.modules.map((m) => m.id);
      const cur = ids.indexOf(tabs.querySelector('[aria-selected="true"]').dataset.mod);
      const next = (cur + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + ids.length) % ids.length;
      show(ids[next], true);
    });
    show(D.modules[0].id);
  }

  // ================= Illustrations (guides) =================
  const PALETTES = [
    ["#2443e0", "#122283", "#ffd2c2", "#ffffff"],
    ["#0b1437", "#1a30b4", "#ff6a3d", "#ffffff"],
    ["#edf1ff", "#dce3ff", "#2443e0", "#0b1437"],
    ["#ff6a3d", "#e9552a", "#0b1437", "#ffffff"],
    ["#e5f6f0", "#c4eadc", "#0b1437", "#12a87f"],
    ["#172051", "#2443e0", "#8ff0cf", "#ffffff"]
  ];
  function art(kind, i) {
    const [a, b, c, d] = PALETTES[i % PALETTES.length];
    const id = `g${i}${kind}`;
    const bg = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="200" fill="url(#${id})"/>`;
    const deco = `<g opacity=".18" fill="none" stroke="${d}" stroke-width="1.5"><path d="M345 -10 362 31 403 48 362 65 345 106 328 65 287 48 328 31Z"/><rect x="316" y="19" width="58" height="58"/><circle cx="40" cy="190" r="60"/></g>`;
    const shapes = {
      doc: `<g transform="translate(140 28)"><rect width="120" height="150" rx="12" fill="${d}"/><rect x="18" y="22" width="60" height="8" rx="4" fill="${c}"/><rect x="18" y="44" width="84" height="6" rx="3" fill="${a}" opacity=".25"/><rect x="18" y="58" width="74" height="6" rx="3" fill="${a}" opacity=".25"/><rect x="18" y="72" width="84" height="6" rx="3" fill="${a}" opacity=".25"/><circle cx="92" cy="120" r="20" fill="${c}"/><path d="m83 120 6 6 12-12" stroke="${a}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
      seal: `<g transform="translate(200 100)"><circle r="62" fill="${c}"/><circle r="50" fill="none" stroke="${a}" stroke-width="3" stroke-dasharray="4 5"/><text y="-4" text-anchor="middle" font-family="Sora,Arial,sans-serif" font-weight="800" font-size="24" fill="${a}">ISO</text><text y="24" text-anchor="middle" font-family="Sora,Arial,sans-serif" font-weight="800" font-size="24" fill="${a}">9001</text></g>`,
      shield: `<g transform="translate(150 22)"><path d="M50 0 100 20v42c0 40-22 68-50 82C22 130 0 102 0 62V20Z" fill="${c}"/><path d="m30 74 14 14 28-30" stroke="${a}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      list: `<g transform="translate(120 34)">${[0, 1, 2, 3].map((k) => `<g transform="translate(0 ${k * 34})"><rect width="160" height="24" rx="12" fill="${d}" opacity="${k === 3 ? ".55" : "1"}"/><circle cx="14" cy="12" r="7" fill="${k < 3 ? c : a}"/><rect x="30" y="9" width="${100 - k * 12}" height="6" rx="3" fill="${a}" opacity=".35"/></g>`).join("")}</g>`,
      search: `<g transform="translate(150 40)"><circle cx="45" cy="45" r="40" fill="none" stroke="${c}" stroke-width="12"/><path d="m75 75 30 30" stroke="${c}" stroke-width="14" stroke-linecap="round"/><path d="m28 46 12 12 22-24" stroke="${d}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      people: `<g transform="translate(110 40)"><rect width="180" height="120" rx="14" fill="${d}"/><rect x="14" y="16" width="22" height="88" rx="6" fill="${a}" opacity=".18"/><rect x="50" y="16" width="56" height="34" rx="8" fill="${c}"/><rect x="114" y="16" width="52" height="34" rx="8" fill="${a}" opacity=".25"/><path d="M52 96 74 78 92 86 120 64 160 70" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`
    };
    return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg}${deco}${shapes[kind] || shapes.doc}</svg>`;
  }
  function guideCard(g, i) {
    return `<a class="guide" href="guide.html?g=${g.slug}">
      <div class="guide-art">${art(g.art, i)}</div>
      <div class="guide-body"><span class="tag tag-cobalt" style="align-self:flex-start">${esc(g.cat)}</span>
        <h3>${esc(g.titre)}</h3><p>${esc(g.extrait)}</p><span class="read">${g.minutes} min de lecture</span></div></a>`;
  }
  function faqHTML(list) {
    return list.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  }

  // ================= En-tête / pied de page =================
  const NAV = [
    ["audit", "audit.html", "Audit & conseil"],
    ["outils", "outils.html", "Outils qualité"],
    ["accompagnement", "accompagnement.html", "Appels d'offres"],
    ["marches", "marches.html", "Marchés publics"],
    ["guides", "guides.html", "Guides"]
  ];
  function brandHTML() {
    const [a, b] = C.nameParts;
    return `<img src="assets/img/logo.svg" alt="" width="40" height="40"><span>${esc(a)}<em>${esc(b)}</em><small>${esc(C.baseline)}</small></span>`;
  }
  function header(page) {
    const links = NAV.map(([k, h, l]) => `<a href="${h}" class="${page === k ? "is-current" : ""}" ${page === k ? 'aria-current="page"' : ""}>${l}</a>`).join("");
    const demo = C.demo && !session.get("qm_demo_closed") ? `
      <div class="demo-bar" role="note"><div class="container">
        <span><strong>Site de démonstration :</strong> les marchés publics affichés sont des exemples fictifs et les coordonnées sont provisoires.</span>
        <button type="button" aria-label="Masquer le bandeau" data-demo-close>×</button></div></div>` : "";
    return `${demo}<a class="skip-link" href="#main">Aller au contenu</a>
      <div class="topbar"><div class="container">
        <span class="left">Conseil en audit qualité · outils qualité · appels d'offres — ${esc(C.city)}</span>
        <span class="right">
          <a href="tel:${esc(C.phone)}">${icon("phone")} ${esc(C.phoneDisplay)}</a>
          <a href="#" data-whatsapp>${icon("whatsapp")} WhatsApp</a>
          <a class="hide-sm" href="mailto:${esc(C.email)}">${icon("mail")} ${esc(C.email)}</a>
        </span></div></div>
      <header class="site-header"><div class="container">
        <a class="brand" href="index.html" aria-label="${esc(C.name)} — accueil">${brandHTML()}</a>
        <nav class="main-nav" aria-label="Navigation principale">${links}</nav>
        <div class="header-cta">
          <a class="btn btn-line btn-sm" href="connexion.html">${icon("user")} Espace client</a>
          <a class="btn btn-coral btn-sm" href="contact.html" data-quote="autre">Demander un devis</a>
        </div>
        <button class="nav-toggle" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mobile-menu" data-nav-toggle>${icon("menu")}</button>
      </div>
      <nav class="mobile-menu" id="mobile-menu" aria-label="Navigation mobile">${NAV.map(([k, h, l]) => `<a href="${h}" ${page === k ? 'aria-current="page"' : ""}>${l}</a>`).join("")}
        <a href="contact.html">Contact</a>
        <a class="btn btn-coral" href="contact.html" data-quote="autre">Demander un devis</a>
        <a class="btn btn-line" href="connexion.html">${icon("user")} Espace client</a></nav>
      </header>`;
  }
  function footer() {
    const year = new Date().getFullYear();
    const secteurs = D.secteurs.slice(0, 6).map((s) => `<li><a href="marches.html?secteur=${s.id}">${esc(s.label)}</a></li>`).join("");
    return `<footer class="site-footer"><div class="container">
      <div class="footer-grid">
        <div class="footer-about"><a class="brand" href="index.html">${brandHTML()}</a>
          <p>${esc(C.tagline)}</p>
          <div class="footer-contact">
            <span>${icon("phone")} <a href="tel:${esc(C.phone)}">${esc(C.phoneDisplay)}</a></span>
            <span>${icon("mail")} <a href="mailto:${esc(C.email)}">${esc(C.email)}</a></span>
            <span>${icon("pin")} ${esc(C.city)}</span>
          </div>
          <div class="socials"><a href="${esc(C.socials.linkedin)}" aria-label="LinkedIn">${icon("linkedin")}</a><a href="${esc(C.socials.facebook)}" aria-label="Facebook">${icon("facebook")}</a><a href="${esc(C.socials.youtube)}" aria-label="YouTube">${icon("youtube")}</a></div></div>
        <div><h4>Nos services</h4><ul>
          <li><a href="audit.html">Audit & conseil qualité</a></li><li><a href="audit.html#normes">Certification ISO</a></li>
          <li><a href="outils.html">Outils qualité informatisés</a></li><li><a href="accompagnement.html">Accompagnement appels d'offres</a></li>
          <li><a href="contact.html">Demander un devis</a></li></ul></div>
        <div><h4>Marchés publics</h4><ul>
          <li><a href="marches.html">Tous les marchés</a></li><li><a href="marches.html?type=ao">Appels d'offres</a></li>
          <li><a href="marches.html?type=bc">Bons de commande</a></li><li><a href="marches.html?iso=1">Certification ISO demandée</a></li>
          <li><a href="marches.html?vue=favoris">Mes favoris</a></li></ul></div>
        <div><h4>Par secteur</h4><ul>${secteurs}</ul></div>
        <div><h4>Ressources</h4><ul>
          <li><a href="guides.html">Guides pratiques</a></li><li><a href="guides.html#faq">Questions fréquentes</a></li>
          <li><a href="connexion.html">Espace client</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      </div>
      <div class="footer-bottom">
        <span>© ${year} ${esc(C.name)}. Tous droits réservés.</span>
        <span>Marchés publics : informations indicatives, seuls les documents officiels de l'acheteur font foi.</span>
      </div></div></footer>
      <button class="fab" type="button" data-whatsapp aria-label="Nous écrire sur WhatsApp">${icon("whatsapp")}<span>Une question ? WhatsApp</span></button>`;
  }

  function mountLayout() {
    const page = document.body.dataset.page || "";
    const h = document.getElementById("site-header");
    const f = document.getElementById("site-footer");
    if (h) h.outerHTML = header(page);
    if (f) f.outerHTML = footer();
    const t = document.querySelector("[data-nav-toggle]");
    if (t) t.addEventListener("click", () => {
      const open = document.getElementById("mobile-menu").classList.toggle("is-open");
      t.setAttribute("aria-expanded", open);
      t.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
    const dc = document.querySelector("[data-demo-close]");
    if (dc) dc.addEventListener("click", () => { session.set("qm_demo_closed", "1"); dc.closest(".demo-bar").remove(); });
    // Formulaires de demande déclarés dans les pages : <div data-lead="ao"></div>
    // data-lead="url" : besoin et marché lus dans l'adresse (contact.html?besoin=ao&marche=205)
    const qs = new URLSearchParams(location.search);
    document.querySelectorAll("[data-lead]").forEach((el) => {
      const fromUrl = el.dataset.lead === "url";
      el.outerHTML = leadForm({
        besoin: fromUrl ? qs.get("besoin") || "autre" : el.dataset.lead,
        marche: fromUrl ? qs.get("marche") : el.dataset.marche,
        cta: el.dataset.cta
      });
    });
    document.querySelectorAll("[data-faq]").forEach((el) => {
      const n = el.dataset.faq ? +el.dataset.faq : D.faq.length;
      el.innerHTML = faqHTML(D.faq.slice(0, n));
    });
    document.querySelectorAll("[data-c]").forEach((el) => {
      const k = el.dataset.c;
      if (k === "phone") { el.textContent = C.phoneDisplay; if (el.tagName === "A") el.href = "tel:" + C.phone; }
      else if (k === "email") { el.textContent = C.email; if (el.tagName === "A") el.href = "mailto:" + C.email; }
      else if (k === "whatsapp") el.textContent = C.whatsappDisplay;
      else if (C[k]) el.textContent = C[k];
    });
    // Contenus dynamiques simples déclarés dans les pages
    const open = ouverts();
    const COUNTS = {
      open: open.length, iso: open.filter((o) => o.iso).length,
      ao: open.filter((o) => o.type === "ao").length, bc: open.filter((o) => o.type === "bc").length
    };
    D.categories.forEach((c) => { COUNTS[c.id] = open.filter((o) => o.categorie === c.id).length; });
    document.querySelectorAll("[data-count]").forEach((el) => { if (el.dataset.count in COUNTS) el.textContent = fmtNum(COUNTS[el.dataset.count]); });
    document.querySelectorAll("[data-norms]").forEach((el) => {
      el.innerHTML = D.normes.slice(0, +el.dataset.norms || D.normes.length).map(([n, l]) => `<div class="norm"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("");
    });
    document.querySelectorAll("[data-trows]").forEach((el) => {
      const flt = el.dataset.trowsFilter;
      el.innerHTML = open.filter((o) => (flt === "iso" ? o.iso : flt ? o.categorie === flt : true))
        .sort((a, b) => a.pub - b.pub || a.limite - b.limite).slice(0, +el.dataset.trows || 5).map(trow).join("");
    });
    document.querySelectorAll("[data-guides]").forEach((el) => {
      el.innerHTML = D.guides.slice(0, +el.dataset.guides || D.guides.length).map(guideCard).join("");
    });
    document.querySelectorAll("[data-icon]").forEach((el) => { el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)); });
    document.querySelectorAll("[data-mods]").forEach(mountModules);
  }

  window.QM = {
    C, D, icon, esc, norm, plural, fmtDate, fmtLong, fmtShort, fmtNum, fmtDH, fmtMDH, fmtShortDH, today, addDays,
    secteur, categorie, byId, ouverts, store, toast, openModal, closeModal, openWhatsApp, waLink, mailLink, openQuote,
    leadForm, requireAccount, openAlert, dueBadge, dueText, tags, isoShort, trow, oppCard, art, guideCard, faqHTML, BESOINS
  };
  mountLayout();
})();
