/* Kassettenspieler der Podcast-Seite. Der Ton kommt aus dem YouTube-Player; der
   wird erst beim ersten Start geladen, vorher geht keine Anfrage an Google. */
(function () {
  "use strict";
  var deck = document.querySelector(".pc-deck");
  if (!deck) return;
  var folgen = Array.prototype.slice.call(document.querySelectorAll(".pc-folge"));
  var fenster = deck.querySelector(".pc-youtube");
  var regler = document.getElementById("pc-regler");
  var status = document.getElementById("pc-status");
  var aktuell = 0, player = null, bereit = false, laedt = false;
  var en = document.documentElement.lang === "en";
  var T = en ? {
    folge: "Episode ", laden: "Loading player …", spielt: "Playing via YouTube.", halt: "Stopped.",
    fehler: "This episode cannot be played here. Please open it on YouTube.",
    netz: "YouTube is unreachable or blocked."
  } : {
    folge: "Folge ", laden: "Player wird geladen …", spielt: "Wiedergabe über YouTube.", halt: "Angehalten.",
    fehler: "Diese Folge lässt sich hier nicht abspielen. Bitte auf YouTube öffnen.",
    netz: "YouTube ist nicht erreichbar oder wird blockiert."
  };

  deck.hidden = false;
  folgen.forEach(function (f, i) {
    var k = f.querySelector(".pc-start");
    k.hidden = false;
    k.addEventListener("click", function () { if (i === aktuell) abspielen(); else waehlen(i, true); });
  });

  function zeit(s) {
    s = Math.floor(s || 0);
    return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
  }

  function anzeigen() {
    var f = folgen[aktuell];
    document.getElementById("pc-nr").textContent = T.folge + f.dataset.nr;
    document.getElementById("pc-titel").textContent = f.dataset.titel;
    folgen.forEach(function (x) { x.classList.toggle("aktiv", x === f); });
  }

  /* i zaehlt die Liste von oben, neueste Folge zuerst. */
  function waehlen(i, spielen) {
    if (i < 0 || i >= folgen.length || i === aktuell) return;
    aktuell = i;
    anzeigen();
    if (bereit) {
      player[spielen ? "loadVideoById" : "cueVideoById"](folgen[i].dataset.id);
      regler.value = 0;
      document.getElementById("pc-zeit").textContent = "0:00";
      document.getElementById("pc-dauer").textContent = "--:--";
    } else if (spielen) {
      abspielen();
    }
  }

  function abspielen() {
    fenster.hidden = false;
    if (bereit) { player.playVideo(); return; }
    if (laedt) return;
    laedt = true;
    status.textContent = T.laden;
    window.onYouTubeIframeAPIReady = function () {
      var id = folgen[aktuell].dataset.id;
      player = new window.YT.Player("pc-yt", {
        host: "https://www.youtube-nocookie.com",
        width: 200, height: 200, videoId: id,
        playerVars: { controls: 0, rel: 0, playsinline: 1 },
        events: {
          onReady: function () {
            bereit = true;
            regler.disabled = false;
            if (folgen[aktuell].dataset.id !== id) player.cueVideoById(folgen[aktuell].dataset.id);
            player.playVideo();
          },
          onStateChange: function (e) {
            var spielt = e.data === window.YT.PlayerState.PLAYING;
            deck.classList.toggle("laeuft", spielt);
            status.textContent = spielt ? T.spielt : T.halt;
            /* Nach dem Ende weiter mit der naechstneueren Folge. */
            if (e.data === window.YT.PlayerState.ENDED && aktuell > 0) {
              waehlen(aktuell - 1, true);
            }
          },
          onError: function () { status.textContent = T.fehler; }
        }
      });
    };
    var s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = function () { laedt = false; status.textContent = T.netz; };
    document.head.appendChild(s);
  }

  function springen(um) {
    if (bereit) player.seekTo(Math.max(0, player.getCurrentTime() + um), true);
  }

  var taten = {
    start: abspielen,
    pause: function () { if (bereit) player.pauseVideo(); },
    stopp: function () {
      if (!bereit) return;
      player.pauseVideo();
      player.seekTo(0, true);
    },
    zurueck: function () { springen(-15); },
    vor: function () { springen(30); },
    /* Vorige = kleinere Folgennummer = weiter unten in der Liste. */
    vorige: function () { waehlen(aktuell + 1, deck.classList.contains("laeuft")); },
    naechste: function () { waehlen(aktuell - 1, deck.classList.contains("laeuft")); }
  };
  deck.querySelectorAll("[data-tat]").forEach(function (k) {
    k.addEventListener("click", function () { taten[k.dataset.tat](); });
  });

  regler.addEventListener("change", function () {
    if (bereit) player.seekTo(regler.value / 1000 * player.getDuration(), true);
  });
  window.setInterval(function () {
    if (!bereit) return;
    var d = player.getDuration(), t = player.getCurrentTime();
    if (!d) return;
    document.getElementById("pc-zeit").textContent = zeit(t);
    document.getElementById("pc-dauer").textContent = zeit(d);
    if (document.activeElement !== regler) regler.value = Math.round(t / d * 1000);
  }, 500);

  anzeigen();
})();
