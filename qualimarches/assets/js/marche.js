/* QualiMarchés — détail d'un marché public */
(function () {
  const { C, D, icon, esc, fmtDH, fmtDate, fmtLong, secteur, categorie, byId, store, tags, trow, dueText, requireAccount, toast, plural, waLink } = window.QM;
  const top = document.querySelector("[data-detail-top]");
  const root = document.querySelector("[data-detail]");
  const id = new URLSearchParams(location.search).get("id");
  const o = byId(id);

  if (!o) {
    top.innerHTML = `<nav class="crumbs" aria-label="Fil d'Ariane"><a href="index.html">Accueil</a><span aria-hidden="true">/</span><a href="marches.html">Marchés publics</a></nav><h1>Marché introuvable</h1>`;
    root.innerHTML = `<div class="detail-layout"><div class="empty"><h3>Ce marché n'existe pas ou n'est plus disponible</h3>
      <p>Il a peut-être été clôturé. Consultez les marchés en cours.</p>
      <a class="btn btn-ink" style="margin-top:16px" href="marches.html">Voir les marchés en cours</a></div></div>`;
    return;
  }

  const cat = categorie(o.categorie);
  const sect = secteur(o.secteur);
  const typeLabel = D.types[o.type].label;
  const source = D.sources.find((s) => s.id === o.source);
  const closed = o.limite < 0;
  document.title = `${o.ref} — ${o.objet.slice(0, 70)} | ${C.name}`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", `${typeLabel} ${o.ref} — ${o.objet} ${o.acheteur}, ${o.ville}.`);

  // ---------- Pièces à préparer (liste indicative) ----------
  const pieces = {
    "Dossier administratif": [
      ["Déclaration sur l'honneur", "Datée et signée par une personne habilitée"],
      ["Pièces justifiant les pouvoirs du signataire", "Statuts, procès-verbal ou délégation de pouvoir"],
      ...(o.caution ? [[`Caution provisoire — ${fmtDH(o.caution)}`, "Récépissé ou attestation de caution personnelle et solidaire"]] : []),
      ["Attestations fiscale et sociale", "En cours de validité, lorsqu'elles sont demandées"]
    ],
    "Dossier technique": [
      ...(D.piecesTechniques[o.categorie] || []),
      ...(o.iso ? [[`Certificat — ${o.iso}`, "Certificat en cours de validité délivré par un organisme accrédité"]] : [])
    ],
    "Offre financière": o.type === "bc"
      ? [["Devis", "Prix unitaires et total, délai d'exécution, validité de l'offre"]]
      : [["Acte d'engagement", "Montant en chiffres et en lettres"], ["Bordereau des prix — détail estimatif", "Cohérent avec l'acte d'engagement"]]
  };
  const key = "pieces_" + o.id;
  const done = new Set(store.get(key));
  let total = 0;
  const piecesHTML = Object.entries(pieces).map(([g, items]) => `
    <div class="pgroup"><h3>${esc(g)}</h3>${items.map(([t, s]) => {
      const pid = `${g}|${t}`; total++;
      const on = done.has(pid);
      return `<label class="piece ${on ? "done" : ""}"><input type="checkbox" data-piece="${esc(pid)}" ${on ? "checked" : ""}>
        <span>${esc(t)}<small>${esc(s)}</small></span></label>`;
    }).join("")}</div>`).join("");

  // ---------- Calendrier ----------
  const steps = [
    { t: "Publication de l'avis", d: fmtLong(o.datePub), cls: "" },
    ...(o.dateVisite ? [{ t: "Visite des lieux", d: `${fmtLong(o.dateVisite)} — heure et lieu précisés dans le DCE`, cls: o.visite <= 0 ? "" : "future" }] : []),
    { t: o.type === "ao" ? "Date limite et ouverture des plis" : "Date limite de remise des offres", d: `${fmtLong(o.dateLimite)} à ${o.heure}`, cls: "key" },
    { t: "Résultats", d: "Publication de l'attributaire et du montant", cls: "future" }
  ];

  // ---------- Marchés similaires ----------
  const similar = D.marches.filter((x) => x.id !== o.id && x.limite >= 0 && (x.secteur === o.secteur || x.categorie === o.categorie))
    .sort((a, b) => (b.secteur === o.secteur) - (a.secteur === o.secteur) || a.limite - b.limite).slice(0, 4);

  const fav = store.has("favoris", o.id), fol = store.has("suivis", o.id);
  const rows = [
    ["Référence", o.ref], ["Type", typeLabel], ["Catégorie", cat.label], ["Secteur", sect.label], ["Source", source ? source.label : "—"],
    ["Acheteur", o.acheteur], ["Lieu d'exécution", `${o.ville} (${o.region})`], ["Date de publication", fmtDate(o.datePub)],
    ["Date limite", `${fmtDate(o.dateLimite)} à ${o.heure}`], ["Visite des lieux", o.dateVisite ? fmtDate(o.dateVisite) : "Non prévue"],
    ["Estimation", fmtDH(o.estimation)], ["Caution provisoire", o.caution ? fmtDH(o.caution) : "Non exigée"],
    ["Certification citée", o.iso || "Aucune"], ["TPE/PME", o.tpe ? "Ouvert / réservé aux TPE/PME" : "Non précisé"],
    ["Délai d'exécution", o.duree], ["Procédure", o.procedure]
  ];
  const waText = `Bonjour, je souhaite être accompagné pour répondre au marché ${o.ref} (${o.acheteur}, ${o.ville}) : ${o.objet}`;

  top.innerHTML = `
    <nav class="crumbs" aria-label="Fil d'Ariane"><a href="index.html">Accueil</a><span aria-hidden="true">/</span>
      <a href="marches.html">Marchés publics</a><span aria-hidden="true">/</span>
      <a href="marches.html?secteur=${o.secteur}">${esc(sect.label)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(o.ref)}</span></nav>
    <div class="opp-top"><span class="opp-ref">${esc(o.ref)}</span>${tags(o)}</div>
    <h1>${esc(o.objet)}</h1>
    <p>${esc(o.acheteur)} · ${esc(o.ville)}</p>`;

  root.innerHTML = `
    <div class="detail-layout">
      <div>
        <section class="panel" aria-label="En bref">
          <div class="facts-grid">
            <div class="fact"><small>Acheteur</small><div>${icon("building")}<span>${esc(o.acheteur)}</span></div></div>
            <div class="fact"><small>Lieu d'exécution</small><div>${icon("pin")}<span>${esc(o.ville)}, ${esc(o.region)}</span></div></div>
            <div class="fact"><small>Date limite</small><div>${icon("calendar")}<span>${fmtDate(o.dateLimite)} à ${esc(o.heure)}</span></div></div>
            <div class="fact"><small>Catégorie</small><div>${icon(cat.icon)}<span>${esc(cat.label)}</span></div></div>
            <div class="fact"><small>Procédure</small><div>${icon("file")}<span>${esc(o.procedure)}</span></div></div>
            <div class="fact"><small>Délai d'exécution</small><div>${icon("clock")}<span>${esc(o.duree)}</span></div></div>
          </div>
          ${o.iso ? `<div class="iso-hint">${icon("seal")}<span><b>${esc(o.iso)}</b> — pas encore certifié ? <a href="audit.html">Notre accompagnement à la certification</a></span></div>` : ""}
        </section>

        <section class="panel" aria-labelledby="h-info"><h2 id="h-info">Informations clés</h2>
          <table class="info"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
        </section>

        <section class="panel" aria-labelledby="h-pieces"><h2 id="h-pieces">Pièces à préparer <small data-progress-label></small></h2>
          <div class="progress" aria-hidden="true"><div data-progress></div></div>
          ${piecesHTML}
          <p class="note">Liste indicative selon la catégorie du marché. Le règlement de consultation fait toujours foi. Votre progression est enregistrée sur cet appareil.</p>
        </section>

        <section class="panel" aria-labelledby="h-cal"><h2 id="h-cal">Calendrier</h2>
          <ol class="timeline">${steps.map((s) => `<li class="${s.cls}"><i></i><div><b>${esc(s.t)}</b><small>${esc(s.d)}</small></div></li>`).join("")}</ol>
        </section>

        ${similar.length ? `<section aria-labelledby="h-sim"><h2 id="h-sim" class="sim-title">Marchés similaires</h2>
          <div class="tender-list">${similar.map(trow).join("")}</div></section>` : ""}
      </div>

      <aside class="side">
        <div class="panel">
          <div class="countdown ${o.limite <= 7 ? "soon" : ""}"><span>${closed ? "Marché" : "Clôture"}</span><strong>${closed ? "Clôturé" : o.limite <= 1 ? dueText(o) : "dans " + plural(o.limite, "jour", "jours")}</strong><small>${fmtLong(o.dateLimite)} à ${esc(o.heure)}</small></div>
          <div class="money est"><small>Estimation</small><strong>${fmtDH(o.estimation)}</strong></div>
          <div class="money"><small>Caution provisoire</small><strong>${o.caution ? fmtDH(o.caution) : "Non exigée"}</strong></div>
          ${o.dce ? `<button class="btn btn-cobalt" type="button" data-dce>${icon("download")} Télécharger le DCE</button>` : `<button class="btn btn-line" type="button" disabled>DCE pas encore disponible</button>`}
          <button class="btn btn-line ${fav ? "is-on" : ""}" type="button" data-fav="${o.id}" aria-pressed="${fav}">${icon("star")} ${fav ? "Sauvegardé" : "Sauvegarder"}</button>
          <button class="btn btn-line ${fol ? "is-on" : ""}" type="button" data-follow="${o.id}" aria-pressed="${fol}">${icon("bell")} ${fol ? "Marché suivi" : "Suivre ce marché"}</button>
          <button class="btn btn-line" type="button" data-ics>${icon("calendar")} Ajouter à mon agenda</button>
        </div>
        <div class="help-card on-dark">
          <h3>Besoin d'aide pour ce marché ?</h3>
          <p>Nous analysons le DCE et préparons avec vous une offre conforme, dans les délais.</p>
          <ul class="ticks">
            <li>Vérification de votre éligibilité</li>
            <li>Montage des dossiers et relecture</li>
            <li>Assistance au dépôt</li>
          </ul>
          <button class="btn btn-coral btn-block" type="button" data-quote="ao" data-marche="${o.id}">${icon("handshake")} Être accompagné</button>
          <a class="btn btn-light btn-block" href="${waLink(waText)}" target="_blank" rel="noopener">${icon("whatsapp")} En parler sur WhatsApp</a>
        </div>
      </aside>
    </div>`;

  // ---------- Progression des pièces ----------
  function progress() {
    const n = done.size;
    root.querySelector("[data-progress]").style.width = `${Math.round((n / total) * 100)}%`;
    root.querySelector("[data-progress-label]").textContent = `${n} / ${total}`;
  }
  root.addEventListener("change", (e) => {
    const cb = e.target.closest("[data-piece]");
    if (!cb) return;
    if (cb.checked) done.add(cb.dataset.piece); else done.delete(cb.dataset.piece);
    cb.closest(".piece").classList.toggle("done", cb.checked);
    store.set(key, [...done]);
    progress();
  });
  progress();

  const dce = root.querySelector("[data-dce]");
  if (dce) dce.addEventListener("click", () => requireAccount("télécharger le dossier de consultation"));

  // ---------- Export agenda (.ics) ----------
  root.querySelector("[data-ics]").addEventListener("click", () => {
    const [h, m] = o.heure.split(":").map(Number);
    const d = new Date(o.dateLimite); d.setHours(h, m, 0, 0);
    const p = (n) => String(n).padStart(2, "0");
    const stamp = (x) => `${x.getFullYear()}${p(x.getMonth() + 1)}${p(x.getDate())}T${p(x.getHours())}${p(x.getMinutes())}00`;
    const end = new Date(d.getTime() + 3600000);
    const txt = (s) => String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//QualiMarches//FR", "BEGIN:VEVENT",
      `UID:qm-${o.id}@${C.domain}`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(d)}`, `DTEND:${stamp(end)}`,
      `SUMMARY:${txt("Date limite " + o.ref)}`, `DESCRIPTION:${txt(o.objet + " — " + o.acheteur)}`, `LOCATION:${txt(o.ville)}`,
      "BEGIN:VALARM", "TRIGGER:-P2D", "ACTION:DISPLAY", `DESCRIPTION:${txt("Dépôt " + o.ref + " dans 2 jours")}`, "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = `${o.ref.replace(/[^\w-]+/g, "_")}.ics`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("Date limite ajoutée à votre agenda (rappel 2 jours avant)");
  });
})();
