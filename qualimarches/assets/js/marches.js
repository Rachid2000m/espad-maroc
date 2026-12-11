/* QualiMarchés — recherche des marchés publics */
(function () {
  const { C, D, icon, esc, norm, fmtNum, fmtDH, fmtMDH, fmtDate, today, secteur, categorie, ouverts, store, oppCard, openAlert, plural, toast } = window.QM;
  const PER_PAGE = 8;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  // ---------- État (synchronisé avec l'URL) ----------
  const params = new URLSearchParams(location.search);
  const list = (k) => (params.get(k) || "").split(",").filter(Boolean);
  const FLAGS = ["iso", "tpe", "dce", "sanscaution"];
  const state = {
    vue: params.get("vue") === "favoris" ? "favoris" : "",
    type: ["ao", "bc"].includes(params.get("type")) ? params.get("type") : "",
    q: params.get("q") || "",
    categorie: list("categorie"),
    secteur: list("secteur"),
    region: params.get("region") || "",
    ville: params.get("ville") || "",
    acheteur: params.get("acheteur") || "",
    min: params.get("min") || "",
    max: params.get("max") || "",
    publie: params.get("publie") || "",
    cloture: params.get("cloture") || "",
    tri: params.get("tri") || "recent",
    page: Math.max(1, parseInt(params.get("page") || "1", 10) || 1)
  };
  FLAGS.forEach((k) => { state[k] = params.get(k) === "1"; });
  if (state.ville && !state.region) state.region = D.regionOf[state.ville] || "";

  function syncURL() {
    const p = new URLSearchParams();
    Object.entries(state).forEach(([k, v]) => {
      if (Array.isArray(v)) { if (v.length) p.set(k, v.join(",")); }
      else if (v === true) p.set(k, "1");
      else if (v && !(k === "tri" && v === "recent") && !(k === "page" && v === 1)) p.set(k, v);
    });
    const qs = p.toString();
    history.replaceState(null, "", "marches.html" + (qs ? "?" + qs : ""));
  }

  // ---------- Filtrage ----------
  const open = ouverts();
  const haystack = new Map(open.map((o) => [o.id, norm([o.ref, o.objet, o.acheteur, o.ville, o.region, secteur(o.secteur).label,
    categorie(o.categorie).label, o.procedure, o.iso || ""].join(" "))]));

  function match(o, skip) {
    if (state.vue === "favoris") { if (!store.has("favoris", o.id)) return false; }
    else if (state.type && o.type !== state.type) return false;
    if (state.q) {
      const h = haystack.get(o.id);
      if (!norm(state.q).split(/\s+/).filter(Boolean).every((t) => h.includes(t))) return false;
    }
    if (skip !== "categorie" && state.categorie.length && !state.categorie.includes(o.categorie)) return false;
    if (skip !== "secteur" && state.secteur.length && !state.secteur.includes(o.secteur)) return false;
    if (state.region && o.region !== state.region) return false;
    if (state.ville && o.ville !== state.ville) return false;
    if (state.acheteur && o.acheteur !== state.acheteur) return false;
    if (state.min && o.estimation < +state.min) return false;
    if (state.max && o.estimation > +state.max) return false;
    if (state.iso && !o.iso) return false;
    if (state.tpe && !o.tpe) return false;
    if (state.dce && !o.dce) return false;
    if (state.sanscaution && o.caution > 0) return false;
    if (state.publie !== "" && o.pub > +state.publie) return false;
    if (state.cloture !== "" && o.limite > +state.cloture) return false;
    return true;
  }
  const SORTS = {
    recent: (a, b) => a.pub - b.pub || a.limite - b.limite,
    cloture: (a, b) => a.limite - b.limite,
    "montant-desc": (a, b) => b.estimation - a.estimation,
    "montant-asc": (a, b) => a.estimation - b.estimation
  };
  const results = () => open.filter((o) => match(o)).sort(SORTS[state.tri] || SORTS.recent);

  // ---------- Textes ----------
  const TITLES = {
    "": ["Marchés publics au Maroc", "Appels d'offres et bons de commande en cours dans tous les secteurs. Repérez le vôtre : nous vous aidons à y répondre."],
    ao: ["Appels d'offres publics en cours", "Travaux, services et fournitures : les appels d'offres ouverts, avec leurs dates limites et cautions."],
    bc: ["Bons de commande publics", "Des marchés de montant plus modeste et à réponse rapide : une porte d'entrée idéale pour les TPE et PME."],
    favoris: ["Mes marchés sauvegardés", "Les marchés sauvegardés sur cet appareil. Exportez-les ou demandez un accompagnement pour y répondre."]
  };

  function renderStatic() {
    $("#f-region").innerHTML = `<option value="">Toutes les régions</option>` + Object.keys(D.regions).map((r) => `<option>${esc(r)}</option>`).join("");
    const buyers = [...new Set(open.map((o) => o.acheteur))].sort((a, b) => a.localeCompare(b, "fr"));
    $("#f-acheteur").innerHTML = `<option value="">Tous les acheteurs</option>` + buyers.map((b) => `<option>${esc(b)}</option>`).join("");
  }

  function renderVilles() {
    const villes = state.region ? D.regions[state.region] : Object.values(D.regions).flat().sort((a, b) => a.localeCompare(b, "fr"));
    $("#f-ville").innerHTML = `<option value="">Toutes les villes</option>` + villes.map((v) => `<option ${v === state.ville ? "selected" : ""}>${esc(v)}</option>`).join("");
  }

  // Les cases sont créées une fois ; ensuite seuls les compteurs et l'état coché changent
  // (le focus clavier est ainsi conservé).
  const FACETS = {
    categorie: { items: D.categories.map((c) => [c.id, c.label]), count: (v) => open.filter((o) => o.categorie === v && match(o, "categorie")).length },
    secteur: { items: D.secteurs.map((s) => [s.id, s.label]), count: (v) => open.filter((o) => o.secteur === v && match(o, "secteur")).length }
  };
  function renderFacets() {
    Object.entries(FACETS).forEach(([k, f]) => {
      const box = $(`[data-facet="${k}"]`);
      if (!box.children.length) {
        box.innerHTML = f.items.map(([v, l]) => `<label class="fopt"><input type="checkbox" data-facet-input="${k}" value="${esc(v)}">
          <span>${esc(l)}</span><span class="count"></span></label>`).join("");
      }
      box.querySelectorAll("input").forEach((i) => {
        i.checked = state[k].includes(i.value);
        i.closest(".fopt").querySelector(".count").textContent = f.count(i.value);
      });
    });
  }

  function renderControls() {
    const key = state.vue === "favoris" ? "favoris" : state.type;
    $$("[data-seg] a").forEach((a) => {
      const on = a.dataset.type === key;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const [t, s] = TITLES[key] || TITLES[""];
    $("[data-title]").textContent = t;
    $("[data-subtitle]").textContent = s;
    document.title = `${t} | ${C.name}`;
    $$("[data-quick] [data-q]").forEach((b) => {
      const k = b.dataset.q, v = b.dataset.v;
      const on = FLAGS.includes(k) ? state[k] : String(state[k]) === v;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });
    if (document.activeElement !== $("#q")) $("#q").value = state.q;
    $("#f-region").value = state.region;
    renderVilles();
    $("#f-acheteur").value = state.acheteur;
    $('[data-f="min"]').value = state.min;
    $('[data-f="max"]').value = state.max;
    FLAGS.forEach((k) => { $(`[data-f="${k}"]`).checked = state[k]; });
    $('[data-f="tri"]').value = state.tri;
  }

  function inlineCta() {
    if (state.iso) return `<div class="inline-cta"><span class="i">${icon("seal")}</span>
      <div><b>Pas encore certifié ?</b>Nous vous accompagnons de l'état des lieux jusqu'à la certification ISO.</div>
      <button class="btn btn-coral" type="button" data-quote="audit">Demander un devis</button></div>`;
    return `<div class="inline-cta"><span class="i">${icon("handshake")}</span>
      <div><b>Un de ces marchés vous intéresse ?</b>Nous analysons le dossier et préparons avec vous une offre conforme.</div>
      <button class="btn btn-coral" type="button" data-quote="ao">Être accompagné</button></div>`;
  }

  // ---------- Rendu des résultats ----------
  function render() {
    renderControls();
    renderFacets();
    const res = results();
    const base = open.filter((o) => (state.vue === "favoris" ? store.has("favoris", o.id) : !state.type || o.type === state.type));
    $('[data-kpi="total"]').textContent = fmtNum(base.length);
    $('[data-kpi="results"]').textContent = fmtNum(res.length);
    $('[data-kpi="soon"]').textContent = fmtNum(res.filter((o) => o.limite <= 7).length);
    $('[data-kpi="iso"]').textContent = fmtNum(res.filter((o) => o.iso).length);

    $("[data-count]").textContent = plural(res.length, "marché", "marchés");
    $("[data-summary]").textContent = res.length ? `${fmtMDH(res.reduce((s, o) => s + o.estimation, 0))} d'estimations cumulées` : "";

    const pages = Math.max(1, Math.ceil(res.length / PER_PAGE));
    if (state.page > pages) state.page = pages;
    const slice = res.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);

    if (!res.length) {
      const fav = state.vue === "favoris";
      $("[data-results]").innerHTML = `<div class="empty"><h3>${fav ? "Aucun marché sauvegardé" : "Aucun marché ne correspond"}</h3>
        <p>${fav ? "Cliquez sur « Sauvegarder » sur un marché pour le retrouver ici." : "Élargissez vos critères, ou créez une alerte : vous serez prévenu dès qu'un marché correspondant sera publié."}</p>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;flex-wrap:wrap">
          ${fav ? `<a class="btn btn-ink" href="marches.html">Voir tous les marchés</a>` : `<button class="btn btn-line" type="button" data-reset>Effacer les filtres</button><button class="btn btn-cobalt" type="button" data-alert>Créer une alerte</button>`}
        </div></div>`;
    } else {
      const cards = slice.map(oppCard);
      cards.splice(Math.min(3, cards.length), 0, inlineCta());
      $("[data-results]").innerHTML = cards.join("");
    }

    const pg = $("[data-pages]");
    if (pages <= 1) { pg.innerHTML = ""; }
    else {
      let html = `<button type="button" data-goto="${state.page - 1}" ${state.page === 1 ? "disabled" : ""} aria-label="Page précédente">‹</button>`;
      for (let i = 1; i <= pages; i++) html += `<button type="button" data-goto="${i}" class="${i === state.page ? "is-active" : ""}" ${i === state.page ? 'aria-current="page"' : ""}>${i}</button>`;
      html += `<button type="button" data-goto="${state.page + 1}" ${state.page === pages ? "disabled" : ""} aria-label="Page suivante">›</button>`;
      pg.innerHTML = html;
    }
    syncURL();
  }

  function update(patch) { Object.assign(state, patch, { page: patch.page || 1 }); render(); }

  // ---------- Critères lisibles (alertes) ----------
  function criteria() {
    const c = [];
    if (state.q) c.push(`« ${state.q} »`);
    if (state.type) c.push(D.types[state.type].label);
    state.categorie.forEach((k) => c.push(categorie(k).label));
    state.secteur.forEach((k) => c.push(secteur(k).label));
    if (state.ville) c.push(state.ville); else if (state.region) c.push(state.region);
    if (state.acheteur) c.push(state.acheteur);
    if (state.min || state.max) c.push(`Budget ${state.min ? fmtDH(+state.min) : "0"} – ${state.max ? fmtDH(+state.max) : "∞"}`);
    if (state.iso) c.push("Certification demandée");
    if (state.tpe) c.push("TPE/PME");
    if (state.dce) c.push("DCE disponible");
    return c;
  }

  // ---------- Export CSV ----------
  function exportCSV() {
    const rows = results();
    if (!rows.length) { toast("Aucun marché à exporter"); return; }
    const head = ["Référence", "Type", "Catégorie", "Secteur", "Objet", "Acheteur", "Ville", "Région", "Publication", "Date limite",
      "Estimation (DH)", "Caution provisoire (DH)", "Certification citée", "Procédure", "Lien"];
    const base = location.href.replace(/marches\.html.*$/, "");
    const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [head.map(cell).join(";")].concat(rows.map((o) => [
      o.ref, D.types[o.type].label, categorie(o.categorie).label, secteur(o.secteur).label, o.objet, o.acheteur, o.ville, o.region,
      fmtDate(o.datePub), `${fmtDate(o.dateLimite)} ${o.heure}`, o.estimation, o.caution, o.iso || "", o.procedure, `${base}marche.html?id=${o.id}`
    ].map(cell).join(";")));
    const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `qualimarches-${state.vue === "favoris" ? "favoris" : "marches"}-${fmtDate(today).split("/").reverse().join("-")}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(plural(rows.length, "marché exporté", "marchés exportés"));
  }

  // ---------- Événements ----------
  $("[data-seg]").addEventListener("click", (e) => {
    const a = e.target.closest("a[data-type]");
    if (!a) return;
    e.preventDefault();
    const t = a.dataset.type;
    update(t === "favoris" ? { vue: "favoris", type: "" } : { vue: "", type: t });
  });
  let qTimer;
  $("#q").addEventListener("input", (e) => { clearTimeout(qTimer); qTimer = setTimeout(() => update({ q: e.target.value.trim() }), 200); });
  $("[data-search]").addEventListener("submit", (e) => { e.preventDefault(); clearTimeout(qTimer); update({ q: $("#q").value.trim() }); });
  $("[data-quick]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    const k = b.dataset.q, v = b.dataset.v;
    if (FLAGS.includes(k)) update({ [k]: !state[k] });
    else update({ [k]: String(state[k]) === v ? "" : v });
  });
  $("[data-filters]").addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.facetInput) {
      const k = t.dataset.facetInput;
      const set = new Set(state[k]);
      if (t.checked) set.add(t.value); else set.delete(t.value);
      update({ [k]: [...set] });
    } else if (t.dataset.f === "region") update({ region: t.value, ville: "" });
    else if (t.dataset.f === "ville") update({ ville: t.value, region: t.value ? D.regionOf[t.value] : state.region });
    else if (t.dataset.f === "acheteur") update({ acheteur: t.value });
    else if (t.dataset.f === "min" || t.dataset.f === "max") update({ [t.dataset.f]: t.value });
    else if (FLAGS.includes(t.dataset.f)) update({ [t.dataset.f]: t.checked });
  });
  $('[data-f="tri"]').addEventListener("change", (e) => update({ tri: e.target.value }));
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-reset]")) {
      const clear = { q: "", categorie: [], secteur: [], region: "", ville: "", acheteur: "", min: "", max: "", publie: "", cloture: "" };
      FLAGS.forEach((k) => { clear[k] = false; });
      update(clear);
    }
    if (e.target.closest("[data-alert]")) openAlert(criteria());
    const p = e.target.closest("[data-goto]");
    if (p && !p.disabled) { update({ page: +p.dataset.goto }); $(".results-head").scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  $("[data-export]").addEventListener("click", exportCSV);
  $("[data-toggle-filters]").addEventListener("click", (e) => {
    const isOpen = $("#filters").classList.toggle("is-open");
    e.currentTarget.setAttribute("aria-expanded", isOpen);
  });
  document.addEventListener("qm:favoris", () => { if (state.vue === "favoris") render(); });

  renderStatic();
  render();
})();
