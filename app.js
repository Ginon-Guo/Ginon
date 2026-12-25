(() => {
  "use strict";
  const strings = {
    zh: {
      navHome: "首页", navSites: "站点导航", navAbout: "About Me", heroTitle: "在 AI 与市场之间，<br>把想法做成产品。",
      heroDesc: "Ginon 的个人门户：写 AI 与金融，做财经工具，复盘 A 股龙头，<br class=\"desktop-break\">也记录旅行与日常摄影。五个子站，一个入口。",
      explore: "探索更多", learn: "了解 Ginon", sitesTitle: "探索站点", sitesDesc: "不同方向，同一个 Ginon。",
      aboutTitle: "关于 Ginon", aboutDesc: "Ginon 关注 AI、金融与 FDE，将 Agent 应用到真实业务。通过 Blog 分享思考，Finance 与 Trading 沉淀工具和复盘，Travel 与 Gallery 记录生活。",
      footer: "个人门户 · ginonhub.com", backTop: "返回顶部 ↑", profile: "子站介绍", pending: "筹备中，敬请期待", live: "已上线", soon: "筹备中", statSites: "所有站点", statLive: "已上线", statSoon: "筹备中", ipTag: "IP 形象 · 本人出镜", follow: "在这些地方找到我", douyin: "抖音", xiaohongshu: "小红书", wechat: "微信公众号", socialPending: "账号链接待配置", visit: "访问子站"
    },
    en: {
      navHome: "Home", navSites: "Sites", navAbout: "About", heroTitle: "Between AI and markets,<br>ideas become products.",
      heroDesc: "The Ginon portal: writing on AI and finance, finance tools, A-share reviews,<br class=\"desktop-break\">plus travel notes and everyday photography. Five sites, one entrance.",
      explore: "Explore more", learn: "About Ginon", sitesTitle: "Explore sites", sitesDesc: "Different directions, one Ginon.",
      aboutTitle: "About Ginon", aboutDesc: "Ginon explores AI, finance and FDE, bringing agents into real business settings. Blog shares ideas, Finance and Trading provide tools and reviews, and Travel and Gallery document daily life.",
      footer: "Personal portal · ginonhub.com", backTop: "Back to top ↑", profile: "Site profile", pending: "In preparation — coming soon", live: "Live", soon: "Coming soon", statSites: "All sites", statLive: "Live", statSoon: "In preparation", ipTag: "IP character · In person", follow: "Find me here", douyin: "Douyin", xiaohongshu: "Xiaohongshu", wechat: "WeChat Official", socialPending: "Account link coming soon", visit: "Visit site"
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
    trading: `<svg viewBox="0 0 420 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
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
    finance: `<svg viewBox="0 0 420 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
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
    </svg>`,
    travel: `<svg viewBox="0 0 420 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="travel-bg" x2="1" y2="1"><stop stop-color="#a8d8c8"/><stop offset="1" stop-color="#5fa8a0"/></linearGradient>
      <pattern id="travel-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#ffffff" stroke-opacity=".13"/></pattern></defs>
      <path fill="url(#travel-bg)" d="M0 0h420v160H0z"/><path fill="url(#travel-grid)" d="M0 0h420v160H0z"/>
      <circle cx="322" cy="42" r="17" fill="#fff3d6"/>
      <path d="M0 160 120 66l62 52 58-66 96 74 84-48v82z" fill="#2e6f6a" opacity=".85"/>
      <path d="M0 160 96 92l70 46 64-58 110 80z" fill="#1f4f4c"/>
      <path d="M52 138c60-34 118-8 176-30s104-44 140-40" fill="none" stroke="#ffe9b8" stroke-width="2.4" stroke-dasharray="7 7" stroke-linecap="round"/>
    </svg>`,
    gallery: `<svg viewBox="0 0 420 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="gallery-bg" x2="1" y2="1"><stop stop-color="#e8c9d8"/><stop offset="1" stop-color="#b07ba6"/></linearGradient>
      <pattern id="gallery-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#ffffff" stroke-opacity=".13"/></pattern></defs>
      <path fill="url(#gallery-bg)" d="M0 0h420v160H0z"/><path fill="url(#gallery-grid)" d="M0 0h420v160H0z"/>
      <g transform="rotate(-6 170 80)"><rect x="108" y="34" width="124" height="96" rx="6" fill="#fdf8f4"/><rect x="118" y="44" width="104" height="62" fill="#8fb8c9"/><circle cx="196" cy="62" r="10" fill="#ffe9b8"/><path d="M118 106l34-30 26 20 20-14 24 24z" fill="#4a7a8c"/></g>
      <g transform="rotate(7 292 84)"><rect x="238" y="40" width="108" height="88" rx="6" fill="#fdf8f4"/><rect x="247" y="49" width="90" height="54" fill="#d9a7bd"/><circle cx="316" cy="64" r="8" fill="#fff3d6"/><path d="M247 103l28-24 22 16 16-12 24 20z" fill="#8c5a78"/></g>
    </svg>`
  };
  let locale = "zh";
  try { if (localStorage.getItem("ginon-language") === "en") locale = "en"; } catch (_) {}
  const grid = document.getElementById("site-grid");
  const dialog = document.getElementById("site-dialog");
  const index = () => locale === "zh" ? 0 : 1;
  const isLiveSite = site => !!(site.url && /^https?:\/\//i.test(site.url));
  function renderStats() {
    const sites = window.GINON_SITES || [];
    const live = sites.filter(s => isLiveSite(s) || s.statusLabel).length;
    document.getElementById("stat-sites").textContent = sites.length;
    document.getElementById("stat-live").textContent = live;
    document.getElementById("stat-soon").textContent = sites.length - live;
  }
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
      action.textContent = site.pendingLabel ? site.pendingLabel[index()] : strings[locale].pending;
    }
    dialog.showModal();
  }
  function renderCards() {
    if (window.GinonGlass) window.GinonGlass.clearCards();
    grid.replaceChildren();
    renderStats();
    window.GINON_SITES.forEach((site, n) => {
      const card = document.createElement("article");
      card.className = "site-card";
      const isLive = isLiveSite(site);
      const main = document.createElement(isLive ? "a" : "button");
      if (isLive) {
        main.href = site.url;
        main.target = "_blank";
        main.rel = "noopener noreferrer";
        main.setAttribute("aria-label", site.name + (locale === "zh" ? "（在新标签页打开）" : " (opens in a new tab)"));
      } else {
        main.type = "button";
        main.addEventListener("click", () => openSite(site));
      }
      main.className = "card-main";
      const art = document.createElement("span");
      art.className = "card-art";
      art.innerHTML = (artworks[site.id] || artworks.finance) + `<span class="art-number">0${n+1} / GINON</span>`;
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
      const meta = document.createElement("span");
      meta.className = "card-meta";
      const status = document.createElement("span");
      status.className = "card-status" + (isLive ? " is-live" : " is-soon");
      status.textContent = site.statusLabel ? site.statusLabel[index()] : (isLive ? strings[locale].live : strings[locale].soon);
      const domain = document.createElement("span");
      domain.className = "card-domain";
      domain.textContent = site.domainLabel ? site.domainLabel[index()] : (isLive ? site.url.replace(/^https?:\/\//, "") : site.id + ".ginonhub.com");
      meta.append(status, domain);
      if (!isLive) card.classList.add("is-soon-card");
      body.append(category, title, desc, meta);
      main.append(art, body);
      card.append(main);
      grid.append(card);
    });
    if (window.GinonGlass) window.GinonGlass.applyCards(grid);
  }
  function renderLanguage() {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    document.title = locale === "zh" ? "Ginon — 个人门户" : "Ginon — Personal Portal";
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
  document.querySelectorAll(".social-link").forEach(link => {
    link.addEventListener("click", event => {
      const href = link.getAttribute("href");
      if (!href || href === "#") {
        event.preventDefault();
        document.getElementById("dialog-title").textContent = link.getAttribute("aria-label") || link.textContent.trim();
        document.getElementById("dialog-desc").textContent = strings[locale].socialPending;
        document.getElementById("dialog-action").replaceChildren();
        dialog.showModal();
      }
    });
  });
  document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  renderLanguage();
})();



// 顶部优惠轮播
(function(){
  const track=document.getElementById("promo-track"), dots=document.getElementById("promo-dots");
  if(!track||!dots) return;
  const n=track.children.length; let i=0, timer;
  for(let k=0;k<n;k++){const b=document.createElement("button");b.setAttribute("aria-label","第"+(k+1)+"张");b.onclick=()=>{go(k);restart()};dots.append(b)}
  function go(k){i=(k+n)%n;track.style.transform="translateX(-"+i*100+"%)";[...dots.children].forEach((d,j)=>d.classList.toggle("active",j===i))}
  function restart(){clearInterval(timer);timer=setInterval(()=>go(i+1),4500)}
  track.addEventListener("mouseenter",()=>clearInterval(timer));
  track.addEventListener("mouseleave",restart);
  let sx=null; track.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});
  track.addEventListener("touchend",e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(i+(dx<0?1:-1));sx=null;restart()},{passive:true});
  go(0); restart();
})();
