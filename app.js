(() => {
  "use strict";
  const strings = {
    zh: {
      navHome: "首页", navSites: "子站导航", navAbout: "关于品牌", heroTitle: "创造有迹，<br>连接无限。",
      heroDesc: "Ginon 的个人数字空间，汇集思考、实验与工具。<br class=\"desktop-break\">从这里，探索持续生长的创作版图。",
      explore: "探索子站", learn: "了解 Ginon", sitesTitle: "探索子站", sitesDesc: "不同方向，同一个 Ginon。",
      aboutTitle: "关于 Ginon", aboutDesc: "Ginon 是一个围绕创作、技术与探索建立的个人数字品牌。这里连接各个独立子站，让内容、实验和实用工具各自生长，也彼此关联。",
      footer: "个人数字品牌 · 持续创造中", backTop: "返回顶部 ↑", profile: "子站介绍", pending: "站点地址待配置", visit: "访问子站"
    },
    en: {
      navHome: "Home", navSites: "Sites", navAbout: "About", heroTitle: "Create with intent.<br>Connect without limits.",
      heroDesc: "Ginon is a personal digital space for ideas, experiments and tools.<br class=\"desktop-break\">Explore a growing collection of creative work.",
      explore: "Explore sites", learn: "About Ginon", sitesTitle: "Explore the sites", sitesDesc: "Different directions, one Ginon.",
      aboutTitle: "About Ginon", aboutDesc: "Ginon is a personal digital brand built around creativity, technology and exploration. Its independent sites bring together writing, experiments and useful tools.",
      footer: "Personal digital brand · Always creating", backTop: "Back to top ↑", profile: "Site profile", pending: "Site URL has not been configured", visit: "Visit site"
    }
  };
  const arrow = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  const artworks = {
    blog: `<svg viewBox="0 0 420 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="blog-bg" x2="1" y2="1"><stop stop-color="#c9b7ec"/><stop offset="1" stop-color="#9c88d5"/></linearGradient>
        <linearGradient id="paper" x2=".8" y2="1"><stop stop-color="#fbf2ff"/><stop offset="1" stop-color="#c4a7ed"/></linearGradient>
        <pattern id="blog-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#ffffff" stroke-opacity=".12"/></pattern>
        <filter id="paper-shadow"><feGaussianBlur stdDeviation="6"/></filter>
      </defs>
      <path fill="url(#blog-bg)" d="M0 0h420v160H0z"/><path fill="url(#blog-grid)" d="M0 0h420v160H0z"/>
      <ellipse cx="230" cy="139" rx="92" ry="10" fill="#160e24" opacity=".6" filter="url(#paper-shadow)"/>
      <g stroke="#e1c7ff" stroke-width="1.2" stroke-linejoin="round">
        <path d="m139 94 86 42 71-40-87-39z" fill="#a28bcf"/>
        <path d="m139 84 86 42 71-40-87-39z" fill="#b49bdf"/>
        <path d="m139 74 86 42 71-40-87-39z" fill="url(#paper)"/>
      </g>
      <g transform="matrix(1 .48 1 -.56 155 73)" fill="none" stroke="#7657a6" stroke-width="1.5">
        <path d="M9 11h38M9 19h53M9 26h53M9 33h39"/>
      </g>
      <path d="m209 45 15 7-10 6-15-7z" fill="#ffffff"/>
    </svg>`,
    lab: `<svg viewBox="0 0 420 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="lab-bg"><stop stop-color="#bce8f1"/><stop offset="1" stop-color="#79addc"/></radialGradient>
        <linearGradient id="lab-line" x2="1" y2="1"><stop stop-color="#ffffff"/><stop offset=".48" stop-color="#f5ffff"/><stop offset="1" stop-color="#947ada"/></linearGradient>
        <pattern id="lab-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#ffffff" stroke-opacity=".14"/></pattern>
      </defs>
      <path fill="url(#lab-bg)" d="M0 0h420v160H0z"/><path fill="url(#lab-grid)" d="M0 0h420v160H0z"/>
      <g fill="none" stroke="url(#lab-line)" stroke-width="1.1">
        <circle cx="210" cy="79" r="62"/>
        ${[.22,.44,.65,.82].map(v=>`<ellipse cx="210" cy="79" rx="${62*v}" ry="62"/>`).join("")}
        ${[-.78,-.55,-.3,0,.3,.55,.78].map(v=>`<ellipse cx="210" cy="${79+62*v}" rx="${62*Math.sqrt(1-v*v)}" ry="${12*(1-v*v)}"/>`).join("")}
        <ellipse cx="210" cy="79" rx="88" ry="24" transform="rotate(-20 210 79)" stroke-width="1.6"/>
      </g><circle cx="286" cy="50" r="3.5" fill="#ffffff"/>
    </svg>`,
    tools: `<svg viewBox="0 0 420 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="tools-bg" x2="1" y2="1"><stop stop-color="#f6d3b5"/><stop offset="1" stop-color="#eaa58b"/></linearGradient>
        <linearGradient id="cube-top" x2="1" y2="1"><stop stop-color="#fff5de"/><stop offset="1" stop-color="#ffbe93"/></linearGradient>
        <pattern id="tools-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#ffffff" stroke-opacity=".15"/></pattern>
        <g id="cube">
          <path d="m0 16 29-16 29 16-29 17z" fill="url(#cube-top)"/>
          <path d="m0 16 29 17v33L0 49z" fill="#ed9f79"/>
          <path d="m29 33 29-17v33L29 66z" fill="#c9795d"/>
          <path d="m0 16 29 17 29-17M29 33v33" fill="none" stroke="#ffdab0" stroke-opacity=".65"/>
        </g>
      </defs>
      <path fill="url(#tools-bg)" d="M0 0h420v160H0z"/><path fill="url(#tools-grid)" d="M0 0h420v160H0z"/>
      <g transform="translate(148 62)"><use href="#cube"/><use href="#cube" x="58"/><use href="#cube" x="29" y="-32"/></g>
      <path d="m131 96 15-8m-8 14 15-8" stroke="#ffffff" stroke-width="2"/>
    </svg>`
  };
  let locale = "zh";
  try { if (localStorage.getItem("ginon-language") === "en") locale = "en"; } catch (_) {}
  const grid = document.getElementById("site-grid");
  const dialog = document.getElementById("site-dialog");
  const index = () => locale === "zh" ? 0 : 1;
  function openSite(site) {
    document.getElementById("dialog-title").textContent = site.name;
    document.getElementById("dialog-desc").textContent = site.detail[index()];
    const action = document.getElementById("dialog-action");
    action.replaceChildren();
    if (site.url && /^https?:\/\//i.test(site.url)) {
      const link = document.createElement("a");
      link.className = "primary-button";
      link.href = site.url;
      link.textContent = strings[locale].visit;
      action.append(link);
    } else {
      action.textContent = strings[locale].pending;
    }
    dialog.showModal();
  }
  function renderCards() {
    if (window.GinonGlass) window.GinonGlass.clearCards();
    grid.replaceChildren();
    window.GINON_SITES.forEach((site, n) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "site-card";
      const art = document.createElement("span");
      art.className = "card-art";
      art.innerHTML = (artworks[site.id] || artworks.tools) + `<span class="art-number">0${n+1} / GINON</span>`;
      const body = document.createElement("span");
      body.className = "card-body";
      const category = document.createElement("span");
      category.className = "card-category";
      category.textContent = site.category[index()];
      const title = document.createElement("span");
      title.className = "card-title";
      const name = document.createElement("span");
      name.textContent = site.name;
      const arrowWrap = document.createElement("span");
      arrowWrap.className = "card-arrow";
      arrowWrap.innerHTML = arrow;
      title.append(name, arrowWrap);
      const desc = document.createElement("span");
      desc.className = "card-desc";
      desc.textContent = site.description[index()];
      body.append(category, title, desc);
      card.append(art, body);
      card.addEventListener("click", () => {
        if (site.url && /^https?:\/\//i.test(site.url)) location.href = site.url;
        else openSite(site);
      });
      grid.append(card);
    });
    if (window.GinonGlass) window.GinonGlass.applyCards(grid);
  }
  function renderLanguage() {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    document.title = locale === "zh" ? "Ginon — 个人数字品牌" : "Ginon — Personal Digital Brand";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const value = strings[locale][el.dataset.i18n];
      if (value) el.innerHTML = value;
    });
    document.getElementById("language-label").textContent = locale === "zh" ? "EN" : "中文";
    renderCards();
  }
  document.getElementById("language").addEventListener("click", () => {
    locale = locale === "zh" ? "en" : "zh";
    try { localStorage.setItem("ginon-language", locale); } catch (_) {}
    renderLanguage();
  });
  document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  renderLanguage();
})();

