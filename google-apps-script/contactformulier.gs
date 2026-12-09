/**
 * OnIt. Marketing — contactformulier
 *
 * Dit script ontvangt berichten van het contactformulier op onitmarketing.nl,
 * stuurt ze door naar info@onitmarketing.nl en zet ze in de gekoppelde Google Sheet.
 * Installatie: zie README.md, kopje "Contactformulier".
 */

var ONTVANGER = "info@onitmarketing.nl";
var MAX_LENGTE = 5000; // maximaal aantal tekens per veld

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};

    // Spamval: dit veld is onzichtbaar voor bezoekers. Is het ingevuld, dan is het een bot.
    if (p.website) return antwoord({ ok: true });

    var naam = schoon(p.naam);
    var email = schoon(p.email);
    var telefoon = schoon(p.telefoon);
    var vraag = schoon(p.vraag);

    if (!naam || !vraag || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return antwoord({ ok: false, fout: "Niet alle velden zijn goed ingevuld." });
    }

    MailApp.sendEmail({
      to: ONTVANGER,
      replyTo: email,
      name: "Website OnIt. Marketing",
      subject: "Nieuw bericht via de website van " + naam,
      body:
        "Er is een nieuw bericht verstuurd via het contactformulier op onitmarketing.nl.\n\n" +
        "Naam: " + naam + "\n" +
        "E-mail: " + email + "\n" +
        "Telefoon: " + (telefoon || "niet ingevuld") + "\n\n" +
        "Vraag:\n" + vraag + "\n\n" +
        "Klik op Beantwoorden om direct te reageren."
    });

    var sheet = SpreadsheetApp.getActiveSpreadsheet();
    if (sheet) {
      var blad = sheet.getSheets()[0];
      if (blad.getLastRow() === 0) blad.appendRow(["Datum", "Naam", "E-mail", "Telefoon", "Vraag"]);
      blad.appendRow([new Date(), naam, email, telefoon, vraag]);
    }

    return antwoord({ ok: true });
  } catch (err) {
    return antwoord({ ok: false, fout: String(err) });
  }
}

function schoon(waarde) {
  return String(waarde || "").trim().slice(0, MAX_LENGTE);
}

function antwoord(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Voer deze functie één keer uit in de editor om toestemming te geven en een testmail te sturen. */
function testMail() {
  doPost({ parameter: { naam: "Test", email: ONTVANGER, telefoon: "", vraag: "Dit is een testbericht van het contactformulier." } });
}
