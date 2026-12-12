/* OnIt Marketing — menu, filter en contactformulier */
(function () {
  "use strict";

  /* ---------- Mobiel menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
  }

  /* ---------- Dropdown Diensten ---------- */
  document.querySelectorAll(".has-dropdown").forEach(function (item) {
    var btn = item.querySelector(".dropdown-toggle");
    btn.addEventListener("click", function () {
      var open = !item.classList.contains("open");
      item.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    item.addEventListener("focusout", function (e) {
      if (!item.contains(e.relatedTarget) && window.matchMedia("(min-width: 981px)").matches) {
        item.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    setMenu(false);
    document.querySelectorAll(".has-dropdown.open").forEach(function (item) {
      item.classList.remove("open");
      item.querySelector(".dropdown-toggle").setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Reveal bij scrollen ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Kernwaarden: koppen met uitlegkaart ----------
     Desktop: klik op een kop en de uitleg verschijnt in de kaart rechts.
     Mobiel: de uitleg klapt open onder de kop (nog eens tikken sluit hem). */
  var mobile = window.matchMedia("(max-width: 860px)");
  document.querySelectorAll("[data-values-tabs]").forEach(function (block) {
    var items = block.querySelectorAll(".vt-item");
    var card = block.querySelector(".vt-card");
    var cardTitle = block.querySelector(".vt-card-title");
    var cardText = block.querySelector(".vt-card-text");
    var photos = block.querySelectorAll(".vt-photos .vt-photo"); // per kop een eigen foto (dienstpagina's)
    var timer;

    function select(item, allowClose) {
      var closing = allowClose && item.classList.contains("is-active");
      items.forEach(function (el) {
        var on = el === item && !closing;
        el.classList.toggle("is-active", on);
        el.querySelector(".vt-head").setAttribute("aria-expanded", String(on));
      });
      if (closing) return;
      var index = Array.prototype.indexOf.call(items, item);
      photos.forEach(function (photo, i) { photo.classList.toggle("is-shown", i === index); });
      if (!card) return;
      var title = item.querySelector(".vt-label").textContent;
      var text = item.querySelector(".vt-panel p").innerHTML;
      if (cardTitle.textContent === title) return;
      clearTimeout(timer);
      card.classList.add("is-changing");
      timer = setTimeout(function () {
        cardTitle.textContent = title;
        cardText.innerHTML = text;
        card.classList.remove("is-changing");
      }, 200);
    }

    items.forEach(function (item) {
      item.querySelector(".vt-head").addEventListener("click", function () {
        select(item, mobile.matches);
      });
    });

    // Terug naar desktop terwijl alles dicht is: open weer de eerste kop
    mobile.addEventListener("change", function () {
      if (!mobile.matches && !block.querySelector(".vt-item.is-active")) select(items[0], false);
    });
  });

  /* ---------- Bewegende klantlogo's ----------
     Zet de logo's in twee identieke groepen (de tweede alleen voor de naadloze herhaling)
     zodat ze eindeloos naar links schuiven. Bij 'minder beweging' blijft het raster staan. */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".logos").forEach(function (logos) {
      var slots = logos.querySelectorAll(".logo-slot");
      if (!slots.length) return;
      var track = document.createElement("div");
      track.className = "logos-track";
      var group = document.createElement("div");
      group.className = "logos-group";
      slots.forEach(function (slot) { group.appendChild(slot); });
      var copy = group.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      copy.querySelectorAll("a").forEach(function (a) { a.tabIndex = -1; });
      track.appendChild(group);
      track.appendChild(copy);
      logos.appendChild(track);
      logos.classList.add("is-marquee");
    });
  }

  /* ---------- Filter op cases-pagina ---------- */
  var filter = document.querySelector(".filter");
  if (filter) {
    var buttons = filter.querySelectorAll("button");
    var cards = document.querySelectorAll(".case-card[data-dienst]");
    var empty = document.querySelector(".filter-empty");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        cards.forEach(function (card) {
          var diensten = card.getAttribute("data-dienst").split(" ");
          card.hidden = value !== "alle" && diensten.indexOf(value) === -1;
          if (!card.hidden) card.classList.add("visible");
        });
        // Nog geen cases voor deze dienst: toon een korte melding
        if (empty) empty.hidden = Array.prototype.some.call(cards, function (card) { return !card.hidden; });
      });
    });
  }

  /* ---------- Contactformulier ----------
     Het formulier verstuurt via Google Apps Script (zie README, "Contactformulier").
     Zet in contact.html bij action de web-app-URL. Zolang die er niet staat, opent
     het formulier het e-mailprogramma van de bezoeker met het bericht al ingevuld. */
  var form = document.getElementById("contact-form");
  if (form) {
    var status = form.querySelector(".form-status");
    var MAIL_TO = form.getAttribute("data-mailto") || "";
    var SUCCESS_URL = form.getAttribute("data-success") || "";
    var submitBtn = form.querySelector('button[type="submit"]');

    var setStatus = function (msg, type) {
      status.textContent = msg;
      status.className = "form-status" + (type ? " " + type : "");
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var ok = true;
      ["naam", "email", "vraag"].forEach(function (name) {
        var el = form.elements[name];
        var v = el.value.trim();
        var valid = v !== "" && (name !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        el.classList.toggle("invalid", !valid);
        el.setAttribute("aria-invalid", String(!valid));
        if (!valid && ok) { el.focus(); ok = false; }
      });
      if (!ok) {
        setStatus("Vul je naam, een geldig e-mailadres en je vraag in.", "error");
        return;
      }

      var data = new FormData(form);
      var action = form.getAttribute("action") || "";

      if (/^https:\/\/script\.google\.com\/(a\/macros\/[^\/]+|macros)\/s\//.test(action)) {
        // Spamval ingevuld: doe alsof het gelukt is, maar verstuur niets.
        if (data.get("website")) { window.location.href = SUCCESS_URL; return; }
        setStatus("Bezig met versturen...");
        submitBtn.disabled = true;
        fetch(action, { method: "POST", body: new URLSearchParams(data) })
          .then(function (res) { return res.json(); })
          .then(function (json) {
            if (!json || !json.ok) throw new Error("Verzenden mislukt");
            form.reset();
            if (SUCCESS_URL) { window.location.href = SUCCESS_URL; return; }
            setStatus("Bedankt voor je bericht. We nemen zo snel mogelijk contact met je op.", "success");
          })
          .catch(function () {
            submitBtn.disabled = false;
            setStatus("Er ging iets mis bij het versturen. Probeer het nog eens of mail ons direct via " + MAIL_TO + ".", "error");
          });
        return;
      }

      var body =
        "Naam: " + data.get("naam") + "\n" +
        "E-mail: " + data.get("email") + "\n" +
        (data.get("telefoon") ? "Telefoon: " + data.get("telefoon") + "\n" : "") +
        "\n" + data.get("vraag");
      window.location.href = "mailto:" + MAIL_TO +
        "?subject=" + encodeURIComponent("Vraag via de website van " + data.get("naam")) +
        "&body=" + encodeURIComponent(body);
      setStatus("Je e-mailprogramma wordt geopend. Verstuur het bericht daar om het af te ronden.", "success");
    });

    form.addEventListener("input", function (e) {
      if (e.target.classList.contains("invalid") && e.target.value.trim() !== "") {
        e.target.classList.remove("invalid");
        e.target.removeAttribute("aria-invalid");
      }
    });
  }

  /* ---------- Scroll-hero homepage: "You name it," maakt plaats voor "We're OnIt!" ---------- */
  (function () {
    var sec = document.getElementById("hero-scroll");
    if (!sec || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var one = sec.querySelectorAll(".hs-one .hs-w"), two = sec.querySelectorAll(".hs-two .hs-w");
    var bar = sec.querySelector(".hs-bar"), hint = sec.querySelector(".hs-hint");
    var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
    var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    var seg = function (p, a, b) { return ease(clamp((p - a) / (b - a))); };
    var started = false, ticking = false;
    function render() {
      ticking = false;
      var dist = sec.offsetHeight - sec.querySelector(".hs-stage").offsetHeight;
      var p = clamp(-sec.getBoundingClientRect().top / dist);
      if (p > 0 && !started) { started = true; one.forEach(function (w) { w.style.animation = "none"; }); }
      if (started) one.forEach(function (w, i) { w.style.transform = "translateY(" + (seg(p, i * .06, .42 + i * .06) * 190) + "%)"; });
      two.forEach(function (w, i) { w.style.transform = "translateY(" + ((seg(p, .3 + i * .08, .7 + i * .08) - 1) * 190) + "%)"; });
      var bp = seg(p, .74, .96);
      bar.style.transform = "translateY(" + ((1 - bp) * -60) + "%) scaleX(" + bp + ")";
      hint.style.opacity = 1 - clamp(p * 4);
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(render); } }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    render();
  })();

  /* ---------- Jaartal ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
