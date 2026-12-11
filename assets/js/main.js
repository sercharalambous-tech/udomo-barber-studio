/* ============================================================
   UDOMO — site engine (v3)
   i18n · Fresha hand-off · content rendering · light motion
   No dependencies. Works from a sub-folder and from file://.
   ============================================================ */
(function () {
  "use strict";

  var D = window.UDOMO;
  var DICT = window.UDOMO_I18N || {};
  var LS = "udomo.lang";
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = D.defaultLang;

  /* =========================================================
     1. i18n
     ========================================================= */
  function detect() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && DICT[q]) return q;
    try { var s = localStorage.getItem(LS); if (s && DICT[s]) return s; } catch (e) {}
    var navs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < navs.length; i++) {
      var c = String(navs[i]).slice(0, 2).toLowerCase();
      if (DICT[c]) return c;
    }
    return D.defaultLang;
  }

  function t(key, vars) {
    var pack = DICT[lang] || {};
    var s = pack[key];
    if (s === undefined) s = (DICT[D.defaultLang] || {})[key];
    if (s === undefined) return key;
    if (vars) for (var k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  }
  window.udomoT = t;
  window.udomoLang = function () { return lang; };

  function gv() {
    return { p: D.biz.phoneDisplay, y: new Date().getFullYear(), n: D.biz.reviewCount };
  }

  function applyI18n() {
    var v = gv();
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n"), v); });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html"), v); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"), v)); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"), v)); });

    var page = document.body.getAttribute("data-page") || "home";
    var mt = "m." + page + ".t", md = "m." + page + ".d";
    if (t(mt) !== mt) {
      document.title = t(mt, v);
      var ogt = document.querySelector('meta[property="og:title"]');
      if (ogt) ogt.setAttribute("content", t(mt, v));
    }
    if (t(md) !== md) {
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", t(md, v));
      var ogd = document.querySelector('meta[property="og:description"]');
      if (ogd) ogd.setAttribute("content", t(md, v));
    }
    document.dispatchEvent(new CustomEvent("udomo:lang"));
  }

  function setLang(code) {
    if (!DICT[code]) return;
    lang = code;
    try { localStorage.setItem(LS, code); } catch (e) {}
    applyI18n(); renderAll(); buildLangUI();
    var u = new URL(location.href); u.searchParams.set("lang", code);
    history.replaceState(null, "", u.toString());
  }
  window.udomoSetLang = setLang;

  function buildLangUI() {
    document.querySelectorAll("[data-lang-root]").forEach(function (root) {
      var cur = D.langs.filter(function (l) { return l.code === lang; })[0] || D.langs[0];
      var b = root.querySelector(".lang__b"), m = root.querySelector(".lang__m");
      if (!b || !m) return;
      b.innerHTML = '<span>' + cur.flag + "</span><span>" + cur.code.toUpperCase() + "</span>" +
        '<svg width="9" height="6" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1 1l5 5 5-5"/></svg>';
      m.innerHTML = D.langs.map(function (l) {
        return '<button class="lang__o" role="option" data-c="' + l.code + '" aria-selected="' + (l.code === lang) +
          '"><span>' + l.flag + "</span><span>" + l.label + '</span><span class="lang__nat">' + l.native + "</span></button>";
      }).join("");
      m.querySelectorAll(".lang__o").forEach(function (o) {
        o.addEventListener("click", function () { setLang(o.getAttribute("data-c")); root.classList.remove("open"); });
      });
    });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".lang__b") : null;
    document.querySelectorAll("[data-lang-root]").forEach(function (r) {
      if (b && r.contains(b)) r.classList.toggle("open"); else r.classList.remove("open");
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") document.querySelectorAll("[data-lang-root]").forEach(function (r) { r.classList.remove("open"); });
  });

  /* =========================================================
     2. Hours / open status (Cyprus time)
     ========================================================= */
  function cyNow() {
    try { return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Nicosia" })); }
    catch (e) { return new Date(); }
  }
  function hm(s) { var p = s.split(":"); return (+p[0]) * 60 + (+p[1]); }

  function status() {
    var n = cyNow(), day = n.getDay(), mins = n.getHours() * 60 + n.getMinutes();
    var today = D.hours[day];
    if (today && mins >= hm(today[0]) && mins < hm(today[1])) return { open: true, until: today[1] };
    for (var i = 0; i < 8; i++) {
      var d = (day + i) % 7, h = D.hours[d];
      if (!h) continue;
      if (i === 0 && mins >= hm(h[0])) continue;
      return { open: false, day: d, at: h[0] };
    }
    return { open: false };
  }

  function renderStatus() {
    var st = status();
    document.querySelectorAll("[data-status]").forEach(function (el) {
      var dot = el.querySelector("i"), txt = el.querySelector("[data-status-text]");
      if (dot) dot.classList.toggle("shut", !st.open);
      if (txt) txt.textContent = st.open ? t("c.openUntil", { t: st.until })
        : (st.day !== undefined ? t("c.opensAt", { d: t("day." + st.day), t: st.at }) : t("c.closed"));
    });
  }

  function renderHours() {
    var today = cyNow().getDay();
    document.querySelectorAll("[data-hours]").forEach(function (el) {
      el.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (d) {
        var h = D.hours[d];
        return '<div class="hrow' + (d === today ? " today" : "") + '">' +
          '<span class="hrow__d">' + t("day." + d) + "</span>" +
          '<span class="hrow__t' + (h ? "" : " shut") + '">' +
          (h ? h[0] + " – " + h[1] : t("visit.closedLabel")) + "</span></div>";
      }).join("");
    });
  }

  /* =========================================================
     3. Fresha hand-off
     ========================================================= */
  function fresha(step) {
    var f = D.fresha;
    var loc = f.locales[lang] || f.locales[D.defaultLang] || "en-GB";
    var base = f.host + "/" + loc + "/a/" + f.slug;
    if (step === "book") return base + "/booking";
    if (step === "pros") return base + "/booking?employeeId=all";
    if (step === "menu") return base + "/all-offer?venue=true";
    return base;
  }
  window.udomoFresha = fresha;

  function renderLinks() {
    var fmap = { fresha: "venue", book: "book", "book-pro": "pros", "book-menu": "menu" };
    var smap = {
      tel: "tel:" + D.biz.phone, mail: "mailto:" + D.biz.email,
      wa: "https://wa.me/" + D.biz.whatsapp, ig: D.biz.instagram,
      fb: D.biz.facebook, maps: D.biz.maps
    };
    document.querySelectorAll("[data-href]").forEach(function (el) {
      var k = el.getAttribute("data-href");
      if (fmap[k]) {
        el.setAttribute("href", fresha(fmap[k]));
        el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener");
      } else if (smap[k]) el.setAttribute("href", smap[k]);
    });
    document.querySelectorAll("[data-biz]").forEach(function (el) {
      var v = {
        phone: D.biz.phoneDisplay, email: D.biz.email, rating: D.biz.rating.toFixed(1),
        reviews: D.biz.reviewCount, handle: D.biz.instagramHandle, year: new Date().getFullYear()
      }[el.getAttribute("data-biz")];
      if (v !== undefined) el.textContent = v;
    });
  }

  /* =========================================================
     4. Content renderers
     ========================================================= */
  var ICON = {
    hair: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.1 15.9L20 4M15.9 15.9L4 4"/></svg>',
    beard: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5v6a7 7 0 0014 0V5"/><path d="M9 3v3M15 3v3"/></svg>',
    face: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M8.5 14c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8M9 9.5h.01M15 9.5h.01"/></svg>'
  };

  function priceHtml(s) {
    return (s.from ? '<span class="from">' + t("c.from") + "</span>" : "") + D.biz.currencySymbol + s.price;
  }

  /* the bento menu: one amber hero card, one ink card, the rest on paper */
  function renderServices() {
    document.querySelectorAll("[data-services]").forEach(function (root) {
      var only = root.getAttribute("data-services");
      var list = D.services.filter(function (s) { return only !== "popular" || s.popular; });
      root.innerHTML = list.map(function (s, i) {
        var verified = D.verifiedServiceIds.indexOf(s.id) !== -1;
        var fill = s.best ? " card--ochre svc--hero" : (i === 2 ? " card--ink" : "");
        return '<a class="card svc' + fill + '" href="' + fresha("book") + '" target="_blank" rel="noopener">' +
          '<span class="tag num">' + s.dur + " " + t("c.min") + "</span>" +
          (s.best ? '<span class="badge" style="margin-bottom:.9rem;align-self:flex-start">' + t("svcs.popular") + "</span>"
                  : '<span class="chip">' + (ICON[s.cat] || ICON.hair) + "</span>") +
          '<span class="svc__top"><span class="svc__n">' + t("svc." + s.id + ".n") + "</span>" +
          '<span class="svc__p">' + priceHtml(s) + "</span></span>" +
          '<span class="svc__d">' + t("svc." + s.id + ".d") + "</span>" +
          (verified ? '<span class="svc__b">' + t("bk.on.cta") +
              ' <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 4h6v6M20 4L10 14"/></svg></span>'
            : '<span class="svc__note"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/></svg>' +
              t("svcs.inStudio") + "</span>") +
          "</a>";
      }).join("");
      reveal(root);
    });
  }

  function renderTeam() {
    document.querySelectorAll("[data-team]").forEach(function (root) {
      root.innerHTML = D.team.map(function (m) {
        return '<article class="who" data-r>' +
          '<div class="who__ph">' +
          (m.owner ? '<span class="badge who__tag">' + t("team.owner") + "</span>" : "") +
          '<img src="' + m.img + '" alt="' + m.name + " — " + t("role." + m.role) + ', UDOMO Paphos" loading="lazy" width="500" height="500">' +
          "</div><div class=\"who__b\">" +
          '<h3 class="who__n">' + m.name + "</h3>" +
          '<div class="who__r">' + t("role." + m.role) + "</div>" +
          '<p class="who__d">' + t("bio." + m.id) + "</p>" +
          '<div class="who__f"><span class="rev__stars">★★★★★</span>' +
          '<a class="link" href="' + fresha("pros") + '" target="_blank" rel="noopener">' + t("team.bookWith", { n: m.name }) + "</a>" +
          "</div></div></article>";
      }).join("");
      reveal(root);
    });
  }

  function renderReviews() {
    document.querySelectorAll("[data-reviews]").forEach(function (root) {
      var lim = parseInt(root.getAttribute("data-reviews"), 10) || D.reviews.length;
      root.innerHTML = D.reviews.slice(0, lim).map(function (r) {
        return '<article class="rev" data-r>' +
          '<span class="rev__stars">★★★★★</span>' +
          '<p class="rev__t">“' + r.text + '”</p>' +
          '<div class="rev__by"><span class="rev__av">' + r.initials + "</span><div>" +
          '<div class="rev__nm">' + r.name + "</div>" +
          '<div class="rev__mt">' + t("svc." + r.svc + ".n") + " · " + t("rev.with", { n: r["with"] }) + "</div>" +
          "</div></div></article>";
      }).join("");
      reveal(root);
    });
  }

  function renderGallery() {
    document.querySelectorAll("[data-gallery]").forEach(function (root) {
      var lim = parseInt(root.getAttribute("data-gallery"), 10) || D.gallery.length;
      var items = D.gallery.slice(0, lim);
      root.innerHTML = items.map(function (g, i) {
        return '<button data-i="' + i + '" data-tag="' + g.tag + '" type="button">' +
          '<img src="' + g.src + '" alt="' + t("cap." + g.cap) + ' — UDOMO Barber Studio Paphos" loading="lazy"></button>';
      }).join("");
      lightbox(root, items);
    });
    document.querySelectorAll("[data-gal-filters]").forEach(function (bar) {
      bar.innerHTML = D.galleryTags.map(function (g, i) {
        return '<button class="btn btn--sm ' + (i === 0 ? "" : "btn--ghost") + '" data-f="' + g + '">' + t("tag." + g) + "</button>";
      }).join("");
      bar.querySelectorAll("[data-f]").forEach(function (b) {
        b.addEventListener("click", function () {
          bar.querySelectorAll("[data-f]").forEach(function (x) { x.classList.add("btn--ghost"); });
          b.classList.remove("btn--ghost");
          var f = b.getAttribute("data-f");
          document.querySelectorAll("[data-gallery] button").forEach(function (fig) {
            fig.style.display = (f === "all" || fig.getAttribute("data-tag") === f) ? "" : "none";
          });
        });
      });
    });
  }

  function lightbox(root, items) {
    var lb = document.getElementById("lightbox");
    if (!lb) return;
    var img = lb.querySelector("img"), cnt = lb.querySelector(".lb__c"), idx = 0;
    function show(i) {
      idx = (i + items.length) % items.length;
      img.src = items[idx].src; img.alt = t("cap." + items[idx].cap);
      if (cnt) cnt.textContent = (idx + 1) + " / " + items.length;
    }
    root.querySelectorAll("button").forEach(function (f) {
      f.addEventListener("click", function () {
        show(parseInt(f.getAttribute("data-i"), 10));
        lb.classList.add("on"); document.body.style.overflow = "hidden";
      });
    });
    function close() { lb.classList.remove("on"); document.body.style.overflow = ""; }
    lb.querySelector(".lb__x").onclick = close;
    lb.onclick = function (e) { if (e.target === lb) close(); };
    lb.querySelector(".lb__p").onclick = function () { show(idx - 1); };
    lb.querySelector(".lb__n").onclick = function () { show(idx + 1); };
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("on")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  function renderRibbon() {
    document.querySelectorAll("[data-ribbon]").forEach(function (el) {
      var bits = [];
      bits.push("★ " + D.biz.rating.toFixed(1) + " " + t("rev.basis", { n: D.biz.reviewCount }));
      bits.push("<em>“" + D.reviews[0].text + "”</em>");
      for (var i = 1; i <= 4; i++) bits.push(t("mq." + i));
      bits.push("<em>“" + D.reviews[2].text + "”</em>");
      for (var j = 5; j <= 8; j++) bits.push(t("mq." + j));
      var one = bits.map(function (b) {
        return '<span class="ribbon__i">' + b + '<span class="ribbon__s">◆</span></span>';
      }).join("");
      el.innerHTML = '<div class="ribbon__t">' + one + one + "</div>";
    });
  }

  function renderAll() {
    renderServices(); renderTeam(); renderReviews(); renderGallery();
    renderRibbon(); renderHours(); renderStatus(); renderLinks(); schema();
  }

  /* =========================================================
     5. Structured data
     ========================================================= */
  function schema() {
    var old = document.getElementById("udomo-schema");
    if (old) old.remove();
    var b = D.biz;
    var data = {
      "@context": "https://schema.org", "@type": "HairSalon",
      name: "UDOMO Barber Studio & Barber Academy",
      description: t("m.home.d"),
      image: new URL("assets/img/venue/venue-2.jpg", location.href).href,
      logo: new URL("assets/img/logo.svg", location.href).href,
      telephone: b.phone, email: b.email, priceRange: "€€", currenciesAccepted: "EUR",
      paymentAccepted: "Cash, Credit Card",
      address: { "@type": "PostalAddress", streetAddress: b.street, addressLocality: b.city, postalCode: b.postcode, addressCountry: b.countryCode },
      geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng },
      openingHoursSpecification: [1, 2, 3, 4, 5, 6, 0].filter(function (d) { return D.hours[d]; }).map(function (d) {
        return { "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d],
          opens: D.hours[d][0], closes: D.hours[d][1] };
      }),
      aggregateRating: { "@type": "AggregateRating", ratingValue: b.rating, reviewCount: b.reviewCount, bestRating: 5, worstRating: 1 },
      sameAs: [b.instagram, b.facebook, b.fresha],
      founder: { "@type": "Person", name: b.owner }, foundingDate: "2020-06-15",
      hasOfferCatalog: { "@type": "OfferCatalog", name: t("svcs.eyebrow"),
        itemListElement: D.services.map(function (s) {
          return { "@type": "Offer",
            itemOffered: { "@type": "Service", name: t("svc." + s.id + ".n"), description: t("svc." + s.id + ".d") },
            price: s.price, priceCurrency: "EUR" };
        }) }
    };
    var sc = document.createElement("script");
    sc.type = "application/ld+json"; sc.id = "udomo-schema";
    sc.textContent = JSON.stringify(data);
    document.head.appendChild(sc);
  }

  /* =========================================================
     6. Motion — restrained on purpose
     ========================================================= */
  var io = null;
  function initReveal() {
    if (!("IntersectionObserver" in window) || REDUCED) {
      document.querySelectorAll("[data-r],[data-rs]").forEach(function (e) { e.classList.add("in"); });
      return;
    }
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.classList.add("in");
        if (el.hasAttribute("data-rs")) {
          Array.prototype.forEach.call(el.children, function (c, i) {
            c.style.transitionDelay = (i * 0.07) + "s";
          });
        }
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
    reveal(document);
    /* safety net: nothing may stay invisible because a callback was missed */
    setTimeout(function () {
      document.querySelectorAll("[data-r]:not(.in),[data-rs]:not(.in)").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < innerHeight * 0.95 && r.bottom > 0) el.classList.add("in");
      });
    }, 1100);
  }
  function reveal(scope) {
    if (!io) { scope.querySelectorAll("[data-r],[data-rs]").forEach(function (e) { e.classList.add("in"); }); return; }
    scope.querySelectorAll("[data-r]:not(.in),[data-rs]:not(.in)").forEach(function (e) { io.observe(e); });
  }

  /* hero: slow cross-fade between frames */
  function initHero() {
    var media = document.querySelector(".hero__media");
    if (!media) return;
    var imgs = [].slice.call(media.querySelectorAll("img"));
    if (!imgs.length) return;
    imgs[0].classList.add("on");
    var dots = document.querySelector(".hero__dots");
    if (dots && imgs.length > 1) {
      dots.innerHTML = imgs.map(function (_, i) {
        return '<span class="hero__dot' + (i ? "" : " on") + '"></span>';
      }).join("");
    }
    if (imgs.length < 2 || REDUCED) return;
    var i = 0;
    setInterval(function () {
      imgs[i].classList.remove("on");
      i = (i + 1) % imgs.length;
      imgs[i].classList.add("on");
      if (dots) dots.querySelectorAll(".hero__dot").forEach(function (d, j) { d.classList.toggle("on", j === i); });
    }, 6000);
  }

  /* header: solid once scrolled; transparent over a dark hero */
  function initHeader() {
    var hdr = document.querySelector(".hdr");
    var bar = document.querySelector(".bar");
    if (!hdr) return;
    if (document.querySelector(".hero")) hdr.classList.add("on-dark");
    var tick = false;
    function f() {
      var y = window.pageYOffset;
      hdr.classList.toggle("stuck", y > 24);
      if (bar) bar.classList.toggle("on", y > 460);
      tick = false;
    }
    addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(f); } }, { passive: true });
    f();
  }

  function initDrawer() {
    var b = document.querySelector(".burger"), d = document.querySelector(".drawer");
    if (!b || !d) return;
    b.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu");
      b.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    d.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("menu"); document.body.style.overflow = ""; });
    });
  }

  function initFaq() {
    document.querySelectorAll(".faq").forEach(function (f) {
      f.querySelectorAll(".faq__q").forEach(function (q) {
        q.addEventListener("click", function () {
          var item = q.closest(".faq__i"), panel = item.querySelector(".faq__a");
          var open = item.classList.contains("open");
          f.querySelectorAll(".faq__i").forEach(function (x) {
            x.classList.remove("open");
            x.querySelector(".faq__a").style.maxHeight = null;
            x.querySelector(".faq__q").setAttribute("aria-expanded", "false");
          });
          if (!open) {
            item.classList.add("open");
            panel.style.maxHeight = panel.scrollHeight + "px";
            q.setAttribute("aria-expanded", "true");
          }
        });
      });
    });
  }

  function initAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      scrollTo({ top: el.getBoundingClientRect().top + pageYOffset - 80, behavior: REDUCED ? "auto" : "smooth" });
    });
  }

  function markNav() {
    var p = document.body.getAttribute("data-page");
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === p) a.setAttribute("aria-current", "page");
    });
  }

  /* keep the chosen language across internal links */
  function keepLang() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a") : null;
      if (!a) return;
      var h = a.getAttribute("href") || "";
      if (!h || h.charAt(0) === "#" || a.target === "_blank" || /^(mailto:|tel:|https?:)/i.test(h)) return;
      e.preventDefault();
      var u = new URL(h, location.href);
      u.searchParams.set("lang", lang);
      location.href = u.toString();
    });
  }

  /* =========================================================
     7. Boot
     ========================================================= */
  function boot() {
    lang = detect();
    applyI18n(); buildLangUI();
    initReveal();
    renderAll();
    markNav(); initHeader(); initHero(); initDrawer(); initFaq(); initAnchors(); keepLang();
    setInterval(renderStatus, 60000);
    document.addEventListener("udomo:lang", function () { reveal(document); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
