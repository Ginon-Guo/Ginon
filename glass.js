(() => {
  "use strict";
  const api = window.LiquidGlass;
  let cards = [];
  let controls = [];
  let cardObserver = null;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const transparency = matchMedia("(prefers-reduced-transparency: reduce)");
  function attach(elements, options) {
    if (!api || !api.glassify || transparency.matches) return [];
    const result = [];
    for (const element of elements) {
      try {
        result.push(...api.glassify(element, {
          renderer: "dom", keepBackground: true,
          refraction: .55, blurAmount: .12, chromAberration: .035,
          edgeHighlight: .32, specular: .2, saturation: .12,
          shadowOpacity: .06, shadowSpread: 12, shadowOffsetY: 3,
          ...options
        }));
      } catch (_) {
        // The CSS material remains available when the renderer is unsupported.
      }
    }
    return result;
  }
  function clearCards() {
    if (cardObserver) cardObserver.disconnect();
    cardObserver = null;
    cards.forEach(glass => glass.destroy());
    cards = [];
  }
  function applyCards(grid) {
    clearCards();
    const elements = grid.querySelectorAll(".site-card");
    const enhance = element => {
      cards.push(...attach([element], {
        cornerRadius: 24, zRadius: 14, button: !reduced.matches,
        refraction: 0, blurAmount: 0
      }));
    };
    if (matchMedia("(max-width: 650px)").matches && "IntersectionObserver" in window) {
      cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (entry.target.isConnected) enhance(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "180px" });
      elements.forEach(element => cardObserver.observe(element));
    } else {
      elements.forEach(enhance);
    }
  }
  function refreshControls() {
    controls.forEach(glass => glass.destroy());
    controls = attach(document.querySelectorAll(".desktop-nav, .language, .hero-actions .primary-button, .hero-actions .text-button"), {
      cornerRadius: 999, zRadius: 16, button: !reduced.matches
    });
  }
  function refresh() {
    refreshControls();
    const grid = document.getElementById("site-grid");
    if (grid) applyCards(grid);
  }
  window.GinonGlass = { clearCards, applyCards };
  refresh();
  reduced.addEventListener("change", refresh);
  transparency.addEventListener("change", refresh);

  const links = [...document.querySelectorAll(".desktop-nav a")];
  let sitesTop=0, aboutTop=0, pageHeight=0, activeLink="";
  function measureNavigation() {
    const y=window.scrollY;
    sitesTop=document.getElementById("sites").getBoundingClientRect().top+y;
    aboutTop=document.getElementById("about").getBoundingClientRect().top+y;
    pageHeight=document.documentElement.scrollHeight;
    updateNavigation();
  }
  function updateNavigation() {
    const y=window.scrollY;
    const atBottom=y > 0 && y+innerHeight >= pageHeight-2;
    const marker=y+innerHeight*.48;
    const active=atBottom || marker >= aboutTop ? "#about" : marker >= sitesTop ? "#sites" : "#top";
    if (active === activeLink) return;
    activeLink=active;
    links.forEach(link => {
      if (link.getAttribute("href") === active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }
  let pending = false;
  addEventListener("scroll", () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(() => { updateNavigation(); pending = false; });
    }
  }, { passive: true });
  addEventListener("resize", measureNavigation, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(measureNavigation).observe(document.documentElement);
  if (document.fonts) document.fonts.ready.then(measureNavigation);
  requestAnimationFrame(measureNavigation);
})();

