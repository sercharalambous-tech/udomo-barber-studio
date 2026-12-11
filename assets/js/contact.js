/* ============================================================
   UDOMO — contact form
   With no server this composes the message and opens the
   studio's own inbox / WhatsApp. Set a real endpoint to post
   it instead:   window.UDOMO_CONTACT_ENDPOINT = "https://…";
   ============================================================ */
(function () {
  "use strict";
  var form = document.getElementById("contact-form");
  if (!form) return;

  var D = window.UDOMO, t = window.udomoT;

  /* ?subject=academy | chair — arrive from the Academy page with
     the subject line already written */
  var presets = {
    academy: "acad.cta",
    chair: "acad.chair.cta",
    booking: "bk.eyebrow"
  };
  function applyPreset() {
    var key = new URLSearchParams(location.search).get("subject");
    var f = document.getElementById("ct-subject");
    if (f && key && presets[key]) f.value = t(presets[key]);
  }
  applyPreset();
  document.addEventListener("udomo:lang", function () {
    var f = document.getElementById("ct-subject");
    if (f && !f.dataset.touched) applyPreset();
  });
  var subj = document.getElementById("ct-subject");
  if (subj) subj.addEventListener("input", function () { subj.dataset.touched = "1"; });

  function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ""; }
  function mark(id, bad) {
    var e = document.getElementById(id);
    if (e) e.closest(".field").classList.toggle("has-err", bad);
    return !bad;
  }
  ["ct-name", "ct-phone", "ct-email", "ct-message"].forEach(function (id) {
    var e = document.getElementById(id);
    if (e) e.addEventListener("input", function () { e.closest(".field").classList.remove("has-err"); });
  });

  function body() {
    return [
      (val("ct-subject") || t("ct.formT")),
      "",
      val("ct-message"),
      "",
      "—",
      val("ct-name"),
      val("ct-phone"),
      val("ct-email"),
      t("bk.f.lang") + ": " + window.udomoLang().toUpperCase()
    ].filter(Boolean).join("\n");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;
    if (!mark("ct-name", val("ct-name").length < 2)) ok = false;
    if (!mark("ct-phone", val("ct-phone").replace(/[^\d]/g, "").length < 6)) ok = false;
    if (!mark("ct-email", val("ct-email") !== "" && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(val("ct-email")))) ok = false;
    if (!mark("ct-message", val("ct-message").length < 5)) ok = false;
    var consent = document.getElementById("ct-consent");
    var cErr = document.querySelector('[data-err="ct-consent"]');
    if (consent && !consent.checked) { ok = false; if (cErr) cErr.style.display = "block"; }
    else if (cErr) cErr.style.display = "none";
    if (!ok) return;

    var done = document.getElementById("ct-done");
    var url = window.UDOMO_CONTACT_ENDPOINT;

    function handOff() {
      // open the studio's inbox with everything already written
      var subject = encodeURIComponent("UDOMO — " + (val("ct-subject") || t("ct.formT")));
      window.location.href = "mailto:" + D.biz.email + "?subject=" + subject +
        "&body=" + encodeURIComponent(body());
      if (done) done.style.display = "block";
      form.reset();
    }

    if (!url || typeof fetch !== "function") { handOff(); return; }

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: val("ct-name"), phone: val("ct-phone"), email: val("ct-email"),
        subject: val("ct-subject"), message: val("ct-message"),
        language: window.udomoLang(), sentAt: new Date().toISOString()
      })
    }).then(function (r) {
      if (!r.ok) throw new Error("bad status");
      if (done) done.style.display = "block";
      form.reset();
    }, handOff);
  });
})();
