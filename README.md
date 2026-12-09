# OnIt. Marketing website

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
| `huisstijl-ontwikkeling.html` | Huisstijl ontwikkeling |
| `cases.html` | Cases-overzicht met filter |
| `case-wentehoeve.html` | Case: De Wentehoeve (huisstijl ontwikkeling). De klantquote staat klaar als opmerking in de code. |
| `case-onit-marketing.html` | Case: ons eigen merk (huisstijl ontwikkeling) |
| `case-1.html`, `case-2.html`, `case-3.html` | Case-detailpagina's (sjabloon, nog niet op de Cases-pagina) |
| `over-ons.html` | Over ons |
| `blog.html` + `blog-*.html` | Blog-overzicht en artikelen |
| `contact.html` | Contact met formulier |
| `disclaimer.html`, `algemene-voorwaarden.html`, `privacyverklaring.html` | Juridisch |
| `404.html` | Pagina niet gevonden |
| `bedankt.html` | Bedankpagina na het contactformulier (niet in Google) |

De header en footer staan op elke pagina. Pas je iets aan in het menu of de footer, doe dat dan op alle pagina's (zoek-en-vervang in je editor werkt het snelst).

## Nog invullen vóór livegang

Alle tijdelijke teksten staan tussen vierkante haken. Zoek in alle bestanden op `[` om ze te vinden.

- `[telefoonnummer]`: footer en contactpagina.
- `[KvK-nummer]` en `[datum]`: juridische pagina's.
- Cases: `[Klantnaam]`, `[Resultaat in één zin]`, probleem, aanpak, `[cijfer]`, review. Op de homepage, `cases.html`, de dienstpagina's en `case-1/2/3.html`.
- Vertrouwen op de homepage: de blokken `Logo klant` en de review.
- TikTok: er staat een HTML-opmerking op de plek waar de link kan komen (footer en contactpagina).

## Foto's toevoegen

- **Team** (`over-ons.html`): vervang de inhoud van `.member-photo` door `<img src="assets/img/naomi.jpg" alt="Naomi">`. Er staat een voorbeeld in een opmerking bij de foto.
- **Cases**: vervang het blok `case-visual` door een `<img>` van het project.
- **Dienstkaarten op de homepage** (blok "Geen tijd voor marketing?"): zet een foto in het lege blok `<div class="sc-bg" aria-hidden="true"></div>`, bijv. `<div class="sc-bg" aria-hidden="true"><img src="assets/img/dienst-social-media.jpg" alt=""></div>`. Staand formaat werkt het best. De donkere overgang onderaan houdt de tekst leesbaar.
- **Waardenblok** (`index.html` en `over-ons.html`): zet een foto in het lege blok `<div class="vt-photo"></div>`, bijv. `<div class="vt-photo"><img src="assets/img/waarden.jpg" alt="Naomi en Annika aan het werk"></div>`. Staand formaat werkt het best (4:5). Op een telefoon verschijnt de foto boven de koppen zodra hij erin staat.
- **Dienstenpagina** (`diensten.html`): zet bij Social media beheer en Website ontwikkeling een foto in het lege blok `<div class="service-photo reveal"></div>`, bijv. `<div class="service-photo reveal"><img src="assets/img/dienst-social.jpg" alt="Korte omschrijving van de foto"></div>`. Vierkant formaat werkt het best (1:1); de foto wordt netjes bijgesneden.
- **Dienstpagina's** (`social-media-beheer.html`, `website-ontwikkeling.html`, `huisstijl-ontwikkeling.html`): het blok met koppen heeft per kop een eigen fotovak in `<div class="vt-photos">`, in dezelfde volgorde als de koppen (achter elk vak staat de naam van de kop). Zet de foto in het lege vak, bijv. `<div class="vt-photo"><img src="assets/img/strategie.jpg" alt="Korte omschrijving"></div>`. Laat bij het eerste vak `is-shown` staan. Staand formaat werkt het best (4:5).
- **Blogvakken** (`blog.html` en onder elk artikel): zet een omslagfoto in het gekleurde vlak, op de plek van de opmerking `<!-- Omslagfoto ... -->`, bijv. `<img src="assets/img/blog-huisstijl.jpg" alt="">`. Liggend formaat werkt het best (16:9). Doe dit bij elk blogvak van hetzelfde artikel.

## Contactformulier

Het formulier op `contact.html` stuurt berichten via Google Apps Script naar **info@onitmarketing.nl**. Elk bericht komt ook als regel in een Google Sheet. Na het versturen gaat de bezoeker naar `bedankt.html`. Er zit een onzichtbare spamval in het formulier.

Eenmalig instellen (ingelogd als **info@onitmarketing.nl**, ca. 10 minuten):

1. Ga naar [sheets.new](https://sheets.new) en noem de sheet bijvoorbeeld "Contactformulier website".
2. Kies in het menu **Extensies → Apps Script**.
3. Verwijder de voorbeeldcode en plak de hele inhoud van `google-apps-script/contactformulier.gs`. Klik op het opslaan-icoon.
4. Kies bovenaan de functie `testMail` en klik op **Uitvoeren**. Geef toestemming (bij "Google heeft deze app niet geverifieerd": **Geavanceerd → Ga naar … (onveilig)**; dat is normaal voor je eigen script). Er komt nu een testmail binnen op info@onitmarketing.nl en een regel in de sheet.
5. Klik rechtsboven op **Implementeren → Nieuwe implementatie**. Kies bij het tandwiel **Web-app**.
   - Uitvoeren als: **Ik (info@onitmarketing.nl)**
   - Wie heeft toegang: **Iedereen**
6. Klik op **Implementeren** en kopieer de **web-app-URL** (begint met `https://script.google.com/macros/s/` en eindigt op `/exec`).
7. Zet die URL in `contact.html` bij `action="..."` van het formulier. **Dit is al gedaan**; alleen nodig als je ooit een nieuwe implementatie maakt.

Pas je later het script aan? Kies dan **Implementeren → Implementaties beheren → bewerken (potlood) → Versie: Nieuwe versie**. Zo blijft de URL hetzelfde.

Staat er bij `action` geen Apps Script-URL, dan opent het formulier het e-mailprogramma van de bezoeker met het bericht al ingevuld.

## Google Analytics

Plak de Google Analytics-code van je eigen account in de `<head>` van elke pagina. De privacyverklaring gaat uit van een privacyvriendelijke instelling:

- verwerkersovereenkomst met Google;
- gegevens delen met Google uitgezet;
- geen koppeling met advertentiediensten.

Stel je het anders in, dan heb je een cookiebanner nodig die vooraf toestemming vraagt.

## Huisstijl

Volgens het huisstijlhandboek. De kleuren staan bovenaan in `assets/css/style.css`.

- **Kleuren**
  - Lichtblauw `#B4DAFA` met bordeaux `#650B1C`: de merkcombinatie (header, hero bovenaan elke pagina, uitgelichte blokken).
  - Donkerblauw `#253441`: alle knoppen en call-to-actions, en de tekstkleur.
  - Beige `#FFF8F8`: achtergrond van de website.
  - Bordeaux: footer, koppen en donkere accentvlakken.
- **Lettertypes**: het handboek gebruikt Bernoru Black Expanded (koppen) en Agrandir (tekst). Die vragen een weblicentie, daarom gebruikt de site nu de gratis Google Fonts **Unbounded** (koppen) en **Hanken Grotesk** (tekst).
  Echte lettertypes inbouwen zodra je een weblicentie hebt:
  1. Zet de `.woff2`-bestanden in `assets/fonts/`.
  2. Voeg bovenaan `style.css` een `@font-face` toe per bestand.
  3. Pas `--font-head` en `--font` in `:root` aan en haal de Google Fonts-regel weg uit de `<head>` van elke pagina.
- **Logo's** in `assets/img/` (vector, uit het handboek gehaald):
  - `onit-logo-beige.svg`: primair logo in beige, voor donkere achtergronden (footer).
  - `onit-logo-bordeaux.svg`: primair logo in bordeaux, voor lichte achtergronden.
  - `onit-woordmerk-bordeaux.svg` en `onit-woordmerk-beige.svg`: secundair logo zonder "MARKETING" (header) in bordeaux en beige.
  - `onit-beeldmerk.svg`: tertiair logo "It", gebruikt als subtiel watermerk.
  - `onit-icoon.svg`: het websiteicoon (favicon), tertiair logo "It" in bordeaux op een lichtblauwe cirkel. Daarnaast `favicon.ico` in de hoofdmap en PNG-versies (`onit-icoon-32.png`, `onit-icoon-192.png`, `onit-apple-touch-icon.png`) voor browsers en telefoons.
- **Merkteken**: het streepje boven de "It" uit het logo staat boven de belangrijkste koppen en in de beeldelementen.
- **Tone of voice**: we spreken de lezer aan met "je", schrijven over onszelf in de wij-vorm, beginnen bij de behoefte van de ondernemer en gebruiken op de website geen emoji's. De slogan is "You name it, we're OnIt!". Onze naam schrijven we als "OnIt. Marketing" of kort "OnIt.".

## Juridische teksten

De disclaimer, algemene voorwaarden en privacyverklaring zijn een nette basis. Laat ze controleren door een jurist voordat je ze gebruikt, zeker de algemene voorwaarden.
