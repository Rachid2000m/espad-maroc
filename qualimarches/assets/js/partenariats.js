/* QualiMarchés — annonces de partenariat */
(function () {
  const { D, icon, esc, norm, fmtDate, addDays, domaine, store, openModal, closeModal, requireAccount, toast, plural } = window.QM;
  const $ = (s) => document.querySelector(s);
  const state = { domaine: "", region: "", q: "", sens: "", nature: "" };
  const NATURE = { partenariat: "Partenariat / groupement", "sous-traitance": "Sous-traitance", mission: "Mission ponctuelle" };
  const regions = ["Tout le Maroc", ...Object.keys(D.regions)];

  $("#p-dom").innerHTML = `<option value="">Tous les domaines</option>` + D.domaines.map((d) => `<option value="${d.id}">${esc(d.label)}</option>`).join("");
  $("#p-reg").innerHTML = `<option value="">Toutes les régions</option>` + regions.map((r) => `<option>${esc(r)}</option>`).join("");

  function all() {
    const mine = store.get("annonces").map((a) => ({ ...a, pending: true }));
    return [...mine, ...D.annonces];
  }

  function card(a) {
    const dom = domaine(a.domaine);
    return `<article class="annonce">
      <div class="annonce-top">
        <div class="left">
          <span class="badge ${a.sens === "cherche" ? "badge-violet" : "badge-blue"}">${a.sens === "cherche" ? "Cherche" : "Propose"}</span>
          <span class="badge badge-gray">${esc(NATURE[a.nature] || a.nature)}</span>
          ${a.pending ? `<span class="badge badge-gold badge-dot">En attente de vérification</span>` : ""}
        </div>
        <span class="date">${a.pending ? "Soumise le " + esc(a.date) : "Publiée le " + fmtDate(addDays(-a.pub))}</span>
      </div>
      <h3>${esc(a.titre)}</h3>
      <div class="tags"><span class="badge badge-violet">${esc(dom.label)}</span><span class="badge badge-gold">${esc(a.region)}</span></div>
      <p>${esc(a.texte)}</p>
      <div class="profile">${(a.profil || []).map((p, i) => `<span>${icon(i === 0 ? "briefcase" : i === 1 ? "seal" : "pin")}${esc(p)}</span>`).join("")}</div>
      ${a.pending ? "" : `<div class="annonce-foot"><button class="btn btn-outline btn-sm" type="button" data-contact>${icon("mail")} Contacter l'annonceur</button></div>`}
    </article>`;
  }

  function render() {
    const words = norm(state.q).split(/\s+/).filter(Boolean);
    const res = all().filter((a) =>
      (!state.domaine || a.domaine === state.domaine) &&
      (!state.region || a.region === state.region || a.region === "Tout le Maroc") &&
      (!state.sens || a.sens === state.sens) &&
      (!state.nature || a.nature === state.nature) &&
      (!words.length || words.every((w) => norm([a.titre, a.texte, ...(a.profil || []), domaine(a.domaine).label].join(" ")).includes(w))));
    $("[data-count]").textContent = plural(res.length, "annonce", "annonces");
    $("[data-annonces]").innerHTML = res.length ? res.map(card).join("") : `<div class="empty"><h3>Aucune annonce ne correspond</h3><p>Publiez la vôtre : elle sera visible par les cabinets, laboratoires et experts de la plateforme.</p>
      <button class="btn btn-violet" type="button" data-publish style="margin-top:16px">Publier une annonce</button></div>`;
  }

  $("[data-filter-form]").addEventListener("submit", (e) => {
    e.preventDefault();
    Object.assign(state, { domaine: $("#p-dom").value, region: $("#p-reg").value, q: $("#p-q").value.trim() });
    render();
  });
  ["#p-dom", "#p-reg"].forEach((s) => $(s).addEventListener("change", () => $("[data-filter-form]").requestSubmit()));
  document.querySelectorAll("[data-chips]").forEach((g) => g.addEventListener("click", (e) => {
    const b = e.target.closest("[data-v]");
    if (!b) return;
    g.querySelectorAll(".chip").forEach((c) => c.classList.toggle("is-active", c === b));
    state[g.dataset.chips] = b.dataset.v;
    render();
  }));

  function publish() {
    const m = openModal(`
      <h3>Publier une annonce</h3>
      <p class="sub">Gratuit. Votre annonce est vérifiée par notre équipe avant publication.</p>
      <form class="form-grid" novalidate>
        <fieldset class="full" style="border:0;padding:0;margin:0;display:flex;gap:18px;flex-wrap:wrap">
          <legend class="form-label" style="margin-bottom:8px">Vous…</legend>
          <label class="checkbox"><input type="radio" name="sens" value="cherche" checked> cherchez un partenaire / intervenant</label>
          <label class="checkbox"><input type="radio" name="sens" value="propose"> proposez vos compétences</label>
        </fieldset>
        <div class="form-field"><label for="a-nat">Type</label><select class="select" id="a-nat" name="nature">${Object.entries(NATURE).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></div>
        <div class="form-field"><label for="a-dom">Domaine</label><select class="select" id="a-dom" name="domaine">${D.domaines.map((d) => `<option value="${d.id}">${esc(d.label)}</option>`).join("")}</select></div>
        <div class="form-field"><label for="a-reg">Région</label><select class="select" id="a-reg" name="region">${regions.map((r) => `<option>${esc(r)}</option>`).join("")}</select></div>
        <div class="form-field"><label for="a-org">Vous êtes</label><select class="select" id="a-org" name="org">
          <option>Organisme de certification</option><option>Bureau de contrôle / inspection</option><option>Laboratoire d'essais / d'étalonnage</option>
          <option>Cabinet d'expertise</option><option>Cabinet de conseil</option><option>Auditeur / expert indépendant</option></select></div>
        <div class="form-field full"><label for="a-titre">Titre de l'annonce</label><input class="input" id="a-titre" name="titre" required maxlength="140" placeholder="Ex. Cherche laboratoire ISO/IEC 17025 pour groupement"></div>
        <div class="form-field full"><label for="a-txt">Description</label><textarea class="textarea" id="a-txt" name="texte" required maxlength="1200" placeholder="Marché visé, compétences recherchées ou proposées, accréditations, disponibilités…"></textarea></div>
        <div class="form-field"><label for="a-mail">E-mail de contact</label><input class="input" id="a-mail" name="email" type="email" required placeholder="vous@cabinet.ma"></div>
        <div class="form-field"><label for="a-tel">Téléphone (facultatif)</label><input class="input" id="a-tel" name="tel" type="tel" placeholder="+212 …"></div>
        <p class="form-note full" data-msg role="alert"></p>
        <div class="full"><button class="btn btn-violet btn-block btn-lg" type="submit">Soumettre l'annonce</button></div>
      </form>`, { wide: true, label: "Publier une annonce" });
    m.querySelector("form").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target;
      const bad = [...f.querySelectorAll("[required]")].find((i) => !i.value.trim() || !i.checkValidity());
      if (bad) { m.querySelector("[data-msg]").textContent = "Merci de compléter le titre, la description et un e-mail valide."; bad.focus(); return; }
      const fd = new FormData(f);
      const list = store.get("annonces");
      list.unshift({ id: "u" + Date.now(), sens: fd.get("sens"), nature: fd.get("nature"), domaine: fd.get("domaine"), region: fd.get("region"),
        titre: fd.get("titre").trim(), texte: fd.get("texte").trim(), profil: [fd.get("org")], date: fmtDate(new Date()) });
      store.set("annonces", list);
      closeModal();
      render();
      toast("Annonce reçue : elle sera publiée après vérification");
      window.scrollTo({ top: document.querySelector("[data-annonces]").offsetTop - 120, behavior: "smooth" });
    });
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-publish]")) publish();
    if (e.target.closest("[data-contact]")) requireAccount("contacter l'annonceur");
  });
  render();
})();
