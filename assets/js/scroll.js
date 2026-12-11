/* ============================================================
   UDOMO — cinematic scroll engine
   One rAF loop drives every scrubbed effect on the page:
     · zoom-through stage   (you fly into the photograph)
     · pinned chapters      (sticky image, text scrolls past)
     · horizontal rails     (page scrolls down, gallery moves sideways)
     · cinema parallax
     · word-by-word illumination
   No library. Transforms only. Honours prefers-reduced-motion.
   ============================================================ */
(function () {
  "use strict";

  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var jobs = [];
  var vh = window.innerHeight;
  var vw = window.innerWidth;

  /* ---------- maths ---------- */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  /* map x from [a,b] into 0..1 */
  function range(x, a, b) { return clamp((x - a) / (b - a), 0, 1); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeInCubic(t) { return t * t * t; }
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  /* progress of a tall element as it passes a pinned viewport */
  function pinProgress(el) {
    var r = el.getBoundingClientRect();
    var travel = r.height - vh;
    if (travel <= 0) return r.top <= 0 ? 1 : 0;
    return clamp(-r.top / travel, 0, 1);
  }

  /* ---------- 1. zoom-through stage ---------- */
  function initStage() {
    document.querySelectorAll("[data-stage]").forEach(function (stage) {
      var portal = stage.querySelector(".portal");
      var ring = stage.querySelector(".portal__ring");
      var veil = stage.querySelector(".stage__veil");
      var cap = stage.querySelector(".stage__cap");
      var out = stage.querySelector(".stage__out");
      var pin = stage.querySelector(".stage__pin");
      if (!portal) return;

      if (REDUCED) { if (out) out.style.opacity = 1; return; }

      jobs.push(function () {
        var p = pinProgress(stage);

        /* how much scale makes the frame cover the viewport, plus overshoot
           so the last stretch really feels like passing through it */
        var pw = portal.offsetWidth || 1, ph = portal.offsetHeight || 1;
        var cover = Math.max(vw / pw, vh / ph);
        var scale = lerp(1, cover * 2.6, easeInCubic(p));

        portal.style.transform = "scale(" + scale.toFixed(3) + ")";
        /* the frame's arch flattens out as it becomes the whole screen */
        var rad = lerp(280, 0, range(p, 0, .42));
        portal.style.borderRadius = rad.toFixed(1) + "px " + rad.toFixed(1) + "px 6px 6px";

        if (ring) ring.style.opacity = (1 - range(p, 0, .26)).toFixed(3);
        if (cap) {
          var co = 1 - range(p, 0, .2);
          cap.style.opacity = co.toFixed(3);
          cap.style.transform = "translateX(-50%) translateY(" + (range(p, 0, .2) * 30).toFixed(1) + "px)";
        }
        /* ink floods in as the photograph swallows the screen */
        if (veil) veil.style.opacity = range(p, .55, .9).toFixed(3);
        if (out) {
          var oo = range(p, .72, .96);
          out.style.opacity = oo.toFixed(3);
          out.style.transform = "translateY(" + lerp(34, 0, easeOutCubic(oo)).toFixed(1) + "px)";
        }
        /* once we are through, let the ivory ground go so the next
           section continues the black without a seam */
        if (pin) pin.style.background = p > .9 ? "var(--ink-900)" : "";
      });
    });
  }

  /* ---------- 2. pinned chapters ---------- */
  function initChapters() {
    document.querySelectorAll("[data-chap]").forEach(function (chap) {
      var steps = [].slice.call(chap.querySelectorAll(".chap__step"));
      var imgs = [].slice.call(chap.querySelectorAll(".chap__media img"));
      if (!steps.length || !imgs.length) return;
      if (imgs[0]) imgs[0].classList.add("is-on");
      if (steps[0]) steps[0].classList.add("is-on");
      if (REDUCED) { steps.forEach(function (s) { s.classList.add("is-on"); }); return; }

      var active = -1;
      jobs.push(function () {
        var line = vh * 0.52, best = 0, bestD = Infinity;
        steps.forEach(function (s, i) {
          var r = s.getBoundingClientRect();
          var d = Math.abs(r.top + r.height / 2 - line);
          if (d < bestD) { bestD = d; best = i; }
        });
        if (best === active) return;
        active = best;
        steps.forEach(function (s, i) { s.classList.toggle("is-on", i === best); });
        imgs.forEach(function (im, i) { im.classList.toggle("is-on", i === Math.min(best, imgs.length - 1)); });
      });
    });
  }

  /* ---------- 3. horizontal rail ---------- */
  function initRails() {
    document.querySelectorAll("[data-rail]").forEach(function (rail) {
      var track = rail.querySelector(".rail__track");
      if (!track) return;

      function measure() {
        if (REDUCED) { rail.style.height = ""; return 0; }
        var distance = Math.max(0, track.scrollWidth - vw + 32);
        rail.style.height = (distance + vh) + "px";
        return distance;
      }
      var distance = measure();
      window.addEventListener("resize", function () { distance = measure(); });
      if (REDUCED) return;

      jobs.push(function () {
        var p = pinProgress(rail);
        track.style.transform = "translate3d(" + (-p * distance).toFixed(1) + "px,0,0)";
      });
    });
  }

  /* ---------- 4. cinema parallax ---------- */
  function initCinema() {
    if (REDUCED) return;
    document.querySelectorAll(".cinema > img").forEach(function (img) {
      var host = img.parentElement;
      jobs.push(function () {
        var r = host.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh;   /* -1 … 1 */
        img.style.transform = "translate3d(0," + (-p * 54).toFixed(1) + "px,0) scale(1.02)";
      });
    });
  }

  /* ---------- 5. word-by-word illumination ---------- */
  function initLit() {
    document.querySelectorAll("[data-lit]").forEach(function (el) {
      if (el.dataset.litDone) return;
      var words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");
      el.classList.add("lit");
      el.dataset.litDone = "1";
      if (REDUCED) { el.querySelectorAll(".w").forEach(function (w) { w.classList.add("on"); }); return; }

      var ws = [].slice.call(el.querySelectorAll(".w"));
      jobs.push(function () {
        var r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var line = vh * 0.68;
        ws.forEach(function (w) {
          var wr = w.getBoundingClientRect();
          w.classList.toggle("on", wr.top < line);
        });
      });
    });
  }

  /* ---------- 6. generic scrubbed transforms ----------
     data-scrub="translateY:60,-60"  → from 60px to -60px across view  */
  function initScrub() {
    if (REDUCED) return;
    document.querySelectorAll("[data-scrub]").forEach(function (el) {
      var spec = el.getAttribute("data-scrub").split(":");
      var prop = spec[0];
      var nums = (spec[1] || "0,0").split(",").map(parseFloat);
      jobs.push(function () {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var p = clamp((vh - r.top) / (vh + r.height), 0, 1);
        var v = lerp(nums[0], nums[1], p);
        if (prop === "translateY") el.style.transform = "translate3d(0," + v.toFixed(1) + "px,0)";
        else if (prop === "translateX") el.style.transform = "translate3d(" + v.toFixed(1) + "px,0,0)";
        else if (prop === "scale") el.style.transform = "scale(" + v.toFixed(3) + ")";
        else if (prop === "rotate") el.style.transform = "rotate(" + v.toFixed(2) + "deg)";
      });
    });
  }

  /* ---------- loop ---------- */
  var ticking = false;
  function run() {
    for (var i = 0; i < jobs.length; i++) jobs[i]();
    ticking = false;
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(run); }
  }

  function boot() {
    vh = window.innerHeight; vw = window.innerWidth;
    initStage(); initChapters(); initRails(); initCinema(); initLit(); initScrub();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () {
      vh = window.innerHeight; vw = window.innerWidth; onScroll();
    });
    run();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  /* language switches re-render copy, so re-split any lit headlines */
  document.addEventListener("udomo:lang", function () {
    document.querySelectorAll("[data-lit]").forEach(function (el) { delete el.dataset.litDone; });
    initLit();
    onScroll();
  });
})();
