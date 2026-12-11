/* QualiMarchés — page d'accueil */
(function () {
  const { D, icon, esc, fmtShortDH, ouverts, trow, dueText, isoShort, openAlert } = window.QM;
  const open = ouverts();
  const $ = (s) => document.querySelector(s);

  // ---- Fiche de marché dans le hero ----
  const featured = [...open].filter((o) => o.iso && o.type === "ao").sort((a, b) => a.pub - b.pub || b.limite - a.limite)[0] || open[0];
  if (featured) {
    $("[data-hero-tender]").innerHTML = `
      <div class="t-top"><span class="tag tag-coral">${icon("seal")} ${esc(isoShort(featured.iso))}</span><span class="due ${featured.limite <= 7 ? "soon" : ""}">${dueText(featured)}</span></div>
      <b>${esc(featured.objet)}</b>
      <div class="t-meta"><span>${esc(featured.ville)}</span><strong>${fmtShortDH(featured.estimation)}</strong></div>
      <span class="btn btn-coral btn-sm btn-block">${icon("handshake")} Être accompagné</span>`;
  }

  // ---- Barre de recherche ----
  $("[data-finder-cat]").innerHTML = `<option value="">Toutes catégories</option>` +
    D.categories.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join("");
  const bySect = D.secteurs.map((s) => [s, open.filter((o) => o.secteur === s.id).length]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
  $("[data-finder-chips]").innerHTML = `<span>Par secteur :</span>` + bySect.slice(0, 7).map(([s, n]) =>
    `<a class="chip" href="marches.html?secteur=${s.id}">${esc(s.label)} <span class="n">${n}</span></a>`).join("");

  // ---- Tableau des marchés ----
  const TABS = [
    ["all", "Tous", () => true],
    ...D.categories.map((c) => [c.id, c.label, (o) => o.categorie === c.id]),
    ["iso", "Certification demandée", (o) => !!o.iso]
  ];
  let current = "all";
  const tabs = $("[data-board-tabs]");
  function renderBoard() {
    tabs.innerHTML = TABS.map(([k, l, f]) => `<button type="button" class="chip ${k === current ? "is-active" : ""}" aria-pressed="${k === current}" data-tab="${k}">${esc(l)} <span class="n">${open.filter(f).length}</span></button>`).join("");
    const f = TABS.find((t) => t[0] === current)[2];
    const list = open.filter(f).sort((a, b) => a.pub - b.pub || a.limite - b.limite).slice(0, 6);
    $("[data-board]").innerHTML = list.map(trow).join("");
  }
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tab]");
    if (!b) return;
    current = b.dataset.tab;
    renderBoard();
    tabs.querySelector(`[data-tab="${current}"]`).focus();
  });
  renderBoard();
  $("[data-alert-home]").addEventListener("click", () => openAlert([]));

})();
