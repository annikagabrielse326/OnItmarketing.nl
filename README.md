# OnIt Marketing website

Statische website in HTML, CSS en een beetje JavaScript. Er is geen build-stap nodig: upload alle bestanden naar je hosting en de site werkt.

## Bekijken op je eigen computer

Open `index.html` in je browser. Of start een lokale server in deze map:

```bash
python3 -m http.server 8000
```

Ga daarna naar http://localhost:8000.

## Pagina's

| Bestand | Pagina |
|---|---|
| `index.html` | Home |
| `diensten.html` | Overzicht diensten |
| `social-media-beheer.html` | Social media beheer |
| `website-ontwikkeling.html` | Website ontwikkeling |
| `cases.html` | Cases-overzicht met filter |
| `case-1.html`, `case-2.html`, `case-3.html` | Case-detailpagina's (sjabloon) |
| `over-ons.html` | Over ons |
| `blog.html` + `blog-*.html` | Blog-overzicht en artikelen |
| `contact.html` | Contact met formulier |
| `disclaimer.html`, `algemene-voorwaarden.html`, `privacyverklaring.html` | Juridisch |
| `404.html` | Pagina niet gevonden |

De header en footer staan op elke pagina. Pas je iets aan in het menu of de footer, doe dat dan op alle pagina's (zoek-en-vervang in je editor werkt het snelst).

## Nog invullen vóór livegang

Alle tijdelijke teksten staan tussen vierkante haken. Zoek in alle bestanden op `[` om ze te vinden.

- `[e-mailadres]`: jullie e-mailadres (header, footer, contactpagina, privacyverklaring).
- `[telefoonnummer]`: footer en contactpagina.
- `[KvK-nummer]` en `[datum]`: juridische pagina's.
- Cases: `[Klantnaam]`, `[Resultaat in één zin]`, probleem, aanpak, `[cijfer]`, review. Op de homepage, `cases.html`, de dienstpagina's en `case-1/2/3.html`.
- Vertrouwen op de homepage: de blokken `Logo klant` en de review.
- TikTok: er staat een HTML-opmerking op de plek waar de link kan komen (footer en contactpagina).

## Foto's toevoegen

- **Team** (`over-ons.html`): vervang de inhoud van `.member-photo` door `<img src="assets/img/naomi.jpg" alt="Naomi">`. Er staat een voorbeeld in een opmerking bij de foto.
- **Cases**: vervang het blok `case-visual` door een `<img>` van het project.

## Contactformulier

Een website met alleen HTML kan zelf geen e-mail versturen. Het formulier is klaar voor [Formspree](https://formspree.io) (er is een gratis abonnement):

1. Maak een account en een formulier aan.
2. Vervang in `contact.html` `JOUW-CODE` in `action="https://formspree.io/f/JOUW-CODE"` door je eigen code.

Zolang dat niet is ingesteld, opent het formulier het e-mailprogramma van de bezoeker met het bericht al ingevuld.

## Google Analytics

Plak de Google Analytics-code van je eigen account in de `<head>` van elke pagina. De privacyverklaring gaat uit van een privacyvriendelijke instelling:

- verwerkersovereenkomst met Google;
- gegevens delen met Google uitgezet;
- geen koppeling met advertentiediensten.

Stel je het anders in, dan heb je een cookiebanner nodig die vooraf toestemming vraagt.

## Huisstijl

- Kleuren (alleen uit het logo): donkerblauw `#101D3B`, gebroken wit `#F4F4F4`, koraal `#FF564B`, mint `#5FF0C7`. Ze staan bovenaan in `assets/css/style.css`.
- Lettertype: Montserrat (via Google Fonts).
- Logo's in `assets/img/`:
  - `logo.svg` en `logo-donker.svg`: volledig logo voor een donkere of lichte achtergrond.
  - `logo-woordmerk.svg` en `logo-woordmerk-donker.svg`: zonder "MARKETING", voor kleine formaten.

## Juridische teksten

De disclaimer, algemene voorwaarden en privacyverklaring zijn een nette basis. Laat ze controleren door een jurist voordat je ze gebruikt, zeker de algemene voorwaarden.
