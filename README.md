# OnIt.Marketing website

Statische website (HTML, CSS en JavaScript, zonder build-stap) voor OnIt.Marketing, een marketingbureau uit Zeeland voor social media beheer, huisstijl ontwikkeling en website ontwikkeling.

## Bekijken

Open `index.html` in je browser, of start een lokale server:

```bash
python3 -m http.server 8000
```

Ga daarna naar http://localhost:8000.

## Structuur

```
index.html            Alle pagina-inhoud (secties: hero, diensten, waarom, werkwijze, over ons, werkgebied, FAQ, contact)
assets/css/style.css  Opmaak (kleuren en lettertypes staan bovenaan als CSS-variabelen)
assets/js/main.js     Menu, scroll-animaties en contactformulier
assets/img/           Favicon en (later) foto's
```

## Nog aanpassen

- **Team** (sectie "Over ons" in `index.html`): vervang `Naam oprichter 1/2`, de rollen en de korte teksten. Voeg eventueel een foto toe met `<img src="assets/img/naam.jpg" alt="Naam">` in `.member-photo`.
- **Contactgegevens**: e-mailadres staat in `index.html` (contactsectie en JSON-LD) en in `assets/js/main.js` (`MAIL_TO`). Voeg eventueel een telefoonnummer, adres of KvK-nummer toe.
- **Contactformulier**: standaard opent het formulier het e-mailprogramma van de bezoeker. Voor directe ontvangst vul je in `assets/js/main.js` een `FORM_ENDPOINT` in (bijvoorbeeld van Formspree).
- **Plaatsen** in de sectie "Werkgebied" kun je naar wens aanpassen.
