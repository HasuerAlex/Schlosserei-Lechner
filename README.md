# Schlosserei Lechner – Webseite

Statische Webseite der Bau- und Kunstschlosserei Christopher Lechner, Piding.
Läuft auf **GitHub Pages**, ohne Build-Schritt und ohne Server-Code.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Über uns, Leistungen mit Galerien, Angebote, Kontaktdaten |
| `impressum.html` | Impressum |
| `datenschutz.html` | Datenschutzerklärung |
| `assets/css/style.css` | Design |
| `assets/js/main.js` | Galerien, Menü |
| `assets/img/` | Logo und Referenzfotos (ein Ordner pro Leistung) |

## Veröffentlichen

Im Repository unter **Settings → Pages** als Quelle „Deploy from a branch“, Branch `main`, Ordner `/ (root)` wählen.
Die Seite ist dann nach ein bis zwei Minuten unter `https://<benutzer>.github.io/<repo>/` erreichbar.

Eigene Domain (z. B. `www.schlosserei-lechner.com`): unter Settings → Pages bei „Custom domain“ eintragen
und beim Domain-Anbieter einen CNAME-Eintrag auf `<benutzer>.github.io` setzen.

## Bilder / Leistungen ändern

Die Leistungen und ihre Galerien stehen oben in `assets/js/main.js` (`SERVICES`).
Neue Bilder in den passenden Ordner unter `assets/img/` legen und den Dateinamen in die Liste `imgs` eintragen.
