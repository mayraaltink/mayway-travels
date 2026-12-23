/**
 * MAY WAYS – Aanvragen CRM (Google Apps Script)
 *
 * Ontvangt de aanvragen van de website, zet ze als rij in het tabblad met aanvragen
 * en stuurt daarna een mail naar info@may-ways.com.
 *  - Contactformulier      (contactpagina)
 *  - Social media pakket   (formulier onderaan de pakketpagina, met Instagram-veld)
 *
 * Installeren / bijwerken:
 *  1. Open de Google Sheet → Extensies → Apps Script.
 *  2. Vervang alle code door dit bestand en klik op Opslaan.
 *  3. Controleer TABBLAD hieronder: dat moet de naam zijn van het tabblad waar de aanvragen in staan
 *     (dus niet "Dashboard" of "Filteren").
 *  4. Kies bovenin de functie "testMail" en klik op Uitvoeren. Geef toestemming voor het versturen
 *     van mail; je krijgt een voorbeeldmail. (Er komt GEEN rij in de sheet.)
 *  5. Optioneel, eenmalig: voer "inrichten" uit. Dat voegt ontbrekende kolommen (zoals Instagram)
 *     ACHTERAAN toe en zet de Status-keuzelijst. Bestaande kolommen, rijen en tabbladen blijven staan.
 *  6. Implementeren → Implementaties beheren → potloodje → Versie: "Nieuwe versie" → Implementeren.
 *     Zo blijft de /exec-link hetzelfde en hoeft de website niet aangepast te worden.
 *
 * Het script zoekt kolommen op naam in de eerste rij (hoofdletters, spaties en streepjes maken niet uit,
 * en "Email", "E-mail" en "E-mailadres" tellen als dezelfde kolom). Kolommen verschuiven mag dus.
 */

const TABBLAD = 'Aanvragen';
const TOKEN = 'mayways-2026';

// Mail na elke aanvraag. Zet op false als je alleen de mail van de website (Web3Forms) wilt houden.
const MAIL_STUREN = true;
const MAIL_NAAR = 'info@may-ways.com';

const KOLOMMEN = ['Datum', 'Status', 'Bron', 'Categorie', 'Naam', 'Bedrijf', 'E-mail', 'Instagram', 'Onderwerp', 'Bericht', 'Taal', 'Notities'];

// Bron precies zoals in Lijsten (D2/K3) en Dashboard (E18). Oude namen worden hiernaar omgezet.
const BRON_PAKKET = 'Social media pakket';
const BRON_CONTACT = 'Contactformulier';
const BRON_OUD = { 'kennismakingsformulier': BRON_PAKKET, 'pakketformulier': BRON_PAKKET, 'socialmediapakket': BRON_PAKKET,
  'contactformulier': BRON_CONTACT };

// Keuzeknop op de contactpagina (NL en EN) → categorie zoals in Lijsten
const CATEGORIEEN = {
  'socialmediabeheer': 'Social media beheer', 'socialmediamanagement': 'Social media beheer',
  'contentcreatie': 'Content creatie', 'contentcreation': 'Content creatie',
  'samenwerking': 'Samenwerking', 'collaboration': 'Samenwerking',
  'community': 'Community',
  'andersnamelijk': 'Anders', 'anders': 'Anders', 'othernamely': 'Anders', 'other': 'Anders',
};
// Oude websiteversie stuurt "Anders, namelijk: <toelichting>" als één onderwerp
const ANDERS_PREFIX = /^\s*(anders,?\s*namelijk:?|other,?\s*namely:?)\s*/i;
const STATUSSEN = ['Nieuw', 'Contact opgenomen', 'Kennismaking gepland', 'Offerte verstuurd', 'Klant', 'Geen match'];

// Andere namen die als dezelfde kolom tellen (na het weghalen van spaties/streepjes, in kleine letters)
const ALIASSEN = {
  'Datum': ['datum', 'tijdstempel', 'timestamp', 'date', 'ontvangen'],
  'E-mail': ['email', 'emailadres', 'mail'],
  'Naam': ['naam', 'name', 'contactpersoon'],
  'Bedrijf': ['bedrijf', 'bedrijfsnaam', 'company'],
  'Instagram': ['instagram', 'insta', 'instagramaccount'],
  'Onderwerp': ['onderwerp', 'subject'],
  'Bericht': ['bericht', 'message', 'toelichting'],
  'Bron': ['bron', 'formulier', 'source'],
  'Categorie': ['categorie', 'category', 'soort', 'type'],
  'Taal': ['taal', 'language'],
  'Status': ['status'],
  'Notities': ['notities', 'notes', 'opmerkingen'],
};

// ───────────────────────── Ontvangen ─────────────────────────

function doPost(e) {
  let data;
  try {
    data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return antwoord(false, 'geen geldige data');
  }
  if (data.token !== TOKEN) return antwoord(false, 'token');
  if (data.botcheck) return antwoord(true, 'spam'); // spam-val aangevinkt: stil negeren

  const bron = bronNaam(data.bron);
  const keuze = categorieEnOnderwerp(data, bron);

  // Kolommen die niet in dit object staan (zoals Pakket en Content) blijven leeg.
  const aanvraag = {
    'Datum': new Date(),
    'Status': 'Nieuw',
    'Bron': bron,
    'Categorie': keuze.categorie,
    'Naam': data.naam,
    'Bedrijf': data.bedrijf,
    'E-mail': data.email,
    'Instagram': data.instagram,
    'Onderwerp': keuze.onderwerp,
    'Bericht': data.bericht,
    'Taal': data.taal === 'en' ? 'EN' : 'NL',
    'Notities': '',
  };

  // 1. Eerst opslaan in de sheet
  let sheet;
  try {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet = tabblad();
      // Instagram (pakketpagina) moet een eigen kolom hebben: zo nodig achteraan toevoegen
      if (aanvraag['Instagram']) zorgVoorKolommen(sheet, ['Instagram']);
      const kaart = kolomKaart(sheet);
      const rij = new Array(sheet.getLastColumn()).fill('');
      Object.keys(aanvraag).forEach((veld) => {
        if (kaart[veld] !== undefined) rij[kaart[veld]] = veilig(aanvraag[veld]);
      });
      sheet.appendRow(rij);
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    console.error('Opslaan mislukt', err);
    return antwoord(false, String(err));
  }

  // 2. Daarna mailen. Een mislukte mail blokkeert de aanvraag nooit.
  if (MAIL_STUREN) {
    try {
      stuurMail(aanvraag, sheet);
    } catch (err) {
      console.error('Mail mislukt', err);
    }
  }

  return antwoord(true);
}

function bronNaam(bron) {
  return BRON_OUD[normaal(bron)] || bron || '';
}

/**
 * Contactformulier: de gekozen knop wordt de categorie ("Contentcreatie" → "Content creatie").
 * Bij "Anders, namelijk:" wordt de categorie "Anders" en komt de toelichting in Onderwerp.
 * Werkt met de nieuwe website (categorie + onderwerp apart) én de oude (alles in onderwerp).
 */
function categorieEnOnderwerp(data, bron) {
  if (bron === BRON_PAKKET) return { categorie: 'Social media beheer', onderwerp: data.onderwerp || '' };

  let knop = String(data.categorie || '').trim();
  let toelichting = String(data.categorie ? (data.onderwerp || '') : '').trim();

  if (!knop) {
    const oud = String(data.onderwerp || '').trim();
    if (ANDERS_PREFIX.test(oud)) {
      knop = 'Anders';
      toelichting = oud.replace(ANDERS_PREFIX, '');
    } else {
      knop = oud;
    }
  }
  return { categorie: CATEGORIEEN[normaal(knop)] || knop, onderwerp: toelichting };
}

// ───────────────────────── Mail ─────────────────────────

function stuurMail(a, sheet) {
  const naam = a['Naam'] || 'Onbekend';
  const bron = a['Bron'] || 'Website';
  const link = sheet
    ? sheet.getParent().getUrl() + '#gid=' + sheet.getSheetId()
    : SpreadsheetApp.getActiveSpreadsheet().getUrl();

  const velden = [
    ['Categorie', a['Categorie']],
    ['Naam', a['Naam']],
    ['Bedrijf', a['Bedrijf']],
    ['E-mail', a['E-mail']],
    ['Instagram', a['Instagram']],
    ['Onderwerp', a['Onderwerp']],
    ['Bericht', a['Bericht']],
    ['Taal', a['Taal']],
  ];
  const tekst = (v) => (v === undefined || v === null || String(v).trim() === '' ? '-' : String(v));

  const body =
    'Nieuwe aanvraag via ' + bron + '\n\n' +
    velden.map(([k, v]) => k + ': ' + tekst(v)).join('\n') +
    '\n\nBekijk in de sheet: ' + link;

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;font-size:14px;color:#111">' +
    '<p style="margin:0 0 12px">Nieuwe aanvraag via <b>' + html(bron) + '</b></p>' +
    '<table cellpadding="6" style="border-collapse:collapse">' +
    velden.map(([k, v]) =>
      '<tr><td style="vertical-align:top;color:#0F7C82;font-weight:bold;white-space:nowrap">' + k + '</td>' +
      '<td style="white-space:pre-wrap">' + html(tekst(v)) + '</td></tr>'
    ).join('') +
    '</table>' +
    '<p style="margin:16px 0 0"><a href="' + link + '" style="color:#0F7C82">Bekijk in de sheet</a></p>' +
    '</div>';

  const mail = {
    to: MAIL_NAAR,
    subject: 'Nieuwe aanvraag: ' + naam + ' (' + bron + ')',
    body: body,
    htmlBody: htmlBody,
    name: 'MAY WAYS website',
  };
  const email = String(a['E-mail'] || '').trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) mail.replyTo = email;

  MailApp.sendEmail(mail);
}

/** Handmatig uitvoeren: stuurt een voorbeeldmail naar MAIL_NAAR. Zet niets in de sheet. */
function testMail() {
  let sheet = null;
  try { sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABBLAD); } catch (e) {}
  stuurMail({
    'Bron': BRON_PAKKET,
    'Categorie': 'Social media beheer',
    'Naam': 'Test Persoon',
    'Bedrijf': 'Voorbeeld Surfschool',
    'E-mail': MAIL_NAAR,
    'Instagram': '@voorbeeldsurfschool',
    'Onderwerp': 'Gratis kennismaking social media',
    'Bericht': 'Dit is een testmail vanuit het Apps Script.\nBeantwoorden gaat naar het e-mailadres van de aanvrager.',
    'Taal': 'NL',
  }, sheet);
}

// ───────────────────────── Sheet ─────────────────────────

/**
 * Optioneel, eenmalig uitvoeren. Veilig voor bestaande data en voor Dashboard/Filteren:
 * - ontbrekende kolommen worden ACHTERAAN toegevoegd (niets schuift op)
 * - bestaande kopjes, rijen, tabbladen en opmaakregels blijven staan
 */
function inrichten() {
  const sheet = tabblad();
  zorgVoorKolommen(sheet, KOLOMMEN);
  sheet.setFrozenRows(Math.max(sheet.getFrozenRows(), 1));

  const kaart = kolomKaart(sheet);
  const max = sheet.getMaxRows() - 1;
  const bereik = (veld) => sheet.getRange(2, kaart[veld] + 1, max);

  bereik('Datum').setNumberFormat('dd-mm-yyyy hh:mm');
  // Keuzelijst alleen zetten als er nog geen is (bestaande lijsten uit "Lijsten" blijven staan)
  if (!sheet.getRange(2, kaart['Status'] + 1).getDataValidation()) {
    bereik('Status').setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(STATUSSEN, true).setAllowInvalid(true).build()
    );
  }
  bereik('Bericht').setWrap(true);

  // Kleur per status: alleen toevoegen, bestaande opmaakregels blijven staan
  const kleuren = { 'Nieuw': '#FDE68A', 'Contact opgenomen': '#BFDBFE', 'Kennismaking gepland': '#C7D2FE',
    'Offerte verstuurd': '#FBCFE8', 'Klant': '#BBF7D0', 'Geen match': '#E5E7EB' };
  const statusBereik = bereik('Status');
  const regels = sheet.getConditionalFormatRules();
  const statusKolom = statusBereik.getColumn();
  const alAanwezig = regels.some((r) => r.getRanges().some((rg) => rg.getColumn() === statusKolom));
  if (!alAanwezig) {
    Object.keys(kleuren).forEach((s) => regels.push(
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(s).setBackground(kleuren[s]).setRanges([statusBereik]).build()
    ));
    sheet.setConditionalFormatRules(regels);
  }
}

function tabblad() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(TABBLAD);
  if (!sheet) {
    sheet = ss.insertSheet(TABBLAD);
    sheet.getRange(1, 1, 1, KOLOMMEN.length).setValues([KOLOMMEN])
      .setFontWeight('bold').setBackground('#0F7C82').setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Voegt kolommen die nog niet bestaan achteraan toe, in de stijl van de bestaande kopjes. */
function zorgVoorKolommen(sheet, velden) {
  const kaart = kolomKaart(sheet);
  const ontbrekend = velden.filter((v) => kaart[v] === undefined);
  if (!ontbrekend.length) return;
  const laatste = sheet.getLastColumn(); // 0 als de kopregel nog leeg is
  if (sheet.getMaxColumns() < laatste + ontbrekend.length) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), laatste + ontbrekend.length - sheet.getMaxColumns());
  }
  if (laatste > 0) {
    sheet.getRange(1, laatste).copyFormatToRange(sheet, laatste + 1, laatste + ontbrekend.length, 1, 1);
  }
  sheet.getRange(1, laatste + 1, 1, ontbrekend.length).setValues([ontbrekend]);
}

/** { 'E-mail': 5, ... } = kolomindex (0-based) per veld, gevonden op kopnaam of alias. */
function kolomKaart(sheet) {
  const laatste = sheet.getLastColumn();
  if (laatste < 1) return {};
  const kop = sheet.getRange(1, 1, 1, laatste).getValues()[0].map(normaal);
  const kaart = {};
  KOLOMMEN.forEach((veld) => {
    const namen = [normaal(veld)].concat(ALIASSEN[veld] || []);
    const i = kop.findIndex((k) => namen.indexOf(k) !== -1);
    if (i !== -1) kaart[veld] = i;
  });
  return kaart;
}

function normaal(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

// Tekst die met = + - @ begint niet als formule laten uitvoeren
function veilig(v) {
  if (v === undefined || v === null) return '';
  if (v instanceof Date) return v;
  const s = String(v).slice(0, 5000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function html(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function antwoord(ok, info) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok, info: info || '' }))
    .setMimeType(ContentService.MimeType.JSON);
}
