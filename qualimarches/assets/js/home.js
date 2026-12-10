/* QualiMarchés — page d'accueil */
(function () {
  const { D, icon, esc, fmtNum, fmtDH, fmtMDH, fmtLong, today, domaine, deadlineBadge, guideCard, openAlert } = window.QM;
  const all = D.opportunites;
  const open = all.filter((o) => o.limite >= 0);

  // ---- Compteurs ----
  const counts = {
    ao: open.filter((o) => o.type !== "bc").length,
    bc: open.filter((o) => o.type === "bc").length,
    week: open.filter((o) => o.pub <= 6).length
  };
  document.querySelectorAll("[data-count]").forEach((el) => { el.textContent = fmtNum(counts[el.dataset.count] ?? 0); });
  document.querySelectorAll("[data-today]").forEach((el) => { el.textContent = fmtLong(today); });

  const week = open.filter((o) => o.pub <= 6);
  const stats = {
    week: "+" + fmtNum(week.length),
    montant: "+" + fmtMDH(week.reduce((s, o) => s + o.estimation, 0)),
    acheteurs: fmtNum(new Set(week.map((o) => o.acheteur + o.ville)).size),
    urgent: fmtNum(open.filter((o) => o.limite <= 7).length)
  };
  document.querySelectorAll("[data-stat]").forEach((el) => { el.textContent = stats[el.dataset.stat]; });

  // ---- Carrousel « En direct » ----
  const latest = [...open].sort((a, b) => a.pub - b.pub || b.estimation - a.estimation).slice(0, 7);
  const track = document.querySelector("[data-track]");
  const dots = document.querySelector("[data-dots]");
  track.innerHTML = latest.map((o) => `
    <article class="live-card" aria-roledescription="diapositive">
      <div class="live-card-body live-card-top">
        <span class="icon-tile">${icon(domaine(o.domaine).icon)}</span>
        <div style="flex:1">
          <div class="live-card-meta"><span style="display:flex;gap:6px;flex-wrap:wrap"><span class="badge badge-teal">${esc(domaine(o.domaine).label)}</span>${o.type === "bc" ? '<span class="badge badge-gray">Bon de commande</span>' : o.type === "prive" ? '<span class="badge badge-gold">Privé</span>' : ""}${o.isNew ? '<span class="badge badge-red badge-dot">Nouveau</span>' : ""}</span><span class="ref">${esc(o.ref)}</span></div>
          <h3>${esc(o.objet.length > 130 ? o.objet.slice(0, 127) + "…" : o.objet)}</h3>
          <div class="buyer">${esc(o.acheteur)}</div>
        </div>
      </div>
      <div class="live-card-foot">
        <span>${icon("pin")} ${esc(o.ville.toUpperCase())}</span>
        <span>${icon("money")} Estimation <strong>${fmtDH(o.estimation)}</strong></span>
        ${deadlineBadge(o)}
        <a class="btn btn-ink btn-sm" href="marche.html?id=${o.id}">Voir le détail ${icon("arrow")}</a>
      </div>
    </article>`).join("");
  dots.innerHTML = latest.map((_, i) => `<button aria-label="Aller à la diapositive ${i + 1}"></button>`).join("");

  let idx = 0, timer;
  function go(i) {
    idx = (i + latest.length) % latest.length;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dots.querySelectorAll("button").forEach((b, k) => b.classList.toggle("is-active", k === idx));
    track.querySelectorAll(".live-card").forEach((c, k) => c.setAttribute("aria-hidden", k !== idx));
  }
  function auto() { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => go(idx + 1), 6000); }
  document.querySelector("[data-prev]").addEventListener("click", () => { go(idx - 1); auto(); });
  document.querySelector("[data-next]").addEventListener("click", () => { go(idx + 1); auto(); });
  dots.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { go([...dots.children].indexOf(b)); auto(); } });
  const car = document.querySelector("[data-carousel]");
  car.addEventListener("mouseenter", () => clearInterval(timer));
  car.addEventListener("mouseleave", auto);
  let x0 = null;
  car.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  car.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1)); x0 = null; auto(); });
  go(0); auto();

  // ---- Explorer le marché ----
  const countBy = (key) => {
    const m = new Map();
    open.forEach((o) => m.set(o[key], (m.get(o[key]) || 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  };
  const li = (href, label, n) => `<li><a href="${href}"><span>${esc(label)}</span><span>${fmtNum(n)}</span></a></li>`;
  const byDom = countBy("domaine").slice(0, 5);
  const byVille = countBy("ville").slice(0, 5);
  const byAch = countBy("acheteur").slice(0, 4);
  const byType = [["ao", "Appels d'offres"], ["bc", "Bons de commande"], ["prive", "Consultations privées"]]
    .map(([t, l]) => [t, l, open.filter((o) => o.type === t).length]);
  document.querySelector("[data-explore]").innerHTML = `
    <div class="explore-card"><h3>Par domaine</h3><ul>${byDom.map(([k, n]) => li(`marches.html?domaine=${k}`, domaine(k).label, n)).join("")}</ul><a class="link-arrow" href="marches.html">Tous les domaines →</a></div>
    <div class="explore-card"><h3>Par ville</h3><ul>${byVille.map(([k, n]) => li(`marches.html?ville=${encodeURIComponent(k)}`, k, n)).join("")}</ul><a class="link-arrow" href="marches.html">Toutes les villes →</a></div>
    <div class="explore-card"><h3>Par acheteur</h3><ul>${byAch.map(([k, n]) => li(`marches.html?q=${encodeURIComponent(k)}`, k, n)).join("")}</ul><a class="link-arrow" href="marches.html">Tous les acheteurs →</a></div>
    <div class="explore-card"><h3>Par type d'opportunité</h3><ul>${byType.map(([t, l, n]) => li(`marches.html?type=${t}`, l, n)).join("")}</ul><a class="link-arrow" href="marches.html">Toutes les opportunités →</a></div>`;

  // ---- Onglets fonctionnalités ----
  const tabs = [...document.querySelectorAll("[data-tabs] [role=tab]")];
  function select(tab) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus(); }
    });
  });
  document.querySelectorAll("[data-open-alert]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openAlert(["Étalonnage", "Rabat-Salé-Kénitra"]); }));

  // ---- Guides ----
  document.querySelector("[data-guides]").innerHTML = D.guides.slice(0, 3).map(guideCard).join("");
})();
