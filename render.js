// data.js(window.PROFILE) → 페이지 렌더링. index.html / cv.html 공용.
// 레이아웃: 상단 masthead + 왼쪽 프로필 사이드바 + 본문 (CV는 사이드바 없이 인쇄용)
(function () {
  const P = window.PROFILE;
  const page = document.body.dataset.page;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const isTodo = (s) => /^\s*TODO/.test(String(s ?? ""));
  const txt = (s) => (isTodo(s) ? `<span class="todo">${esc(s)}</span>` : esc(s));
  const okUrl = (u) => u && !isTodo(u);

  // --- 아이콘 (inline SVG) ---
  const ICON = {
    pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
    org: '<path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3zm-7 9.2V16l7 4 7-4v-3.8L12 16l-7-3.8z"/>',
    mail: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>',
    github: '<path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/>',
    scholar: '<path d="M12 3 1 9l11 6 11-6-11-6zm-6 9.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5L12 16l-6-3.5z"/>',
    link: '<path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zM8 18a4 4 0 0 1-2.8-6.8l2.1-2.1 1.4 1.4-2.1 2.1A2 2 0 1 0 9.4 15.4l2.1-2.1 1.4 1.4-2.1 2.1A4 4 0 0 1 8 18zm8.7-3.1-1.4-1.4 2.1-2.1a2 2 0 1 0-2.8-2.8l-2.1 2.1-1.4-1.4 2.1-2.1a4 4 0 1 1 5.6 5.6l-2.1 2.1z"/>',
    cv: '<path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5L14 3.5zM8 12v2h8v-2H8zm0 4v2h8v-2H8z"/>',
  };
  const icon = (k) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[k] || ICON.link}</svg>`;
  const iconFor = (label) => ({ github: "github", "google scholar": "scholar", cv: "cv" }[label.toLowerCase()] || "link");

  // --- 공통 조각 ---
  const authors = (list = [], equal = []) =>
    list.map((a, i) => { const s = esc(a) + (equal.includes(i) ? "*" : ""); return a === P.name ? `<b>${s}</b>` : s; }).join(", ");

  const pub = (p) => `
    <li class="pub">
      <div class="pub-title">${txt(p.title)}</div>
      <div class="pub-authors">${authors(p.authors, p.equal || [])}</div>
      <div class="pub-venue"><span class="venue">${txt(p.venue)}</span>${p.status && p.status !== "published" ? `<span class="badge">${esc(p.status)}</span>` : ""}
        ${(p.links || []).filter((l) => okUrl(l.url)).map((l) => `<a class="btn" href="${esc(l.url)}">${esc(l.label)}</a>`).join("")}</div>
    </li>`;

  const section = (id, title, body) => (body ? `<section id="${id}"><h2>${title}</h2>${body}</section>` : "");
  const bullets = (arr, fn) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${fn(x)}</li>`).join("")}</ul>` : "");
  // 항목형: 굵은 제목 + 오른쪽 날짜, 아래 부가 설명 (Education, Experience 등)
  const entries = (arr, fn) => (arr && arr.length ? `<div class="entries">${arr.map((x) => { const e = fn(x);
    return `<div class="entry"><div class="entry-head"><span class="entry-title">${e.title}</span><span class="entry-date">${e.date || ""}</span></div>${e.sub ? `<div class="entry-sub">${e.sub}</div>` : ""}</div>`; }).join("")}</div>` : "");

  const pubs = P.publications || {};
  const pubBody = [
    pubs.international?.length ? `<h3>International</h3><ol class="pubs">${pubs.international.map(pub).join("")}</ol>` : "",
    pubs.domestic?.length ? `<h3>Domestic</h3><ol class="pubs">${pubs.domestic.map(pub).join("")}</ol>` : "",
    pubs.submitted?.length ? `<h3>Under Review</h3><ul>${pubs.submitted.map((s) => `<li>Submitted: ${txt(s.topic)}${s.venue ? ` (${esc(s.venue)})` : ""}</li>`).join("")}</ul>` : "",
  ].join("");
  const hasEqual = [...(pubs.international || []), ...(pubs.domestic || [])].some((p) => (p.equal || []).length);

  const labName = okUrl(P.lab.url) ? `<a href="${esc(P.lab.url)}">${esc(P.lab.name)}</a>` : esc(P.lab.name);

  const content = [
    page === "cv" ? "" : (P.bio ? `<div class="intro"><p>${txt(P.bio)}</p></div>` : ""),
    section("interests", "Research Interests", bullets(P.interests, txt)),
    section("news", "News", P.news?.length ? `<ul class="news">${P.news.map((n) => `<li><span class="date">${esc(n.date)}</span>${esc(n.text)}</li>`).join("")}</ul>` : ""),
    section("education", "Education", entries(P.education, (e) => ({ title: esc(e.degree), date: esc(e.period),
      sub: esc(e.school) + (e.note ? `<br>${esc(e.note)}` : "") }))),
    section("experience", "Experience", entries(P.experience, (e) => ({ title: esc(e.title), date: esc(e.period),
      sub: esc(e.org) + (e.note ? `<br>${esc(e.note)}` : "") }))),
    section("publications", "Publications", pubBody + (hasEqual ? `<p class="muted small">* Equal contribution</p>` : "")),
    section("patents", "Patents", entries(P.patents, (p) => ({ title: esc(p.title), date: esc(p.date),
      sub: esc((p.inventors || []).join(", ")) + (p.number ? ` · ${esc(p.number)}` : "") + (p.status ? ` <span class="badge">${esc(p.status)}</span>` : "") }))),
    section("projects", "Research Projects", entries(P.projects, (p) => ({ title: esc(p.title), date: esc(p.period),
      sub: [p.funder, p.role].filter(Boolean).map(esc).join(" · ") }))),
    section("awards", "Honors & Awards", entries(P.awards, (a) => ({ title: esc(a.title), date: esc(a.date), sub: a.org ? esc(a.org) : "" }))),
    section("service", "Service", P.reviewer?.length ? `<h3>Reviewer</h3>${bullets(P.reviewer, (r) => `${esc(r.venue)} ${esc(r.year)}${r.role ? ` <span class="muted">(${esc(r.role)})</span>` : ""}`)}` : ""),
    section("skills", "Skills", entries(P.skills, (s) => ({ title: esc(s.category), sub: esc(s.items.join(", ")) }))),
    page === "cv" ? "" : section("contact", "Contact", bullets(
      [`<a href="mailto:${esc(P.email)}">${esc(P.email)}</a>`, ...P.links.filter((l) => okUrl(l.url) && l.label !== "CV").map((l) => `<a href="${esc(l.url)}">${esc(l.label)}</a>`)], (x) => x)),
  ].join("");

  const masthead = `
    <header class="masthead"><div class="masthead-inner">
      <a class="site-title" href="index.html">${esc(P.name)}</a>
      <nav>${page === "cv" ? `<a href="index.html">About</a><button class="print-btn" onclick="window.print()">Download PDF</button>`
        : `<a href="#publications">Publications</a><a href="cv.html">CV</a>`}</nav>
    </div></header>`;

  const sidebar = `
    <aside class="sidebar">
      ${P.photo ? `<img class="avatar" src="${esc(P.photo)}" alt="${esc(P.name)}">` : ""}
      <h1 class="name">${esc(P.name)}${P.nameKo ? `<span class="ko">(${esc(P.nameKo)})</span>` : ""}</h1>
      <p class="role">${txt(P.position)}</p>
      <ul class="meta">
        ${P.location ? `<li>${icon("pin")}${esc(P.location)}</li>` : ""}
        <li>${icon("org")}<span>${labName}<br><span class="muted">${esc(P.university.split(",")[0])}</span></span></li>
        <li>${icon("mail")}<a href="mailto:${esc(P.email)}">${esc(P.email)}</a></li>
        ${P.links.filter((l) => okUrl(l.url)).map((l) => `<li>${icon(iconFor(l.label))}<a href="${esc(l.url)}">${esc(l.label)}</a></li>`).join("")}
      </ul>
    </aside>`;

  // CV 상단: 사이드바 대신 한 줄 헤더
  const cvHeader = `
    <div class="cv-head">
      <div><h1 class="name">${esc(P.name)}${P.nameKo ? `<span class="ko">(${esc(P.nameKo)})</span>` : ""}</h1>
        <p class="role">${txt(P.position)} · ${esc(P.lab.name)}, ${esc(P.university)}</p>
        <p class="muted">${esc(P.email)}${P.links.filter((l) => okUrl(l.url) && l.label !== "CV").map((l) => ` · ${esc(l.url.replace(/^https?:\/\//, ""))}`).join("")}</p></div>
      ${P.photo ? `<img class="avatar small" src="${esc(P.photo)}" alt="">` : ""}
    </div>`;

  const footer = `<footer class="footer">© ${new Date().getFullYear()} ${esc(P.name)} · Last updated ${esc(document.lastModified.split(" ")[0])}</footer>`;

  document.getElementById("app").innerHTML = page === "cv"
    ? `${masthead}<main class="cv">${cvHeader}${content}</main>`
    : `${masthead}<div class="layout">${sidebar}<main class="content">${content}</main></div>${footer}`;
  document.title = page === "cv" ? `CV — ${P.name}` : P.name;
})();
