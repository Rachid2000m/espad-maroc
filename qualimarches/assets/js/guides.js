/* QualiMarchés — guides, FAQ et articles */
(function () {
  const { C, D, esc, art, guideCard } = window.QM;
  const $ = (s) => document.querySelector(s);

  // Liste des guides + FAQ
  if ($("[data-guides]")) $("[data-guides]").innerHTML = D.guides.map(guideCard).join("");
  if ($("[data-faq]")) $("[data-faq]").innerHTML = D.faq.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

  // Article
  const root = $("[data-article]");
  if (!root) return;
  const slug = new URLSearchParams(location.search).get("g");
  const i = D.guides.findIndex((x) => x.slug === slug);
  if (i < 0) {
    root.innerHTML = `<div class="empty" style="margin:60px 0"><h3>Guide introuvable</h3><p>Ce guide n'existe pas ou a été déplacé.</p>
      <a class="btn btn-ink" style="margin-top:16px" href="guides.html">Voir tous les guides</a></div>`;
    $("[data-more]").innerHTML = D.guides.slice(0, 3).map(guideCard).join("");
    return;
  }
  const g = D.guides[i];
  document.title = `${g.titre} | ${C.name}`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", g.extrait);

  const body = g.sections.map((s) => `
    <h2>${esc(s.h)}</h2>
    ${(s.p || []).map((p) => `<p>${esc(p)}</p>`).join("")}
    ${s.list ? `<ul>${s.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
    ${s.callout ? `<div class="callout">${esc(s.callout)}</div>` : ""}`).join("");

  root.innerHTML = `<article class="article">
    <nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="index.html">Accueil</a><span>›</span><a href="guides.html">Guides</a><span>›</span><span aria-current="page">${esc(g.cat)}</span></nav>
    <header class="article-head"><span class="badge badge-teal">${esc(g.cat)}</span>
      <h1>${esc(g.titre)}</h1><p class="meta">${g.minutes} min de lecture · ${esc(g.extrait)}</p></header>
    <div class="article-art">${art(g.art, i)}</div>
    <div class="article-body">${body}</div>
    <div class="cta-band" style="margin:48px 0 64px">
      <div><h2>Une mission vous intéresse ?</h2><p>Trouvez-la sur ${esc(C.name)} ou faites-vous accompagner pour la soumission.</p></div>
      <div class="btns"><a class="btn btn-gold" href="marches.html">Explorer les opportunités</a><a class="btn btn-ghost" href="#" data-whatsapp>Être accompagné</a></div>
    </div>
  </article>`;

  const more = D.guides.map((x, k) => [x, k]).filter(([x]) => x.slug !== g.slug).slice(0, 3);
  $("[data-more]").innerHTML = more.map(([x, k]) => guideCard(x, k)).join("");
})();
