(function () {
  var DATA = {"/":{"path":"/","hero":{"text":"See Heathrow parking prices","ref":"home","ref2":"hero","dest":"https://www.aph.com/heathrow-airport/parking/"}},"/compare/":{"path":"/compare/","replace":{"text":"Check prices for your dates","ref":"compare","ref2":"section","dest":"https://www.aph.com/heathrow-airport/parking/"}},"/parking-types/":{"path":"/parking-types/","closing":{"text":"Check Heathrow parking prices","ref":"parking-types","sub":"Enter your dates to see live prices.","dest":"https://www.aph.com/heathrow-airport/parking/"}},"/terminals/":{"path":"/terminals/","hero":{"text":"Check terminal parking prices","ref":"terminals","ref2":"hero","dest":"https://www.aph.com/heathrow-airport/parking/"},"closing":{"text":"Check Heathrow parking prices","ref":"terminals","dest":"https://www.aph.com/heathrow-airport/parking/"}},"/terminals/terminal-2/":{"path":"/terminals/terminal-2/","hero":{"text":"Check Terminal 2 parking prices","ref":"t2","ref2":"hero","dest":"https://www.aph.com/heathrow-airport/parking/terminal-2.html"},"closing":{"text":"Check Terminal 2 parking prices","ref":"t2","dest":"https://www.aph.com/heathrow-airport/parking/terminal-2.html","sub":"Enter your dates to see live prices."}},"/terminals/terminal-3/":{"path":"/terminals/terminal-3/","hero":{"text":"Check Terminal 3 parking prices","ref":"t3","ref2":"hero","dest":"https://www.aph.com/heathrow-airport/parking/terminal-3.html"},"closing":{"text":"Check Terminal 3 parking prices","ref":"t3","dest":"https://www.aph.com/heathrow-airport/parking/terminal-3.html","sub":"Enter your dates to see live prices."}},"/terminals/terminal-4/":{"path":"/terminals/terminal-4/","hero":{"text":"Check Terminal 4 parking prices","ref":"t4","ref2":"hero","dest":"https://www.aph.com/heathrow-airport/parking/terminal-4.html"},"closing":{"text":"Check Terminal 4 parking prices","ref":"t4","dest":"https://www.aph.com/heathrow-airport/parking/terminal-4.html","sub":"Enter your dates to see live prices."}},"/terminal-5/":{"path":"/terminal-5/","hero":{"text":"Check Terminal 5 parking prices","ref":"t5","ref2":"hero","dest":"https://www.aph.com/heathrow-airport/parking/terminal-5.html"},"closing":{"text":"Check Terminal 5 parking prices","ref":"t5","dest":"https://www.aph.com/heathrow-airport/parking/terminal-5.html","sub":"Enter your dates to see live prices."}},"/guides/":{"path":"/guides/","closing":{"text":"Check Heathrow parking prices","ref":"guides","dest":"https://www.aph.com/heathrow-airport/parking/"}},"/guides/heathrow-parking-costs/":{"path":"/guides/heathrow-parking-costs/","closing":{"text":"Check today's parking prices","ref":"guide-costs","sub":"Prices change with your dates and how early you book.","dest":"https://www.aph.com/heathrow-airport/parking/"}},"/guides/cheap-heathrow-parking/":{"path":"/guides/cheap-heathrow-parking/","closing":{"text":"Check Heathrow parking prices","ref":"guide-cheap","sub":"Prices change with your dates and how early you book.","dest":"https://www.aph.com/heathrow-airport/parking/"}},"/guides/drop-off-and-pick-up/":{"path":"/guides/drop-off-and-pick-up/","closing":{"text":"See Heathrow parking prices","ref":"guide-dropoff","dest":"https://www.aph.com/heathrow-airport/parking/"}},"/guides/ulez/":{"path":"/guides/ulez/","closing":{"text":"See Heathrow parking prices","ref":"guide-ulez","dest":"https://www.aph.com/heathrow-airport/parking/"}},"/guides/hotels-with-parking/":{"path":"/guides/hotels-with-parking/","closing":{"text":"See Heathrow hotel and parking prices","ref":"guide-hotels","dest":"https://www.aph.com/heathrow-airport/hotels-and-parking/"},"replace":{"text":"See Heathrow hotel and parking prices","ref":"guide-hotels","ref2":"section","dest":"https://www.aph.com/heathrow-airport/hotels-and-parking/"}},"/guides/before-you-book/":{"path":"/guides/before-you-book/","closing":{"text":"Check Heathrow parking prices","ref":"guide-before-booking","sub":"Have your terminal and travel dates ready.","dest":"https://www.aph.com/heathrow-airport/parking/"}},"/faqs/":{"path":"/faqs/","closing":{"text":"Check Heathrow parking prices","ref":"faqs","dest":"https://www.aph.com/heathrow-airport/parking/"}}};
  var DISCLOSURE = "<h2>How we earn money</h2><p>Parking Heathrow Airport is an affiliate site. Some links on this site are affiliate links. If you click one and then book, the provider pays us a commission. That money pays for the site.</p><h2>Who we work with</h2><p>Our affiliate partner today is APH (Airport Parking and Hotels). We work with APH through Awin, an affiliate network. Awin tracks your click so APH knows the booking came from us.</p><h2>What it means for you</h2><p>APH sets the price you pay. We do not add a fee. You book and pay on APH&#x27;s site, not ours. Your booking, payment, changes and refunds are between you and APH.</p><h2>How to spot an affiliate link</h2><p>Our affiliate links are the price buttons on our pages, such as \"Check Terminal 5 parking prices.\" They open the provider&#x27;s site in a new tab. Links to heathrow.com and TfL are sources for facts. We earn nothing from them.</p><h2>What commission does not change</h2><p>Commission does not decide which parking options we list or what we say about them. Our <a href=\"/how-we-compare/\">How we compare</a> page explains how we check facts.</p><h2>Questions</h2><p>Email <a href=\"mailto:partners@parkingheathrowairport.com\">partners@parkingheathrowairport.com</a>.</p><p class=\"source-note\">Last updated: 13 December 2026.</p>";
  var MID = "1478", PUB = "3143697";

  function link(cfg) {
    return "https://www.awin1.com/cread.php?awinmid=" + MID +
      "&awinaffid=" + PUB + "&campaign=APH&clickref=" + encodeURIComponent(cfg.ref) +
      (cfg.ref2 ? "&clickref2=" + encodeURIComponent(cfg.ref2) : "") +
      "&ued=" + encodeURIComponent(cfg.dest);
  }

  var ARROW = '<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>';

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function block(cfg, inline) {
    var d = document.createElement("div");
    d.className = inline ? "aff-cta aff-inline" : "aff-cta";
    d.setAttribute("data-aff", "1");
    var a = document.createElement("a");
    a.className = "cta-link aff-link";
    a.href = link(cfg);
    a.target = "_blank";
    a.rel = "sponsored nofollow";
    a.innerHTML = esc(cfg.text) + ARROW;
    d.appendChild(a);
    if (cfg.sub) {
      var p = document.createElement("p");
      p.className = "aff-sub";
      p.textContent = cfg.sub;
      d.appendChild(p);
    }
    return d;
  }

  function currentPath() {
    var h = location.hash || "";
    var p = h.indexOf("#/") === 0 ? h.slice(1) : location.pathname;
    if (p.indexOf("/") !== 0) p = "/" + p;
    if (p.charAt(p.length - 1) !== "/") p += "/";
    return p;
  }

  var observer = null;
  var scheduled = null;

  function apply() {
    var path = currentPath();

    if (path === "/affiliate-disclosure/" && DISCLOSURE) {
      var prose = document.querySelector(".prose");
      if (prose && prose.getAttribute("data-aff-disclosure") !== "1") {
        prose.innerHTML = DISCLOSURE;
        prose.setAttribute("data-aff-disclosure", "1");
      }
    }

    var page = DATA[path];
    var old = document.querySelectorAll("[data-aff]");
    for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    if (!page) return;

    if (page.hero) {
      var hero = document.querySelector(".t5-hero-copy") || document.querySelector(".hp-hero") || document.querySelector(".page-hero");
      if (hero) hero.appendChild(block(page.hero, false));
    }
    if (page.replace) {
      var sel = page.replace.ref === "guide-hotels" ? ".hotel-callout" : ".preview-note";
      var target = document.querySelector(sel);
      if (target) target.parentNode.replaceChild(block(page.replace, false), target);
    }
    if (page.closing) {
      var t5c = document.querySelector(".t5 .hp-closing-grid > div");
      var closing = document.querySelector(".closing > div");
      if (t5c) t5c.appendChild(block(page.closing, true));
      else if (closing) closing.insertBefore(block(page.closing, true), closing.firstChild);
    }
  }

  function render() {
    scheduled = null;
    if (observer) observer.disconnect();
    try {
      apply();
    } finally {
      var root = document.getElementById("root");
      if (observer && root) observer.observe(root, { childList: true, subtree: true });
    }
  }

  function schedule() {
    if (scheduled) return;
    scheduled = setTimeout(render, 80);
  }

  function boot() {
    var root = document.getElementById("root");
    if (root && window.MutationObserver) {
      observer = new MutationObserver(schedule);
    }
    render();
    window.addEventListener("hashchange", schedule);
    window.addEventListener("popstate", schedule);
  }

  // Wait until React has hydrated the page, so the added buttons
  // do not cause a hydration mismatch. Falls back after 3 seconds.
  var booted = false;
  function start() {
    if (booted) return;
    booted = true;
    boot();
  }
  if (window.__HYDRATED__) {
    start();
  } else {
    window.addEventListener("app:hydrated", start);
    setTimeout(start, 3000);
  }
})();
