# AI Content Unlocked — revo³ Workshop Landingpage

Statische Landingpage für den halbtägigen AI-Workshop „AI Content Unlocked" von revo³.
Gehostet über GitHub Pages, kein Build-Schritt nötig — einfach pushen.

## Struktur

- `index.html` — die komplette Seite (alle Sektionen)
- `impressum.html` — Impressum (revo3 GmbH, FN 532144 s, Linz)
- `css/style.css` — Styles inkl. revo³ Design-Tokens (Farben, Typo, Radii)
- `js/main.js` — Interaktivität: Nav, FAQ-Accordion, Countdown, Angebots-Pop-up, Anfrageformular
- `assets/` — Fonts (Rethink Sans, Roboto Mono), Bilder, Icons

## Häufige Anpassungen

| Was | Wo |
|---|---|
| Empfänger-E-Mail der Anfragen | `js/main.js` → `REQUEST_EMAIL` (aktuell `office@revo3.ai`) |
| Frühbucher-Deadline (Countdown) | `js/main.js` → `offerDeadline()` (aktuell 15.08., 23:59) — Datum steht zusätzlich als Text in `index.html` (Offer-Band + Offer-Modal) |
| Angebots-Texte (Band + Pop-up) | `index.html` → Sektionen „Offer-Band" und „Offer-Modal" |
| Workshop-Inhalte / Agenda | `index.html` → Sektion „Ablauf / Agenda" |

## Offene Platzhalter

- **Datenschutz / AGB** im Footer sind noch ohne Ziel-URL (`data-noop`).

## Lokal ansehen

```bash
python3 -m http.server 8000
# → http://localhost:8000
```
