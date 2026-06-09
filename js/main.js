/* ============================================================
   AI Unlocked — revo³ Workshop Landingpage
   ============================================================ */
(function () {
  "use strict";

  // Empfänger der Workshop-Anfragen (Platzhalter aus dem Design)
  var REQUEST_EMAIL = "hello@revo3.ai";

  // ---------- Nav: Glas-Hintergrund ab 40px Scroll ----------
  var nav = document.getElementById("nav");
  function onScrollNav() {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  // ---------- Smooth-Scroll mit 60px Offset ----------
  function scrollToId(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var top = el.getBoundingClientRect().top + window.scrollY - 60;
    window.scrollTo({ top: top, behavior: "smooth" });
  }
  document.querySelectorAll("[data-scroll]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      scrollToId(btn.getAttribute("data-scroll"));
    });
  });

  // Platzhalter-Links (Impressum etc.) inert halten
  document.querySelectorAll("[data-noop]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); });
  });

  // ---------- FAQ Accordion (eines offen) ----------
  var faqItems = Array.prototype.slice.call(document.querySelectorAll(".faq-item"));
  faqItems.forEach(function (item) {
    item.querySelector(".faq-q").addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      faqItems.forEach(function (it) {
        it.classList.remove("open");
        it.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        item.querySelector(".faq-q").setAttribute("aria-expanded", "true");
      }
    });
  });

  // ---------- Countdown bis 15. Juli, 23:59:59 ----------
  function offerDeadline() {
    var n = new Date();
    var d = new Date(n.getFullYear(), 6, 15, 23, 59, 59); // 15.07.
    if (d < n) d = new Date(n.getFullYear() + 1, 6, 15, 23, 59, 59);
    return d;
  }
  var deadline = offerDeadline();
  var countdowns = document.querySelectorAll("[data-countdown]");
  function pad2(n) { return String(n).padStart(2, "0"); }
  function tick() {
    var diff = Math.max(0, deadline.getTime() - Date.now());
    var s = Math.floor(diff / 1000);
    var vals = {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      mins: Math.floor((s % 3600) / 60),
      secs: s % 60,
    };
    countdowns.forEach(function (cd) {
      Object.keys(vals).forEach(function (k) {
        var el = cd.querySelector('[data-cd="' + k + '"]');
        if (el) el.textContent = pad2(vals[k]);
      });
    });
  }
  tick();
  setInterval(tick, 1000);

  // ---------- Offer-Modal: einmal pro Session ----------
  var modal = document.getElementById("offerModal");
  function openModal() {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
  (function initModal() {
    var seen = false;
    try { seen = !!sessionStorage.getItem("offerSeen"); } catch (e) {}
    if (seen) return;
    var done = false;
    var timer = null;
    function reveal() {
      if (done) return;
      done = true;
      openModal();
      try { sessionStorage.setItem("offerSeen", "1"); } catch (e) {}
      cleanup();
    }
    function onScroll() {
      if (window.scrollY > window.innerHeight * 1.4) reveal();
    }
    function cleanup() {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    }
    timer = setTimeout(reveal, 8000);
    window.addEventListener("scroll", onScroll, { passive: true });
  })();
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });
  document.getElementById("offerClose").addEventListener("click", closeModal);
  document.getElementById("offerLater").addEventListener("click", closeModal);
  document.getElementById("offerGo").addEventListener("click", function () {
    closeModal();
    scrollToId("anfrage");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // ---------- Anfrage-Formular (mailto) ----------
  var form = document.getElementById("requestForm");
  var success = document.getElementById("formSuccess");
  var hint = document.getElementById("formHint");
  document.getElementById("successEmail").textContent = REQUEST_EMAIL;

  function fieldValues() {
    return {
      name: form.elements.name.value,
      company: form.elements.company.value,
      email: form.elements.email.value,
      team: form.elements.team.value,
      goal: form.elements.goal.value,
      message: form.elements.message.value,
    };
  }
  function isValid(d) {
    return d.name.trim() && d.company.trim() && /\S+@\S+\.\S+/.test(d.email);
  }
  function updateHint() {
    hint.innerHTML = isValid(fieldValues())
      ? "Öffnet deine E-Mail mit fertiger Anfrage. Unverbindlich."
      : "Name, Unternehmen &amp; E-Mail genügen.";
  }
  form.addEventListener("input", updateHint);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = fieldValues();
    if (!isValid(d)) return;
    var body = [
      "Name: " + d.name,
      "Unternehmen: " + d.company,
      "E-Mail: " + d.email,
      "Teamgröße: " + (d.team || "nicht angegeben"),
      "Ziel / Use-Case: " + d.goal,
      "",
      "Nachricht:",
      d.message || "(keine)",
    ].join("\n");
    var href = "mailto:" + REQUEST_EMAIL +
      "?subject=" + encodeURIComponent("Workshop-Anfrage: AI Unlocked · " + d.company) +
      "&body=" + encodeURIComponent(body);
    window.location.href = href;
    form.hidden = true;
    success.hidden = false;
  });

  document.getElementById("formReset").addEventListener("click", function () {
    success.hidden = true;
    form.hidden = false;
  });

  // ---------- Footer-Jahr ----------
  document.getElementById("year").textContent = new Date().getFullYear();
})();
