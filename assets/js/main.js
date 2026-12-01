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

  /* ---------- Filter op cases-pagina ---------- */
  var filter = document.querySelector(".filter");
  if (filter) {
    var buttons = filter.querySelectorAll("button");
    var cards = document.querySelectorAll(".case-card[data-dienst]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        cards.forEach(function (card) {
          var diensten = card.getAttribute("data-dienst").split(" ");
          card.hidden = value !== "alle" && diensten.indexOf(value) === -1;
          if (!card.hidden) card.classList.add("visible");
        });
      });
    });
  }

  /* ---------- Contactformulier ----------
     Zet in contact.html bij het formulier de action op je eigen Formspree-adres
     (bijv. https://formspree.io/f/abcdwxyz). Zolang dat niet is ingesteld, opent
     het formulier het e-mailprogramma van de bezoeker met een ingevuld bericht. */
  var form = document.getElementById("contact-form");
  if (form) {
    var status = form.querySelector(".form-status");
    var MAIL_TO = form.getAttribute("data-mailto") || "";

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

      if (action.indexOf("formspree.io/f/") !== -1 && action.indexOf("JOUW-CODE") === -1) {
        setStatus("Bezig met versturen...");
        fetch(action, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (res) {
            if (!res.ok) throw new Error("Verzenden mislukt");
            form.reset();
            setStatus("Bedankt voor je bericht! We nemen zo snel mogelijk contact met je op.", "success");
          })
          .catch(function () {
            setStatus("Er ging iets mis. Mail ons gerust direct via " + MAIL_TO + ".", "error");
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

  /* ---------- Jaartal ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
