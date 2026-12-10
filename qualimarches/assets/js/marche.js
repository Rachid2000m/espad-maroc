/* QualiMarchés — détail d'une opportunité */
(function () {
  const { C, D, icon, esc, fmtDH, fmtDate, fmtLong, addDays, domaine, byId, store, badges, requireAccount, toast, plural } = window.QM;
  const root = document.querySelector("[data-detail]");
  const id = new URLSearchParams(location.search).get("id");
  const o = byId(id);

  if (!o) {
    root.innerHTML = `<div class="empty" style="margin:60px 0"><h3>Opportunité introuvable</h3>
      <p>Cette opportunité n'existe pas ou n'est plus disponible.</p>
      <a class="btn btn-ink" style="margin-top:16px" href="marches.html">Voir toutes les opportunités</a></div>`;
    return;
  }

  const dom = domaine(o.domaine);
  const typeLabel = D.types[o.type].label;
  const source = D.sources.find((s) => s.id === o.source);
  document.title = `${o.ref} — ${dom.label} | ${C.name}`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", o.objet);

  // ---------- Pièces à fournir (liste indicative) ----------
  const pieces = {
    "Dossier administratif": [
      ["Déclaration sur l'honneur", "Datée et signée par une personne habilitée"],
      ["Pièces justifiant les pouvoirs du signataire", "Statuts, procès-verbal ou délégation de pouvoir"],
      ...(o.caution ? [[`Caution provisoire — ${fmtDH(o.caution)}`, "Récépissé ou attestation de caution personnelle et solidaire"]] : []),
      ["Attestations fiscale et sociale", "En cours de validité, lorsqu'elles sont demandées par le règlement"],
      ...(o.type === "prive" ? [["Présentation de l'organisme", "Références, moyens humains et matériels"]] : [])
    ],
    "Dossier technique": D.piecesTechniques[o.domaine] || [],
    "Offre financière": o.type === "bc"
      ? [["Devis", "Prix unitaires et total, délai d'exécution, validité de l'offre"]]
      : o.type === "prive"
        ? [["Proposition financière", "Décomposition en jours-intervenant et frais"]]
        : [["Acte d'engagement", "Montant en chiffres et en lettres"], ["Bordereau des prix — détail estimatif", "Cohérent avec l'acte d'engagement"]]
  };
  const key = "pieces_" + o.id;
  const done = new Set(store.get(key));
  let total = 0;
  const piecesHTML = Object.entries(pieces).map(([g, items]) => `
    <div class="pieces-group"><h3>${esc(g)}</h3>${items.map(([t, s]) => {
      const pid = `${g}|${t}`; total++;
      const on = done.has(pid);
      return `<label class="piece ${on ? "done" : ""}"><input type="checkbox" data-piece="${esc(pid)}" ${on ? "checked" : ""}>
        <span>${esc(t)}<small>${esc(s)}</small></span></label>`;
    }).join("")}</div>`).join("");

  // ---------- Calendrier ----------
  const steps = [
    { t: "Publication de l'avis", d: fmtLong(o.datePub), cls: "" },
    ...(o.visite != null ? [{ t: "Visite des lieux", d: fmtLong(addDays(o.visite)) + " — se référer au DCE pour l'heure et le lieu", cls: o.visite <= 0 ? "" : "future" }] : []),
    { t: o.type === "ao" ? "Date limite et ouverture des plis" : "Date limite de remise des offres", d: `${fmtLong(o.dateLimite)} à ${o.heure}`, cls: "key" },
    { t: "Résultats", d: "Publication de l'attributaire et du montant", cls: "future" }
  ];

  // ---------- Similaires ----------
  const similar = D.opportunites.filter((x) => x.id !== o.id && x.limite >= 0 && (x.domaine === o.domaine || x.normes.some((n) => o.normes.includes(n))))
    .sort((a, b) => (b.domaine === o.domaine) - (a.domaine === o.domaine) || a.limite - b.limite).slice(0, 4);

  const fav = store.has("favoris", o.id), fol = store.has("suivis", o.id);
  const listHref = o.type === "bc" ? "marches.html?type=bc" : "marches.html";
  const rows = [
    ["Référence", o.ref], ["Type", typeLabel], ["Source", source ? source.label : "—"], ["Acheteur", o.acheteur],
    ["Région", o.region], ["Ville / lieu d'exécution", o.ville], ["Date de publication", fmtDate(o.datePub)],
    ["Date limite", `${fmtDate(o.dateLimite)} à ${o.heure}`],
    ["Visite des lieux", o.visite != null ? fmtDate(addDays(o.visite)) : "Non prévue"],
    ["Estimation", fmtDH(o.estimation, true)], ["Caution provisoire", o.caution ? fmtDH(o.caution, true) : "Non exigée"],
    ["TPE/PME", o.tpe ? "Ouvert / réservé aux TPE/PME" : "Non"], ["Référentiels cités", o.normes.length ? o.normes.join(", ") : "—"],
    ["Qualification exigée", o.qualification], ["Délai d'exécution", o.duree], ["Procédure", o.procedure]
  ];

  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="index.html">Accueil</a><span>›</span>
      <a href="${listHref}">${o.type === "bc" ? "Bons de commande" : "Appels d'offres"}</a><span>›</span>
      <a href="marches.html?domaine=${o.domaine}">${esc(dom.label)}</a><span>›</span><span aria-current="page">${esc(o.ref)}</span></nav>
    <div class="detail-layout">
      <div>
        <section class="panel detail-head">
          <div class="opp-top"><span class="opp-ref">${esc(o.ref)}</span>${badges(o)}</div>
          <h1>${esc(o.objet)}</h1>
          <div class="buyer">${esc(o.acheteur)} · ${esc(o.ville)}</div>
          <div class="facts-grid">
            <div class="fact"><small>Acheteur</small><div>${icon("building")}<span>${esc(o.acheteur)}</span></div></div>
            <div class="fact"><small>Lieu d'exécution</small><div>${icon("pin")}<span>${esc(o.ville)}, ${esc(o.region)}</span></div></div>
            <div class="fact"><small>Date limite</small><div>${icon("calendar")}<span>${fmtDate(o.dateLimite)} à ${esc(o.heure)}</span></div></div>
            <div class="fact"><small>Procédure</small><div>${icon("file")}<span>${esc(o.procedure)}</span></div></div>
            <div class="fact"><small>Domaine</small><div>${icon(dom.icon)}<span>${esc(dom.label)}</span></div></div>
            <div class="fact"><small>Délai d'exécution</small><div>${icon("clock")}<span>${esc(o.duree)}</span></div></div>
          </div>
        </section>

        <section class="panel" aria-labelledby="h-info"><h2 id="h-info">Informations clés</h2>
          <table class="info-table"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
        </section>

        <section class="panel" aria-labelledby="h-pieces"><h2 id="h-pieces">Lecture du DCE : pièces à préparer <small data-progress-label></small></h2>
          <div class="progress" aria-hidden="true"><div data-progress></div></div>
          ${piecesHTML}
          <p class="form-note">Liste indicative générée à partir du type de mission. Le règlement de consultation du DCE fait toujours foi. Votre progression est enregistrée sur cet appareil.</p>
        </section>

        <section class="panel" aria-labelledby="h-cal"><h2 id="h-cal">Calendrier</h2>
          <ol class="timeline">${steps.map((s) => `<li class="${s.cls}"><i></i><div><b>${esc(s.t)}</b><small>${esc(s.d)}</small></div></li>`).join("")}</ol>
        </section>
      </div>

      <aside>
        <div class="panel side-card">
          <div class="countdown ${o.limite <= 5 ? "urgent" : ""}"><span>Clôture dans</span><strong>${o.limite <= 0 ? "Aujourd'hui" : plural(o.limite, "jour", "jours")}</strong><small>${fmtLong(o.dateLimite)} à ${esc(o.heure)}</small></div>
          <div class="money"><small>Estimation</small><strong>${fmtDH(o.estimation, true)}</strong></div>
          <div class="money caution"><small>Caution provisoire</small><strong>${o.caution ? fmtDH(o.caution, true) : "Non exigée"}</strong></div>
          ${o.dce ? `<button class="btn btn-blue" type="button" data-dce>${icon("download")} Télécharger le DCE</button>` : `<button class="btn btn-outline" type="button" disabled title="Le DCE sera ajouté dès sa publication">DCE non encore disponible</button>`}
          <button class="btn btn-outline btn-fav ${fav ? "is-on" : ""}" type="button" data-fav="${o.id}" aria-pressed="${fav}">${icon("star")} ${fav ? "Dans vos favoris" : "Ajouter aux favoris"}</button>
          <button class="btn btn-outline btn-follow ${fol ? "is-on" : ""}" type="button" data-follow="${o.id}" aria-pressed="${fol}">${fol ? "Marché suivi" : "Suivre ce marché"}</button>
          <button class="btn btn-outline" type="button" data-ics>${icon("calendar")} Ajouter à mon agenda</button>
          <button class="btn btn-teal" type="button" data-whatsapp>${icon("whatsapp")} Être accompagné</button>
        </div>
        ${similar.length ? `<div class="panel"><h2 style="font-size:17px">Opportunités similaires</h2><div class="similar">${similar.map((s) => `
          <a href="marche.html?id=${s.id}"><b>${esc(s.objet.length > 90 ? s.objet.slice(0, 88) + "…" : s.objet)}</b>
          <small>${esc(s.ville)} · ${fmtDH(s.estimation)} · limite dans ${s.limite} j</small></a>`).join("")}</div></div>` : ""}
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
    cb.checked ? done.add(cb.dataset.piece) : done.delete(cb.dataset.piece);
    cb.closest(".piece").classList.toggle("done", cb.checked);
    store.set(key, [...done]);
    progress();
  });
  progress();

  root.querySelector("[data-dce]")?.addEventListener("click", () => requireAccount("télécharger le DCE"));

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
    toast("Événement ajouté (rappel 2 jours avant)");
  });
})();
