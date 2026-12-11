/* ============================================================
   UDOMO — site engine
   i18n · motion · components
   No dependencies. Works from file:// and from any static host.
   ============================================================ */
(function () {
  "use strict";

  var D = window.UDOMO;
  var DICT = window.UDOMO_I18N || {};
  var LS_LANG = "udomo.lang";
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
     1. i18n
     ========================================================= */
  var lang = D.defaultLang;

  function detectLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && DICT[q]) return q;
    try {
      var s = localStorage.getItem(LS_LANG);
      if (s && DICT[s]) return s;
    } catch (e) {}
    var navs = (navigator.languages || [navigator.language || "en"]);
    for (var i = 0; i < navs.length; i++) {
      var code = String(navs[i]).slice(0, 2).toLowerCase();
      if (DICT[code]) return code;
    }
    return D.defaultLang;
  }

  function t(key, vars) {
    var pack = DICT[lang] || DICT[D.defaultLang] || {};
    var s = pack[key];
    if (s === undefined) s = (DICT[D.defaultLang] || {})[key];
    if (s === undefined) return key;
    if (vars) {
      for (var k in vars) s = s.split("{" + k + "}").join(vars[k]);
    }
    return s;
  }
  window.udomoT = t;

  function globalVars() {
    return {
      p: D.biz.phoneDisplay,
      y: new Date().getFullYear(),
      n: D.biz.reviewCount
    };
  }

  function applyI18n() {
    var gv = globalVars();
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"), gv);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"), gv);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"), gv));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"), gv));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title"), gv));
    });

    // <title> + meta description
    var page = document.body.getAttribute("data-page") || "home";
    var mt = "m." + page + ".t", md = "m." + page + ".d";
    if (t(mt) !== mt) document.title = t(mt, gv);
    var meta = document.querySelector('meta[name="description"]');
    if (meta && t(md) !== md) meta.setAttribute("content", t(md, gv));
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt && t(mt) !== mt) ogt.setAttribute("content", t(mt, gv));
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd && t(md) !== md) ogd.setAttribute("content", t(md, gv));

    document.dispatchEvent(new CustomEvent("udomo:lang", { detail: { lang: lang } }));
  }

  function setLang(code, remember) {
    if (!DICT[code]) return;
    lang = code;
    if (remember !== false) { try { localStorage.setItem(LS_LANG, code); } catch (e) {} }
    applyI18n();
    renderAll();
    buildLangUI();
    // keep ?lang= in the URL so a link can be shared in one language
    var u = new URL(location.href);
    u.searchParams.set("lang", code);
    history.replaceState(null, "", u.toString());
  }
  window.udomoSetLang = setLang;
  window.udomoLang = function () { return lang; };

  function buildLangUI() {
    document.querySelectorAll("[data-lang-root]").forEach(function (root) {
      var cur = D.langs.filter(function (l) { return l.code === lang; })[0] || D.langs[0];
      var btn = root.querySelector(".lang__btn");
      var menu = root.querySelector(".lang__menu");
      if (!btn || !menu) return;

      btn.innerHTML =
        '<span class="lang__flag">' + cur.flag + "</span>" +
        "<span>" + cur.code.toUpperCase() + "</span>" +
        '<svg class="lang__chev" width="10" height="6" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 1l5 5 5-5"/></svg>';

      menu.innerHTML = D.langs.map(function (l) {
        return '<button class="lang__opt" role="option" data-code="' + l.code + '" aria-selected="' +
          (l.code === lang) + '"><span class="lang__flag">' + l.flag + "</span><span>" + l.label +
          '</span><span class="lang__native">' + l.native + "</span></button>";
      }).join("");

      menu.querySelectorAll(".lang__opt").forEach(function (o) {
        o.addEventListener("click", function () {
          setLang(o.getAttribute("data-code"));
          root.classList.remove("is-open");
        });
      });
    });
  }

  function wireLangToggles() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".lang__btn") : null;
      document.querySelectorAll("[data-lang-root]").forEach(function (r) {
        if (btn && r.contains(btn)) r.classList.toggle("is-open");
        else r.classList.remove("is-open");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") document.querySelectorAll("[data-lang-root]").forEach(function (r) { r.classList.remove("is-open"); });
    });
  }

  /* =========================================================
     2. Opening-hours helpers
     ========================================================= */
  function nowInCyprus() {
    // Cyprus = EET/EEST. Use the Intl API so DST is handled for us.
    try {
      var s = new Date().toLocaleString("en-US", { timeZone: "Asia/Nicosia" });
      return new Date(s);
    } catch (e) { return new Date(); }
  }
  function hm(str) { var p = str.split(":"); return (+p[0]) * 60 + (+p[1]); }

  function statusNow() {
    var n = nowInCyprus();
    var day = n.getDay();
    var mins = n.getHours() * 60 + n.getMinutes();
    var today = D.hours[day];
    if (today && mins >= hm(today[0]) && mins < hm(today[1])) {
      return { open: true, until: today[1] };
    }
    // next opening
    for (var i = 0; i < 8; i++) {
      var d = (day + i) % 7;
      var h = D.hours[d];
      if (!h) continue;
      if (i === 0 && mins >= hm(h[0])) continue;
      return { open: false, day: d, at: h[0], isToday: i === 0 };
    }
    return { open: false };
  }

  function renderStatus() {
    var st = statusNow();
    document.querySelectorAll("[data-status]").forEach(function (el) {
      var dot = el.querySelector(".dot");
      var txt = el.querySelector("[data-status-text]");
      if (dot) dot.classList.toggle("is-closed", !st.open);
      if (!txt) return;
      txt.textContent = st.open
        ? t("c.openUntil", { t: st.until })
        : (st.day !== undefined ? t("c.opensAt", { d: t("day." + st.day), t: st.at }) : t("c.closed"));
    });
  }

  function renderHours() {
    var todayIdx = nowInCyprus().getDay();
    document.querySelectorAll("[data-hours]").forEach(function (el) {
      var order = [1, 2, 3, 4, 5, 6, 0];
      el.innerHTML = order.map(function (d) {
        var h = D.hours[d];
        return '<div class="hours__r' + (d === todayIdx ? " is-today" : "") + '">' +
          "<dt>" + t("day." + d) + "</dt>" +
          "<dd>" + (h ? h[0] + " – " + h[1] : '<span class="closed">' + t("visit.closedLabel") + "</span>") + "</dd>" +
          "</div>";
      }).join("");
    });
  }

  /* =========================================================
     3. Renderers (content driven by data.js + dictionaries)
     ========================================================= */
  function money(s) {
    var v = D.biz.currencySymbol + s.price;
    return s.from ? '<span class="from">' + t("c.from") + "</span>" + v : v;
  }

  function renderServices() {
    document.querySelectorAll("[data-services]").forEach(function (root) {
      var only = root.getAttribute("data-services"); // "" = all, or "popular"
      var cats = D.categories;
      var html = "";
      var n = 0;
      cats.forEach(function (cat) {
        var list = D.services.filter(function (s) {
          return s.cat === cat && (only !== "popular" || s.popular);
        });
        if (!list.length) return;
        html += '<div class="cat" data-reveal="up">' +
          '<div class="cat__h"><h3>' + t("cat." + cat) + '</h3><span class="ct num">' +
          String(list.length).padStart(2, "0") + "</span></div>";
        list.forEach(function (s) {
          n++;
          var verified = D.verifiedServiceIds.indexOf(s.id) !== -1;
          html += '<article class="svc">' +
            '<div class="svc__i num">' + String(n).padStart(2, "0") + "</div>" +
            "<div><h4 class=\"svc__name\">" + t("svc." + s.id + ".n") + "</h4>" +
            '<p class="svc__desc">' + t("svc." + s.id + ".d") + "</p>" +
            /* Services the studio offers in person but does not carry on its
               live booking profile. Labelled plainly so nobody expects to
               close one online. */
            (verified ? "" :
              '<span class="svc__tag"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/></svg>' +
              t("svcs.inStudio") + "</span>") + "</div>" +
            '<div class="svc__meta">' +
            '<span class="svc__dur num">' + s.dur + " " + t("c.min") + "</span>" +
            '<span class="svc__price">' + money(s) + "</span>" +
            '<a class="btn btn--sm svc__book" target="_blank" rel="noopener" href="' + freshaUrl("book") + '">' + t("c.book") + "</a>" +
            "</div></article>";
        });
        html += "</div>";
      });
      root.innerHTML = html;
      observeNew(root);
    });
  }

  function stars(n) {
    var out = "";
    for (var i = 0; i < 5; i++) out += (i < Math.round(n) ? "★" : "☆");
    return out;
  }

  function renderTeam() {
    document.querySelectorAll("[data-team]").forEach(function (root) {
      root.innerHTML = D.team.map(function (m) {
        return '<article class="team-card" data-reveal="up">' +
          '<div class="team-card__ph mask-img">' +
          (m.owner ? '<span class="team-card__tag">' + t("team.owner") + "</span>" : "") +
          '<img src="' + m.img + '" alt="' + m.name + ' — ' + t("role." + m.role) + ', UDOMO Paphos" loading="lazy" width="600" height="800">' +
          "</div>" +
          '<div class="team-card__body">' +
          '<h3 class="team-card__name">' + m.name + "</h3>" +
          '<div class="team-card__role">' + t("role." + m.role) + "</div>" +
          '<p class="team-card__bio">' + t("bio." + m.id) + "</p>" +
          '<div class="team-card__foot">' +
          '<span class="stars" aria-label="' + m.rating + '">' + stars(m.rating) + "</span>" +
          /* Fresha has its own "choose a professional" step — drop the
             guest straight on it rather than pretending we can preselect */
          '<a class="tlink" target="_blank" rel="noopener" href="' + freshaUrl("pros") + '">' +
          t("team.bookWith", { n: m.name }) +
          ' <svg width="13" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 6h13M9 1l5 5-5 5"/></svg></a>' +
          "</div></div></article>";
      }).join("");
      observeNew(root);
    });
  }

  function renderReviews() {
    document.querySelectorAll("[data-reviews]").forEach(function (root) {
      var lim = parseInt(root.getAttribute("data-reviews"), 10) || D.reviews.length;
      root.innerHTML = D.reviews.slice(0, lim).map(function (r) {
        return '<article class="rev" data-reveal="up">' +
          '<span class="rev__q" aria-hidden="true">“</span>' +
          '<span class="stars">' + stars(5) + "</span>" +
          '<p class="rev__txt">' + r.text + "</p>" +
          '<div class="rev__by"><span class="rev__av">' + r.initials + "</span>" +
          "<div><div class=\"rev__n\">" + r.name + "</div>" +
          '<div class="rev__m">' + t("svc." + r.svc + ".n") + " · " + t("rev.with", { n: r["with"] }) +
          " · " + t("rev.w." + r.when) + "</div></div></div></article>";
      }).join("");
      observeNew(root);
    });
  }

  function renderGallery() {
    document.querySelectorAll("[data-gallery]").forEach(function (root) {
      var lim = parseInt(root.getAttribute("data-gallery"), 10) || D.gallery.length;
      var items = D.gallery.slice(0, lim);
      root.innerHTML = items.map(function (g, i) {
        return '<button class="gal__fig" data-gal-i="' + i + '" data-tag="' + g.tag + '" type="button">' +
          '<img src="' + g.src + '" alt="' + t("cap." + g.cap) + ' — UDOMO Barber Studio Paphos" loading="lazy">' +
          '<span class="gal__cap"><b>' + t("cap." + g.cap) + "</b><span>" + t("tag." + g.tag) + "</span></span>" +
          "</button>";
      }).join("");
      wireLightbox(root, items);
    });

    // filters
    document.querySelectorAll("[data-gal-filters]").forEach(function (bar) {
      bar.innerHTML = D.galleryTags.map(function (tg, i) {
        return '<button class="tab' + (i === 0 ? " is-on" : "") + '" data-f="' + tg + '">' + t("tag." + tg) + "</button>";
      }).join("");
      bar.querySelectorAll(".tab").forEach(function (b) {
        b.addEventListener("click", function () {
          bar.querySelectorAll(".tab").forEach(function (x) { x.classList.remove("is-on"); });
          b.classList.add("is-on");
          var f = b.getAttribute("data-f");
          document.querySelectorAll(".gal__fig").forEach(function (fig) {
            var show = f === "all" || fig.getAttribute("data-tag") === f;
            fig.style.display = show ? "" : "none";
          });
        });
      });
    });
  }

  function wireLightbox(root, items) {
    var lb = document.getElementById("lightbox");
    if (!lb) return;
    var img = lb.querySelector("img");
    var cnt = lb.querySelector(".lightbox__cnt");
    var idx = 0;

    function show(i) {
      idx = (i + items.length) % items.length;
      img.src = items[idx].src;
      img.alt = t("cap." + items[idx].cap);
      if (cnt) cnt.textContent = (idx + 1) + " / " + items.length;
    }
    root.querySelectorAll(".gal__fig").forEach(function (f) {
      f.addEventListener("click", function () {
        show(parseInt(f.getAttribute("data-gal-i"), 10));
        lb.classList.add("is-on");
        document.body.style.overflow = "hidden";
      });
    });
    function close() { lb.classList.remove("is-on"); document.body.style.overflow = ""; }
    lb.querySelector(".lightbox__x").addEventListener("click", close);
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    lb.querySelector(".lightbox__nav--p").addEventListener("click", function () { show(idx - 1); });
    lb.querySelector(".lightbox__nav--n").addEventListener("click", function () { show(idx + 1); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-on")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* horizontal pinned rail — cards come from the same gallery data */
  function renderRail() {
    document.querySelectorAll("[data-rail] .rail__track").forEach(function (track) {
      track.querySelectorAll(".rail__card").forEach(function (c) { c.remove(); });
      /* the rail's slots are tall and narrow — a landscape frame would be
         cropped to a sliver, so those stay in the masonry gallery instead */
      D.gallery.filter(function (g) { return !g.wide; }).forEach(function (g) {
        var f = document.createElement("figure");
        f.className = "rail__card";
        f.innerHTML = '<img src="' + g.src + '" alt="' + t("cap." + g.cap) +
          ' — UDOMO Barber Studio Paphos" loading="lazy">' +
          "<figcaption>" + t("cap." + g.cap) + "</figcaption>";
        track.appendChild(f);
      });
    });
  }

  function renderMarquee() {
    document.querySelectorAll("[data-marquee]").forEach(function (el) {
      var items = [];
      for (var i = 1; i <= 8; i++) items.push(t("mq." + i));
      var one = items.map(function (x) {
        return '<span class="marquee__item">' + x + '<i class="sep"></i></span>';
      }).join("");
      el.innerHTML = '<div class="marquee__track">' + one + one + "</div>";
    });
  }

  /* ---------- Fresha hand-off ----------
     The studio takes its bookings on Fresha. Fresha cannot be framed
     (CSP: frame-ancestors 'self'), so we link out — but we link out
     well: straight into the step the guest asked for, in their own
     language, with the venue already chosen. */
  function freshaUrl(step) {
    var f = D.fresha;
    var loc = f.locales[lang] || f.locales[D.defaultLang] || "en-GB";
    var base = f.host + "/" + loc + "/a/" + f.slug;
    if (step === "book") return base + "/booking";
    if (step === "pros") return base + "/booking?employeeId=all";
    if (step === "menu") return base + "/all-offer?venue=true";
    return base;
  }
  window.udomoFresha = freshaUrl;

  function renderFresha() {
    var map = { fresha: "venue", book: "book", "book-pro": "pros", "book-menu": "menu" };
    document.querySelectorAll("[data-href]").forEach(function (el) {
      var step = map[el.getAttribute("data-href")];
      if (!step) return;
      el.setAttribute("href", freshaUrl(step));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
  }

  function renderBizBits() {
    document.querySelectorAll("[data-biz]").forEach(function (el) {
      var k = el.getAttribute("data-biz");
      var v = {
        phone: D.biz.phoneDisplay, email: D.biz.email,
        rating: D.biz.rating.toFixed(1), reviews: D.biz.reviewCount,
        handle: D.biz.instagramHandle, year: new Date().getFullYear()
      }[k];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll("[data-href]").forEach(function (el) {
      var k = el.getAttribute("data-href");
      var v = {
        tel: "tel:" + D.biz.phone,
        mail: "mailto:" + D.biz.email,
        wa: "https://wa.me/" + D.biz.whatsapp,
        ig: D.biz.instagram, fb: D.biz.facebook,
        maps: D.biz.maps
      }[k];
      if (v) el.setAttribute("href", v);
    });
    renderFresha();
  }

  function renderAll() {
    renderServices(); renderTeam(); renderReviews(); renderGallery(); renderRail();
    renderMarquee(); renderHours(); renderStatus(); renderBizBits();
    injectSchema();
    document.dispatchEvent(new CustomEvent("udomo:render"));
  }

  /* =========================================================
     4. Structured data (localised)
     ========================================================= */
  function injectSchema() {
    var old = document.getElementById("udomo-schema");
    if (old) old.remove();
    var b = D.biz;
    var spec = [1, 2, 3, 4, 5, 6, 0].filter(function (d) { return D.hours[d]; }).map(function (d) {
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d],
        opens: D.hours[d][0], closes: D.hours[d][1]
      };
    });
    var data = {
      "@context": "https://schema.org",
      "@type": "HairSalon",
      name: "UDOMO Barber Studio & Barber Academy",
      description: t("m.home.d"),
      /* resolved against the current page, so the site is still correct
         when it is served from a sub-folder (GitHub Pages, a staging path) */
      image: new URL("assets/img/venue/venue-2.jpg", location.href).href,
      logo: new URL("assets/img/logo.svg", location.href).href,
      telephone: b.phone,
      email: b.email,
      priceRange: "€€",
      currenciesAccepted: "EUR",
      paymentAccepted: "Cash, Credit Card",
      address: {
        "@type": "PostalAddress",
        streetAddress: b.street, addressLocality: b.city,
        postalCode: b.postcode, addressCountry: b.countryCode
      },
      geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng },
      openingHoursSpecification: spec,
      aggregateRating: {
        "@type": "AggregateRating", ratingValue: b.rating,
        reviewCount: b.reviewCount, bestRating: 5, worstRating: 1
      },
      sameAs: [b.instagram, b.facebook, b.fresha],
      founder: { "@type": "Person", name: b.owner },
      foundingDate: "2020-06-15",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: t("svcs.eyebrow"),
        itemListElement: D.services.map(function (s) {
          return {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: t("svc." + s.id + ".n"), description: t("svc." + s.id + ".d") },
            price: s.price, priceCurrency: "EUR"
          };
        })
      }
    };
    var sc = document.createElement("script");
    sc.type = "application/ld+json";
    sc.id = "udomo-schema";
    sc.textContent = JSON.stringify(data);
    document.head.appendChild(sc);
  }

  /* =========================================================
     5. Motion
     ========================================================= */
  var io = null;
  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal],[data-stagger],.lines,.words,.mask-img")
        .forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var d = parseFloat(el.getAttribute("data-delay") || 0);
        if (d) el.style.transitionDelay = d + "s";
        el.classList.add("is-in");
        if (el.hasAttribute("data-stagger")) {
          var step = parseFloat(el.getAttribute("data-stagger")) || 0.08;
          Array.prototype.forEach.call(el.children, function (c, i) {
            c.style.transitionDelay = (i * step) + "s";
          });
        }
        io.unobserve(el);
      });
      /* threshold 0, not 0.08: a mask variant starts clipped to zero area,
         so a ratio-based threshold would never fire for it */
    }, { rootMargin: "0px 0px -11% 0px", threshold: 0 });
    observeNew(document);

    /* safety net — anything sitting in the viewport that the observer
       has not reported shortly after load gets revealed anyway, so a
       missed callback can never leave a hole in the page */
    setTimeout(function sweep() {
      document.querySelectorAll("[data-reveal]:not(.is-in),[data-stagger]:not(.is-in)").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
          el.classList.add("is-in");
          if (io) io.unobserve(el);
        }
      });
    }, 1200);
  }
  function observeNew(scope) {
    if (!io) return;
    scope.querySelectorAll("[data-reveal],[data-stagger],.lines,.words,.mask-img")
      .forEach(function (el) { if (!el.classList.contains("is-in")) io.observe(el); });
  }

  /* split text into words for stagger reveal */
  function splitWords() {
    document.querySelectorAll("[data-split]").forEach(function (el) {
      if (el.dataset.splitDone) return;
      var words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map(function (w, i) {
        return '<span class="w"><i style="transition-delay:' + (i * 0.045).toFixed(3) + 's">' + w + "</i></span>";
      }).join(" ");
      el.classList.add("words");
      el.dataset.splitDone = "1";
    });
  }

  /* parallax + scroll-driven effects */
  function initScrollFX() {
    var items = [].slice.call(document.querySelectorAll("[data-parallax]"));
    var heroImg = document.querySelector(".hero__bg img");
    var bar = document.querySelector(".progress");
    var header = document.querySelector(".header");
    var fab = document.querySelector(".fab");
    var last = 0, ticking = false;

    function frame() {
      var y = window.pageYOffset;
      var vh = window.innerHeight;

      if (bar) {
        var max = document.documentElement.scrollHeight - vh;
        bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
      }
      if (header) {
        header.classList.toggle("is-stuck", y > 40);
        header.classList.toggle("is-hidden", y > 420 && y > last && !document.body.classList.contains("menu-open"));
      }
      if (fab) fab.classList.toggle("is-on", y > 520);

      if (!REDUCED) {
        if (heroImg && y < vh * 1.3) {
          heroImg.style.transform = "scale(" + (1.04 + y / vh * 0.14) + ") translateY(" + y * 0.14 + "px)";
        }
        items.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          var sp = parseFloat(el.getAttribute("data-parallax")) || 0.12;
          var mid = r.top + r.height / 2 - vh / 2;
          el.style.transform = "translate3d(0," + (-mid * sp).toFixed(2) + "px,0)";
        });
      }
      last = y;
      ticking = false;
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    frame();
  }

  /* counters */
  function initCounters() {
    if (!("IntersectionObserver" in window)) return;
    var cio = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var raw = (el.textContent || "").trim();
        var dec = raw.indexOf(".") !== -1 ? 1 : 0;
        var target = parseFloat(raw);
        if (isNaN(target)) { cio.unobserve(el); return; }
        if (REDUCED) { cio.unobserve(el); return; }
        var t0 = null, dur = 1500;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(dec);
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = target.toFixed(dec);
        }
        requestAnimationFrame(step);
        cio.unobserve(el);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll(".count").forEach(function (el) { cio.observe(el); });
  }

  /* custom cursor */
  function initCursor() {
    if (REDUCED || window.matchMedia("(pointer:coarse)").matches) return;
    var dot = document.createElement("div"); dot.className = "cursor";
    var ring = document.createElement("div"); ring.className = "cursor-ring";
    document.body.append(dot, ring);
    var mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate(" + mx + "px," + my + "px) translate(-50%,-50%)";
    });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = "translate(" + rx + "px," + ry + "px) translate(-50%,-50%)";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", function (e) {
      var hot = e.target.closest("a,button,.gal__fig,.opt,.slot,.cal__d,input,textarea,select");
      document.body.classList.toggle("cursor-hot", !!hot);
    });
  }

  /* magnetic buttons */
  function initMagnetic() {
    if (REDUCED || window.matchMedia("(pointer:coarse)").matches) return;
    document.querySelectorAll("[data-magnetic]").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        el.style.transform = "translate(" + x * 0.22 + "px," + y * 0.3 + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* preloader */
  function initPreloader() {
    var pre = document.querySelector(".pre");
    function done() {
      document.body.classList.add("is-loaded");
      if (pre) setTimeout(function () { pre.classList.add("is-gone"); }, 240);
    }
    if (!pre) { requestAnimationFrame(done); return; }
    var fill = pre.querySelector(".pre__bar i");
    var pct = pre.querySelector(".pre__p");
    var p = 0;
    var tick = setInterval(function () {
      p = Math.min(p + Math.random() * 18 + 6, 100);
      if (fill) fill.style.width = p + "%";
      if (pct) pct.textContent = Math.round(p) + "%";
      if (p >= 100) { clearInterval(tick); setTimeout(done, 220); }
    }, 130);
    window.addEventListener("load", function () { p = Math.max(p, 86); });
  }

  /* page transition curtain */
  function initCurtain() {
    if (REDUCED) return;
    var c = document.createElement("div");
    c.className = "curtain";
    c.innerHTML = '<span class="curtain__m">UDOMO</span>';
    document.body.appendChild(c);
    requestAnimationFrame(function () {
      c.classList.add("is-in");
      setTimeout(function () { c.className = "curtain"; }, 700);
    });
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a") : null;
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#" || a.target === "_blank" ||
        /^(mailto:|tel:|https?:|wa\.me)/i.test(href)) return;
      if (a.hasAttribute("download")) return;
      e.preventDefault();
      c.classList.add("is-out");
      var u = new URL(href, location.href);
      u.searchParams.set("lang", lang);
      setTimeout(function () { location.href = u.toString(); }, 560);
    });
  }

  /* mobile drawer */
  function initDrawer() {
    var burger = document.querySelector(".burger");
    var drawer = document.querySelector(".drawer");
    if (!burger || !drawer) return;
    burger.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
      if (open) {
        drawer.querySelectorAll(".drawer__a").forEach(function (a, i) {
          a.style.transitionDelay = (0.22 + i * 0.06) + "s";
        });
      }
    });
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("menu-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* accordion */
  function initAccordion() {
    document.querySelectorAll(".accordion").forEach(function (acc) {
      acc.querySelectorAll(".accordion__b").forEach(function (b) {
        b.addEventListener("click", function () {
          var item = b.closest(".accordion__i");
          var panel = item.querySelector(".accordion__p");
          var open = item.classList.contains("is-on");
          acc.querySelectorAll(".accordion__i").forEach(function (x) {
            x.classList.remove("is-on");
            x.querySelector(".accordion__p").style.maxHeight = null;
            x.querySelector(".accordion__b").setAttribute("aria-expanded", "false");
          });
          if (!open) {
            item.classList.add("is-on");
            panel.style.maxHeight = panel.scrollHeight + "px";
            b.setAttribute("aria-expanded", "true");
          }
        });
      });
    });
  }

  /* anchor smooth scroll with header offset */
  function initAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var tgt = document.querySelector(id);
      if (!tgt) return;
      e.preventDefault();
      var top = tgt.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: top, behavior: REDUCED ? "auto" : "smooth" });
    });
  }

  /* mark current nav item */
  function markNav() {
    var page = document.body.getAttribute("data-page");
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === page) a.setAttribute("aria-current", "page");
    });
  }

  /* =========================================================
     6. Boot
     ========================================================= */
  function boot() {
    lang = detectLang();
    applyI18n();
    buildLangUI();
    wireLangToggles();
    splitWords();
    initReveal();
    renderAll();
    markNav();
    initPreloader();
    initScrollFX();
    initCounters();
    initCursor();
    initMagnetic();
    initDrawer();
    initAccordion();
    initAnchors();
    initCurtain();
    setInterval(renderStatus, 60000);
    document.addEventListener("udomo:lang", function () { splitWords(); observeNew(document); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
