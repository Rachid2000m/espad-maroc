/* QualiMarchés — article de guide (guide.html?g=slug) */
(function () {
  const { C, D, esc, art, guideCard } = window.QM;
  const $ = (s) => document.querySelector(s);
  const head = $("[data-article-head]");
  const root = $("[data-article]");
  if (!root) return;

  const slug = new URLSearchParams(location.search).get("g");
  const i = D.guides.findIndex((x) => x.slug === slug);
  const crumbs = (last) => `<nav class="crumbs" aria-label="Fil d'Ariane"><a href="index.html">Accueil</a><span aria-hidden="true">/</span><a href="guides.html">Guides</a>${last ? `<span aria-hidden="true">/</span><span aria-current="page">${esc(last)}</span>` : ""}</nav>`;

  if (i < 0) {
    head.innerHTML = `${crumbs()}<h1>Guide introuvable</h1><p>Ce guide n'existe pas ou a été déplacé.</p>`;
    root.innerHTML = `<div class="empty"><h3>Consultez nos autres guides</h3><a class="btn btn-ink" style="margin-top:16px" href="guides.html">Voir tous les guides</a></div>`;
    $("[data-more]").innerHTML = D.guides.slice(0, 3).map(guideCard).join("");
    return;
  }

  const g = D.guides[i];
  document.title = `${g.titre} | ${C.name}`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", g.extrait);

  // Le service mis en avant dépend du thème du guide
  const svc = /qualit|outil/i.test(g.cat)
    ? (/outil/i.test(g.cat) ? ["outils", "Digitalisez votre système qualité", "Découvrez nos outils qualité sur vos propres cas d'usage.", "Demander une démonstration"]
      : ["audit", "Préparez votre certification", "De l'état des lieux à l'audit de certification, nous vous accompagnons.", "Demander un devis d'audit"])
    : ["ao", "Un appel d'offres à préparer ?", "Envoyez-nous la référence du marché : nous vous disons rapidement ce qu'il faut préparer.", "Être accompagné"];

  head.innerHTML = `${crumbs(g.cat)}<span class="tag tag-coral" style="margin-bottom:14px">${esc(g.cat)}</span>
    <h1>${esc(g.titre)}</h1><p>${g.minutes} min de lecture · ${esc(g.extrait)}</p>`;

  const body = g.sections.map((s) => `
    <h2>${esc(s.h)}</h2>
    ${(s.p || []).map((p) => `<p>${esc(p)}</p>`).join("")}
    ${s.list ? `<ul>${s.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
    ${s.callout ? `<div class="callout">${esc(s.callout)}</div>` : ""}`).join("");

  root.innerHTML = `<article class="article">
    <div class="article-art">${art(g.art, i)}</div>
    <div class="article-body">${body}</div>
    <div class="cta zellige" style="margin-top:44px">
      <div><h2>${esc(svc[1])}</h2><p>${esc(svc[2])}</p></div>
      <div class="btns"><button class="btn btn-coral btn-lg" type="button" data-quote="${svc[0]}">${esc(svc[3])}</button>
        <a class="btn btn-light btn-lg" href="marches.html">Voir les marchés</a></div>
    </div>
  </article>`;

  const more = D.guides.map((x, k) => [x, k]).filter(([x]) => x.slug !== g.slug).slice(0, 3);
  $("[data-more]").innerHTML = more.map(([x, k]) => guideCard(x, k)).join("");
})();
