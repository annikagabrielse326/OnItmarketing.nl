/* OnIt.Marketing — interactie */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* ---------- Header: achtergrond bij scrollen ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobiel menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
    nav.classList.toggle("open", open);
    header.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- Actieve menu-link ---------- */
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { navObserver.observe(s); });

    /* ---------- Reveal-animaties ---------- */
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 80 + "ms";
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Dienst vooraf aanvinken via links ---------- */
  document.querySelectorAll("[data-service]").forEach(function (link) {
    link.addEventListener("click", function () {
      var value = link.getAttribute("data-service");
      var box = document.querySelector('.chips input[value="' + value + '"]');
      if (box) box.checked = true;
    });
  });

  /* ---------- Contactformulier ----------
     De site is statisch, dus het formulier opent het e-mailprogramma van de bezoeker
     met een ingevuld bericht. Wil je berichten direct ontvangen zonder e-mailprogramma,
     koppel dan een formulierdienst (bijv. Formspree of Netlify Forms) via FORM_ENDPOINT. */
  var FORM_ENDPOINT = ""; // bijv. "https://formspree.io/f/xxxxxxx"
  var MAIL_TO = "info@onitmarketing.nl";

  var form = document.getElementById("contact-form");
  var status = form.querySelector(".form-status");

  function setStatus(msg, type) {
    status.textContent = msg;
    status.className = "form-status" + (type ? " " + type : "");
  }

  function validate() {
    var ok = true;
    ["naam", "email", "bericht"].forEach(function (id) {
      var el = form.elements[id];
      var valid = el.value.trim() !== "" && (el.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      el.classList.toggle("invalid", !valid);
      el.setAttribute("aria-invalid", String(!valid));
      if (!valid && ok) { el.focus(); ok = false; }
    });
    return ok;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) {
      setStatus("Vul je naam, een geldig e-mailadres en je bericht in.", "error");
      return;
    }

    var data = new FormData(form);
    var diensten = data.getAll("dienst");

    if (FORM_ENDPOINT) {
      setStatus("Bezig met versturen...");
      fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error();
          form.reset();
          setStatus("Bedankt! We nemen binnen één werkdag contact met je op.", "success");
        })
        .catch(function () {
          setStatus("Er ging iets mis. Mail ons gerust direct via " + MAIL_TO + ".", "error");
        });
      return;
    }

    var body =
      "Naam: " + data.get("naam") + "\n" +
      (data.get("bedrijf") ? "Bedrijf: " + data.get("bedrijf") + "\n" : "") +
      "E-mail: " + data.get("email") + "\n" +
      (data.get("telefoon") ? "Telefoon: " + data.get("telefoon") + "\n" : "") +
      (diensten.length ? "Interesse in: " + diensten.join(", ") + "\n" : "") +
      "\n" + data.get("bericht");

    var subject = "Kennismaking via de website" + (data.get("bedrijf") ? " – " + data.get("bedrijf") : "");
    window.location.href = "mailto:" + MAIL_TO +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    setStatus("Je e-mailprogramma wordt geopend met je bericht. Verstuur het daar om het af te ronden.", "success");
  });

  form.addEventListener("input", function (e) {
    if (e.target.classList.contains("invalid") && e.target.value.trim() !== "") {
      e.target.classList.remove("invalid");
      e.target.removeAttribute("aria-invalid");
    }
  });

  /* ---------- Jaartal in footer ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
