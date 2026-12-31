/* Draco Labs Germany — kleine Zugaben fuer das Template 2027.

   Die Seite funktioniert vollstaendig ohne dieses Skript. Es laedt nichts nach,
   setzt keine Cookies und speichert nichts im Browser. Drei Dinge:
     1. Artikel: aktives Kapitel im Inhaltsverzeichnis, Lesefortschritt,
        Verzeichnis am Handy zugeklappt, Knopf "nach oben".
     2. Wissens-Uebersicht: die Rubrik-Links werden zu Filtern.
     3. Kopf: das Burger-Menue schliesst nach einem Klick auf einen Link. */
(function () {
  "use strict";
  var schmal = window.matchMedia("(max-width: 1000px)");

  /* 3. Burger schliessen */
  var schalter = document.getElementById("menu-auf");
  if (schalter) {
    document.querySelectorAll("header.site nav a").forEach(function (a) {
      a.addEventListener("click", function () { schalter.checked = false; });
    });
  }

  /* 1. Artikel */
  var verzeichnis = document.querySelector(".verzeichnis");
  if (verzeichnis) {
    if (schmal.matches) verzeichnis.removeAttribute("open");
    schmal.addEventListener("change", function (e) {
      if (e.matches) verzeichnis.removeAttribute("open");
      else verzeichnis.setAttribute("open", "");
    });

    var links = Array.prototype.slice.call(verzeichnis.querySelectorAll("a[href^='#']"));
    var ziele = links.map(function (a) {
      return document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
    });
    var leiste = document.createElement("div");
    leiste.className = "fortschritt";
    leiste.setAttribute("aria-hidden", "true");
    document.body.appendChild(leiste);
    var text = document.querySelector(".artikel-text");
    var wartet = false;

    function messen() {
      wartet = false;
      var marke = 120, aktiv = -1;
      for (var i = 0; i < ziele.length; i++) {
        if (ziele[i] && ziele[i].getBoundingClientRect().top <= marke) aktiv = i;
      }
      links.forEach(function (a, i) {
        if (i === aktiv) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      if (text) {
        var r = text.getBoundingClientRect();
        var weg = r.height - window.innerHeight;
        var anteil = weg > 0 ? Math.min(1, Math.max(0, -r.top / weg)) : 0;
        leiste.style.width = (anteil * 100).toFixed(1) + "%";
      }
    }
    window.addEventListener("scroll", function () {
      if (!wartet) { wartet = true; window.requestAnimationFrame(messen); }
    }, { passive: true });
    messen();

    /* Am Handy klappt das Verzeichnis nach der Wahl eines Kapitels wieder zu. */
    links.forEach(function (a) {
      a.addEventListener("click", function () {
        if (schmal.matches) verzeichnis.removeAttribute("open");
      });
    });
  }

  /* Knopf "nach oben": erst zeigen, wenn man ein Stueck gelesen hat. */
  var hoch = document.querySelector(".nach-oben");
  if (hoch) {
    hoch.hidden = true;
    window.addEventListener("scroll", function () {
      hoch.hidden = window.scrollY < 900;
    }, { passive: true });
  }

  /* 2. Filter der Wissens-Uebersicht */
  var filter = document.querySelector(".filter");
  if (filter) {
    var knoepfe = Array.prototype.slice.call(filter.querySelectorAll("a"));
    var rubriken = Array.prototype.slice.call(document.querySelectorAll(".rubrik"));
    knoepfe.forEach(function (k) {
      k.setAttribute("role", "button");
      k.setAttribute("aria-pressed", k.getAttribute("href") === "#alle" ? "true" : "false");
      k.addEventListener("click", function (ereignis) {
        ereignis.preventDefault();
        var ziel = k.getAttribute("href").slice(1);
        knoepfe.forEach(function (x) { x.setAttribute("aria-pressed", x === k ? "true" : "false"); });
        rubriken.forEach(function (r) { r.hidden = ziel !== "alle" && r.id !== ziel; });
      });
    });
  }
})();
