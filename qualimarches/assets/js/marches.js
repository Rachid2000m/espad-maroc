/* QualiMarchés — recherche des opportunités */
(function () {
  const { D, esc, norm, fmtNum, fmtDH, fmtMDH, fmtLong, fmtDate, today, domaine, store, oppCard, openAlert, plural } = window.QM;
  const PER_PAGE = 8;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  // ---------- État (synchronisé avec l'URL) ----------
  const params = new URLSearchParams(location.search);
  const list = (k) => (params.get(k) || "").split(",").filter(Boolean);
  const state = {
    vue: params.get("vue") || "",
    type: params.get("type") || "",
    source: params.get("source") || "",
    q: params.get("q") || "",
    domaine: list("domaine"),
    norme: list("norme"),
    region: params.get("region") || "",
    ville: params.get("ville") || "",
    acheteur: params.get("acheteur") || "",
    min: params.get("min") || "",
    max: params.get("max") || "",
    tpe: params.get("tpe") === "1",
    dce: params.get("dce") === "1",
    sanscaution: params.get("sanscaution") === "1",
    publie: params.get("publie") || "",
    cloture: params.get("cloture") || "",
    tri: params.get("tri") || "recent",
    page: Math.max(1, parseInt(params.get("page") || "1", 10) || 1)
  };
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
  const open = D.opportunites.filter((o) => o.limite >= 0);
  const haystack = new Map(open.map((o) => [o.id, norm([o.ref, o.objet, o.acheteur, o.ville, o.region, domaine(o.domaine).label, o.procedure, o.qualification, ...o.normes].join(" "))]));

  function match(o, skip) {
    if (state.vue === "favoris") { if (!store.has("favoris", o.id)) return false; }
    else if (state.type && o.type !== state.type) return false;
    if (state.source && o.source !== state.source) return false;
    if (state.q) {
      const h = haystack.get(o.id);
      if (!norm(state.q).split(/\s+/).filter(Boolean).every((t) => h.includes(t))) return false;
    }
    if (skip !== "domaine" && state.domaine.length && !state.domaine.includes(o.domaine)) return false;
    if (skip !== "norme" && state.norme.length && !o.normes.some((n) => state.norme.includes(n))) return false;
    if (state.region && o.region !== state.region) return false;
    if (state.ville && o.ville !== state.ville) return false;
    if (state.acheteur && o.acheteur !== state.acheteur) return false;
    if (state.min && o.estimation < +state.min) return false;
    if (state.max && o.estimation > +state.max) return false;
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

  // ---------- Rendu des contrôles ----------
  const TITLES = {
    "": ["Appels d'offres audit qualité, contrôle et expertise au Maroc", "Trouvez facilement les missions qui correspondent à vos accréditations et à vos zones d'intervention."],
    ao: ["Appels d'offres d'audit, de contrôle et d'expertise", "Appels d'offres publics et appels à manifestation d'intérêt ouverts aux cabinets et organismes accrédités."],
    bc: ["Bons de commande : audit, contrôle, étalonnage et expertise", "Petites missions publiques à réponse rapide : devis, délais courts, sans caution provisoire."],
    prive: ["Consultations privées des donneurs d'ordres", "Audits fournisseurs, audits énergétiques, HSE et certifications demandés par les entreprises."],
    favoris: ["Mes favoris", "Les opportunités que vous avez sauvegardées sur cet appareil. Exportez-les en CSV pour votre revue go / no-go."]
  };

  function renderStatic() {
    $$("[data-today]").forEach((el) => { el.textContent = fmtLong(today); });
    $("[data-sources]").innerHTML = [`<button type="button" class="chip" data-source="">Toutes les sources</button>`]
      .concat(D.sources.map((s) => `<button type="button" class="chip" data-source="${s.id}">${esc(s.label)}</button>`)).join("");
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
    domaine: { items: D.domaines.map((d) => [d.id, d.label]), count: (v) => open.filter((o) => o.domaine === v && match(o, "domaine")).length },
    norme: { items: D.normes.map((n) => [n, n]), count: (v) => open.filter((o) => o.normes.includes(v) && match(o, "norme")).length }
  };
  function renderFacets() {
    Object.entries(FACETS).forEach(([k, f]) => {
      const box = $(`[data-facet="${k}"]`);
      if (!box.children.length) {
        box.innerHTML = f.items.map(([v, l]) => `<label class="filter-opt"><input type="checkbox" data-facet-input="${k}" value="${esc(v)}">
          <span>${esc(l)}</span><span class="count"></span></label>`).join("");
      }
      box.querySelectorAll("input").forEach((i) => {
        i.checked = state[k].includes(i.value);
        i.closest(".filter-opt").querySelector(".count").textContent = f.count(i.value);
      });
    });
  }

  function renderControls() {
    const key = state.vue === "favoris" ? "favoris" : state.type;
    $$("[data-seg] a").forEach((a) => a.classList.toggle("is-active", a.dataset.type === key));
    $$(".main-nav a").forEach((a) => {
      const h = a.getAttribute("href");
      a.classList.toggle("is-current", key === "bc" ? h === "marches.html?type=bc" : h === "marches.html");
    });
    const [t, s] = TITLES[key] || TITLES[""];
    $("[data-title]").textContent = t;
    $("[data-subtitle]").textContent = s;
    document.title = `${t} | ${window.QM.C.name}`;
    $$("[data-source]").forEach((b) => b.classList.toggle("is-active", b.dataset.source === state.source));
    $$("[data-quick] [data-q]").forEach((b) => {
      const k = b.dataset.q, v = b.dataset.v;
      const on = (k === "tpe" || k === "dce") ? state[k] : String(state[k]) === v;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });
    $("#q").value = state.q;
    $("#f-region").value = state.region;
    renderVilles();
    $("#f-acheteur").value = state.acheteur;
    $('[data-f="min"]').value = state.min;
    $('[data-f="max"]').value = state.max;
    $('[data-f="tpe"]').checked = state.tpe;
    $('[data-f="dce"]').checked = state.dce;
    $('[data-f="sanscaution"]').checked = state.sanscaution;
    $('[data-f="tri"]').value = state.tri;
  }

  // ---------- Rendu des résultats ----------
  function render() {
    renderControls();
    renderFacets();
    const res = results();
    const base = open.filter((o) => (state.vue === "favoris" ? store.has("favoris", o.id) : !state.type || o.type === state.type));
    $('[data-kpi="total"]').textContent = fmtNum(base.length);
    $('[data-kpi="results"]').textContent = fmtNum(res.length);
    $('[data-kpi="tpe"]').textContent = fmtNum(res.filter((o) => o.tpe).length);
    $('[data-kpi="sources"]').textContent = fmtNum(new Set(res.map((o) => o.source)).size);

    $("[data-count]").textContent = plural(res.length, "résultat", "résultats");
    $("[data-summary]").textContent = res.length
      ? `${fmtMDH(res.reduce((s, o) => s + o.estimation, 0))} estimés · ${plural(res.filter((o) => o.limite <= 7).length, "clôture", "clôtures")} sous 7 jours`
      : "";

    const pages = Math.max(1, Math.ceil(res.length / PER_PAGE));
    if (state.page > pages) state.page = pages;
    const slice = res.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);

    if (!res.length) {
      const fav = state.vue === "favoris";
      $("[data-results]").innerHTML = `<div class="empty"><h3>${fav ? "Aucun favori pour l'instant" : "Aucune opportunité ne correspond"}</h3>
        <p>${fav ? "Cliquez sur « Ajouter aux favoris » sur une opportunité pour la retrouver ici." : "Élargissez vos critères ou créez une alerte : vous serez prévenu dès qu'une mission correspondante sera publiée."}</p>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;flex-wrap:wrap">
          ${fav ? `<a class="btn btn-ink" href="marches.html">Explorer les opportunités</a>` : `<button class="btn btn-outline" type="button" data-reset>Effacer les filtres</button><button class="btn btn-blue" type="button" data-alert>Créer une alerte</button>`}
        </div></div>`;
    } else {
      $("[data-results]").innerHTML = slice.map(oppCard).join("");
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
    if (state.source) c.push(D.sources.find((s) => s.id === state.source).label);
    state.domaine.forEach((d) => c.push(domaine(d).label));
    state.norme.forEach((n) => c.push(n));
    if (state.ville) c.push(state.ville); else if (state.region) c.push(state.region);
    if (state.acheteur) c.push(state.acheteur);
    if (state.min || state.max) c.push(`Budget ${state.min ? fmtDH(+state.min) : "0"} – ${state.max ? fmtDH(+state.max) : "∞"}`);
    if (state.tpe) c.push("TPE/PME");
    if (state.dce) c.push("DCE disponible");
    return c;
  }

  // ---------- Export CSV ----------
  function exportCSV() {
    const rows = results();
    if (!rows.length) { window.QM.toast("Aucune opportunité à exporter"); return; }
    const head = ["Référence", "Type", "Domaine", "Objet", "Acheteur", "Ville", "Région", "Publication", "Date limite", "Estimation (DH)", "Caution provisoire (DH)", "Procédure", "Lien"];
    const base = location.href.replace(/marches\.html.*$/, "");
    const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [head.map(cell).join(";")].concat(rows.map((o) => [
      o.ref, D.types[o.type].label, domaine(o.domaine).label, o.objet, o.acheteur, o.ville, o.region,
      fmtDate(o.datePub), `${fmtDate(o.dateLimite)} ${o.heure}`, o.estimation, o.caution, o.procedure, `${base}marche.html?id=${o.id}`
    ].map(cell).join(";")));
    const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `qualimarches-${state.vue === "favoris" ? "favoris" : "opportunites"}-${fmtDate(today).split("/").reverse().join("-")}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    window.QM.toast(`${plural(rows.length, "opportunité exportée", "opportunités exportées")}`);
  }

  // ---------- Événements ----------
  document.querySelector("[data-seg]").addEventListener("click", (e) => {
    const a = e.target.closest("a[data-type]");
    if (!a) return;
    e.preventDefault();
    const t = a.dataset.type;
    update(t === "favoris" ? { vue: "favoris", type: "" } : { vue: "", type: t });
  });
  $("[data-sources]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-source]");
    if (b) update({ source: b.dataset.source === state.source ? "" : b.dataset.source });
  });
  let qTimer;
  $("#q").addEventListener("input", (e) => { clearTimeout(qTimer); qTimer = setTimeout(() => update({ q: e.target.value.trim() }), 200); });
  $("[data-search]").addEventListener("submit", (e) => { e.preventDefault(); update({ q: $("#q").value.trim() }); });
  $("[data-quick]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    const k = b.dataset.q, v = b.dataset.v;
    if (k === "tpe" || k === "dce") update({ [k]: !state[k] });
    else update({ [k]: String(state[k]) === v ? "" : v });
  });
  $("[data-filters]").addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.facetInput) {
      const k = t.dataset.facetInput;
      const set = new Set(state[k]);
      t.checked ? set.add(t.value) : set.delete(t.value);
      update({ [k]: [...set] });
    } else if (t.dataset.f === "region") update({ region: t.value, ville: "" });
    else if (t.dataset.f === "ville") update({ ville: t.value, region: t.value ? D.regionOf[t.value] : state.region });
    else if (t.dataset.f === "acheteur") update({ acheteur: t.value });
    else if (t.dataset.f === "min" || t.dataset.f === "max") update({ [t.dataset.f]: t.value });
    else if (t.type === "checkbox" && t.dataset.f) update({ [t.dataset.f]: t.checked });
  });
  $('[data-f="tri"]').addEventListener("change", (e) => update({ tri: e.target.value }));
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-reset]")) {
      update({ source: "", q: "", domaine: [], norme: [], region: "", ville: "", acheteur: "", min: "", max: "", tpe: false, dce: false, sanscaution: false, publie: "", cloture: "" });
    }
    if (e.target.closest("[data-alert]")) openAlert(criteria());
    const p = e.target.closest("[data-goto]");
    if (p && !p.disabled) { update({ page: +p.dataset.goto }); document.querySelector(".results-head").scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  $("[data-export]").addEventListener("click", exportCSV);
  $("[data-toggle-filters]").addEventListener("click", (e) => {
    const open = $("#filters").classList.toggle("is-open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
  document.addEventListener("qm:favoris", () => { if (state.vue === "favoris") render(); });

  renderStatic();
  render();
})();
