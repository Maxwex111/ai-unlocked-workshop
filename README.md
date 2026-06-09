# AI Unlocked — revo³ Workshop Landingpage

Statische Landingpage für den halbtägigen AI-Workshop „AI Unlocked" von revo³.
Gehostet über GitHub Pages, kein Build-Schritt nötig — einfach pushen.

## Struktur

- `index.html` — die komplette Seite (alle Sektionen)
- `css/style.css` — Styles inkl. revo³ Design-Tokens (Farben, Typo, Radii)
- `js/main.js` — Interaktivität: Nav, FAQ-Accordion, Countdown, Angebots-Pop-up, Anfrageformular
- `assets/` — Fonts (Rethink Sans, Roboto Mono), Bilder, Icons

## Häufige Anpassungen

| Was | Wo |
|---|---|
| Empfänger-E-Mail der Anfragen | `js/main.js` → `REQUEST_EMAIL` (aktuell Platzhalter `hello@revo3.ai`) |
| Frühbucher-Deadline (Countdown) | `js/main.js` → `offerDeadline()` (aktuell 15.07., 23:59) |
| Angebots-Texte (Band + Pop-up) | `index.html` → Sektionen „Offer-Band" und „Offer-Modal" |
| Workshop-Inhalte / Agenda | `index.html` → Sektion „Ablauf / Agenda" |

## Offene Platzhalter

- **Impressum / Datenschutz / AGB** im Footer sind noch ohne Ziel-URL (`data-noop`).
- **LinkedIn-Link** im Footer ist noch ohne Ziel-URL.
- **E-Mail-Adresse** `hello@revo3.ai` ist laut Design ein Platzhalter.

## Lokal ansehen

```bash
python3 -m http.server 8000
# → http://localhost:8000
```
