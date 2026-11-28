# Schlosserei Lechner – Webseite

Statische Webseite der Bau- und Kunstschlosserei Christopher Lechner, Piding.
Läuft auf **GitHub Pages**, ohne Build-Schritt und ohne Server-Code.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Über uns, Leistungen mit Galerien, Angebote, Kontakt |
| `impressum.html` | Impressum |
| `datenschutz.html` | Datenschutzerklärung |
| `assets/css/style.css` | Design |
| `assets/js/main.js` | Galerien, Menü, Kontaktformular |
| `assets/img/` | Logo und Referenzfotos (ein Ordner pro Leistung) |

## Kontaktformular (Web3Forms)

GitHub Pages kann kein PHP ausführen, daher verschickt das Formular die Nachrichten über
[Web3Forms](https://web3forms.com) (kostenlos bis 250 Nachrichten/Monat).

1. Auf web3forms.com die Empfängeradresse (z. B. `office@schlosserei-lechner.com`) eingeben
   → der Zugangsschlüssel kommt per E-Mail.
2. In `index.html` den Platzhalter `WEB3FORMS-ZUGANGSSCHLUESSEL` durch den Schlüssel ersetzen.
3. Committen, pushen, eine Testnachricht schicken.

## Veröffentlichen

Im Repository unter **Settings → Pages** als Quelle „Deploy from a branch“, Branch `main`, Ordner `/ (root)` wählen.
Die Seite ist dann nach ein bis zwei Minuten unter `https://<benutzer>.github.io/<repo>/` erreichbar.

Eigene Domain (z. B. `www.schlosserei-lechner.com`): unter Settings → Pages bei „Custom domain“ eintragen
und beim Domain-Anbieter einen CNAME-Eintrag auf `<benutzer>.github.io` setzen.

## Bilder / Leistungen ändern

Die Leistungen und ihre Galerien stehen oben in `assets/js/main.js` (`SERVICES`).
Neue Bilder in den passenden Ordner unter `assets/img/` legen und den Dateinamen in die Liste `imgs` eintragen.
