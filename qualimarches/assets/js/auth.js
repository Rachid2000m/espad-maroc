/* QualiMarchés — espace client : connexion / inscription (front-end uniquement).
   Branchez ces formulaires sur votre back-end (voir README). */
(function () {
  const { C, D, esc } = window.QM;
  const form = document.querySelector("[data-auth]");
  if (!form) return;
  const msg = form.querySelector("[data-msg]");
  const show = (cls, html) => { msg.innerHTML = `<div class="alert ${cls}">${html}</div>`; };

  const villes = document.querySelector("[data-villes]");
  if (villes) villes.innerHTML = Object.values(D.regions).flat().sort((a, b) => a.localeCompare(b, "fr")).map((v) => `<option ${v === "Casablanca" ? "selected" : ""}>${esc(v)}</option>`).join("");
  const sect = document.querySelector("[data-secteurs]");
  if (sect) sect.innerHTML = D.secteurs.map((s) => `<label class="check"><input type="checkbox" name="secteurs" value="${s.id}"> <span>${esc(s.label)}</span></label>`).join("");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = [...form.querySelectorAll("[required]")].find((i) => (i.type === "checkbox" ? !i.checked : !i.value.trim() || !i.checkValidity()));
    if (bad) {
      const label = bad.type === "checkbox" ? "Merci d'accepter les conditions d'utilisation."
        : bad.type === "email" ? "Indiquez une adresse e-mail valide."
          : bad.type === "password" ? "Le mot de passe doit contenir au moins 8 caractères."
            : "Merci de compléter les champs obligatoires.";
      show("alert-info", label);
      bad.focus();
      return;
    }
    if (C.demo) {
      show("alert-ok", form.dataset.auth === "signup"
        ? "Merci ! <strong>Site de démonstration :</strong> la création d'espace sera active une fois le serveur branché. Vos favoris et alertes sont déjà enregistrés sur cet appareil."
        : "<strong>Site de démonstration :</strong> la connexion sera active une fois le serveur branché.");
      return;
    }
    // Exemple d'intégration : remplacez l'URL par votre API.
    // fetch("/api/" + form.dataset.auth, { method: "POST", body: new FormData(form) })
  });

  const forgot = document.querySelector("[data-forgot]");
  if (forgot) forgot.addEventListener("click", (e) => {
    e.preventDefault();
    show("alert-info", `Pour réinitialiser votre mot de passe, écrivez-nous à <a href="mailto:${esc(C.email)}">${esc(C.email)}</a>.`);
  });
})();
