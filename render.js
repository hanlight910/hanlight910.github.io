// data.js(window.PROFILE) → 페이지 렌더링. index.html / cv.html 공용.
(function () {
  const P = window.PROFILE;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const isTodo = (s) => /^\s*TODO/.test(String(s ?? ""));
  const txt = (s) => (isTodo(s) ? `<span class="todo">${esc(s)}</span>` : esc(s));
  const link = (l) => (l.url && !isTodo(l.url) ? `<a href="${esc(l.url)}">${esc(l.label)}</a>` : "");

  const authors = (list = [], equal = []) =>
    list.map((a, i) => {
      let s = esc(a) + (equal.includes(i) ? "*" : "");
      return a === P.name ? `<b>${s}</b>` : s;
    }).join(", ");

  const pub = (p) => `
    <li class="pub">
      <div class="pub-title">${txt(p.title)}</div>
      <div class="pub-authors">${authors(p.authors, p.equal || [])}</div>
      <div class="pub-venue"><i>${txt(p.venue)}</i>${p.status && p.status !== "published" ? ` <span class="badge">${esc(p.status)}</span>` : ""}
        ${(p.links || []).map(link).filter(Boolean).map((a) => `<span class="plink">[${a}]</span>`).join(" ")}</div>
    </li>`;

  const section = (id, title, body) => (body ? `<section id="${id}"><h2>${title}</h2>${body}</section>` : "");
  const list = (arr, fn, cls = "") => (arr && arr.length ? `<ul class="${cls}">${arr.map(fn).join("")}</ul>` : "");
  const rows = (arr, left, right) =>
    arr && arr.length ? `<table class="rows">${arr.map((x) => `<tr><td class="l">${left(x)}</td><td>${right(x)}</td></tr>`).join("")}</table>` : "";

  const pubs = P.publications || {};
  const pubBody = [
    pubs.international?.length ? `<h3>International</h3><ol class="pubs">${pubs.international.map(pub).join("")}</ol>` : "",
    pubs.domestic?.length ? `<h3>Domestic</h3><ol class="pubs">${pubs.domestic.map(pub).join("")}</ol>` : "",
    pubs.submitted?.length
      ? `<h3>Under Review</h3><ul>${pubs.submitted.map((s) => `<li>Submitted: ${txt(s.topic)}${s.venue ? ` (${esc(s.venue)})` : ""}</li>`).join("")}</ul>`
      : "",
  ].join("");
  const hasEqual = [...(pubs.international || []), ...(pubs.domestic || [])].some((p) => (p.equal || []).length);

  const header = `
    <header class="hero">
      ${P.photo ? `<img class="photo" src="${esc(P.photo)}" alt="${esc(P.name)}">` : ""}
      <div>
        <h1>${esc(P.name)} <span class="ko">${esc(P.nameKo)}</span></h1>
        <p class="pos">${txt(P.position)}</p>
        <p>${P.lab.url && !isTodo(P.lab.url) ? `<a href="${esc(P.lab.url)}">${esc(P.lab.name)}</a>` : esc(P.lab.name)}, ${esc(P.university)}</p>
        ${P.advisor?.name ? `<p>Advisor: ${P.advisor.url ? `<a href="${esc(P.advisor.url)}">${esc(P.advisor.name)}</a>` : esc(P.advisor.name)}</p>` : ""}
        <p class="links"><a href="mailto:${esc(P.email)}">${esc(P.email)}</a>${P.links.map(link).filter(Boolean).map((a) => ` · ${a}`).join("")}</p>
      </div>
    </header>`;

  const body = [
    section("about", "About", P.bio ? `<p>${txt(P.bio)}</p>` : ""),
    section("interests", "Research Interests", list(P.interests, (i) => `<li>${txt(i)}</li>`)),
    section("news", "News", rows(P.news, (n) => esc(n.date), (n) => esc(n.text))),
    section("education", "Education", rows(P.education, (e) => esc(e.period),
      (e) => `<b>${esc(e.degree)}</b>, ${esc(e.school)}${e.note ? `<br><span class="muted">${esc(e.note)}</span>` : ""}`)),
    section("publications", "Publications", pubBody + (hasEqual ? `<p class="muted small">* Equal contribution</p>` : "")),
    section("patents", "Patents", rows(P.patents, (p) => esc(p.date),
      (p) => `<b>${esc(p.title)}</b><br>${esc((p.inventors || []).join(", "))}${p.number ? ` · ${esc(p.number)}` : ""}${p.status ? ` <span class="badge">${esc(p.status)}</span>` : ""}`)),
    section("reviewer", "Reviewer Service", rows(P.reviewer, (r) => esc(r.year), (r) => `${esc(r.venue)}${r.role ? ` <span class="muted">(${esc(r.role)})</span>` : ""}`)),
    section("projects", "Research Projects", rows(P.projects, (p) => esc(p.period), (p) => `<b>${esc(p.title)}</b>${p.funder ? `, ${esc(p.funder)}` : ""}${p.role ? `<br><span class="muted">${esc(p.role)}</span>` : ""}`)),
    section("awards", "Honors & Awards", rows(P.awards, (a) => esc(a.date), (a) => esc(a.title))),
    section("skills", "Skills", rows(P.skills, (s) => esc(s.category), (s) => esc(s.items.join(", ")))),
  ].join("");

  document.getElementById("app").innerHTML = header + body;
  document.title = document.body.dataset.page === "cv" ? `${P.name} — CV` : P.name;
})();
