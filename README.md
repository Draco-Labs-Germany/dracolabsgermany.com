# dracolabsgermany.com

Website der Draco Labs Germany — Drohnen · Prototyping · Beratung.
Statische Seite, gehostet über GitHub Pages.

Dieses Repo ist öffentlich und enthält nur ausgelieferte Dateien.
Die Werkzeuge, die die Seiten erzeugen und prüfen (`check_ratgeber.py`,
`ratgeber_karussell.py`, `sitemap_build.py`, `og_bild.py` und die übrigen),
liegen im privaten Repo `draco-labs` unter `tools/` und schreiben von dort
hierher. Aufruf also aus `draco-labs`, nicht aus diesem Verzeichnis:

    python tools/check_ratgeber.py

## Aufbau (Template 2027)

- `style.css` ist das eine Stylesheet, `site.js` eine kleine Zugabe ohne
  Drittanbieter-Requests; die Seite funktioniert ohne JavaScript.
- Seitentypen über die Klasse an `<main>`: `legal` (Text), `legal artikel`
  (Ratgeber, Artikel), `legal leistung` (Leistungen), `uebersicht`.
- Keine Inline-Styles im Inhalt. Den Bauplan hält `template_umzug.py` in
  `draco-labs/tools/`.
- Deutsch liegt im Wurzelverzeichnis, Englisch künftig unter `/en/` mit
  denselben Dateinamen.

## Arbeitsregeln

- **Nicht von Hand editieren**, was ein Werkzeug erzeugt: Kopf-Navigation,
  Footer, Social-Leiste, die Wissens-Übersicht `ratgeber.html`, in Artikeln die
  Blöcke zwischen den Markern `krumen`, `aufmacher`, `inhalt` und `weiter`, Partnerblock, Video-Einbettungen, Standbilder,
  Meta-Tags, `og:`-Bilder, `robots.txt` und `sitemap.xml` werden nachgezogen
  und überschreiben Handarbeit beim nächsten Lauf. Dazu gehört auch der Block
  zwischen `<!-- aktionen:start -->` und `<!-- aktionen:ende -->` in
  `aktionen.html`: Inhalt, Preise und Verfall kommen aus `aktionen.py`, und die
  Preise werden bei jedem Lauf frisch beim Händler geholt — ein von Hand
  geänderter Preis wäre binnen eines Tages wieder weg und in der Zwischenzeit
  eine Behauptung ohne Beleg. Wie die Seite entsteht und wann eine Kachel
  wieder verschwindet, steht in `draco-labs/docs/ablauf-aktionen.md`;
  gepflegt wird sie über `draco-labs/content/aktionen.json`.
- **Commits nur als „Draco Labs Germany <info@dracolabsgermany.com>"** über den
  SSH-Alias `github-dracolabs` — nie unter dem privaten Konto.
- **Live ist erst, was gepusht ist.** Der Push ist die letzte Stufe der
  Inhaltskette; den täglichen Nachlauf (erschienene Videos einbetten, Sitemap,
  Push) fährt der `homeserver` um 20:00.
- Seiten, die bewusst **nicht** in der `sitemap.xml` stehen: Rechtsseiten,
  `tiktok-callback.html` und vorübergehend offline genommene Teilelisten.
