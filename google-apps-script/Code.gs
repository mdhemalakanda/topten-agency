/**
 * TopTen Agency — lead collection backend (Google Apps Script).
 * Free forever: Google Sheets database + MailApp notifications. No paid services.
 *
 * SETUP (container-bound, simplest): see google-apps-script/README.md.
 * Short version: open your Google Sheet → Extensions → Apps Script → paste this
 * file → set CONFIG.NOTIFY_EMAIL → Deploy → New deployment → Web app,
 * "Execute as: Me", "Who has access: Anyone" → copy the URL into
 * assets/js/site-content.js → contact.leadEndpoint.
 */

var CONFIG = {
  SHEET_NAME: 'Leads',
  SPREADSHEET_ID: '1l8h3z76DAzE3iaf8ByBAbarz0tdArowKHkECVQzS-kg',   // the TopTen Leads sheet created for this deployment
  NOTIFY_EMAIL: '',     // ⚠ set your email address to receive notifications; empty = notifications off
  ENABLE_EMAIL: true,   // master switch for email notifications
  TIMEZONE: 'Asia/Dhaka'
};

var COLUMNS = [
  'Submission Date', 'Lead ID', 'Name', 'Company', 'Email', 'Phone / WhatsApp',
  'Requested Service', 'Budget Selection', 'Custom Budget', 'Project Description',
  'Website URL', 'Referrer URL', 'UTM Source', 'UTM Medium', 'UTM Campaign', 'Lead Status'
];

/** Web app entry point — the form POSTs here (urlencoded). */
function doPost(e) {
  var p = (e && e.parameter) ? e.parameter : {};

  // Honeypot: humans never see or fill this field. Bots do — drop silently
  // and answer success so bots do not adapt. Nothing is saved.
  if (String(p.website || '').replace(/\s/g, '') !== '') {
    return htmlResponse({ ok: true, leadId: '' });
  }

  var errors = validate(p);
  if (errors.length) return htmlResponse({ ok: false, errors: errors });

  try {
    var ss = CONFIG.SPREADSHEET_ID
      ? SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID)
      : SpreadsheetApp.getActiveSpreadsheet();
    var sheet = getOrCreateSheet(ss);

    var leadId = makeLeadId();
    var row = [
      serverTimestamp(),          // Submission Date (server clock, never the client's)
      leadId,                     // Lead ID (unique per submission)
      clean(p.name, 80),
      clean(p.company, 120),      // optional — may be empty
      clean(p.email, 120),
      clean(p.phone, 24),
      clean(p.service, 80),
      clean(p.budget, 40),        // optional — may be empty
      clean(p.customBudget, 12),  // only when Budget Selection = "Custom Budget"
      clean(p.message, 3000),
      clean(p.pageUrl, 500),      // page the form was submitted from
      clean(p.referrer, 500),
      clean(p.utmSource, 120),
      clean(p.utmMedium, 120),
      clean(p.utmCampaign, 120),
      'New'                       // default Lead Status
    ];
    sheet.appendRow(row);         // append only — existing leads are never touched

    var emailStatus = 'not-configured';
    if (CONFIG.ENABLE_EMAIL && CONFIG.NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail(CONFIG.NOTIFY_EMAIL, emailSubject(leadId, p), emailBody(leadId, p), { name: 'TopTen Website' });
        emailStatus = 'sent';
      } catch (mailErr) {
        // notification failure must never lose a saved lead
        emailStatus = 'failed: ' + mailErr;
      }
    }
    return htmlResponse({ ok: true, leadId: leadId });
  } catch (err) {
    return htmlResponse({ ok: false, errors: [String(err)] });
  }
}

/** Health check for the browser test: GET the web app URL. */
function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, service: 'topten-lead-backend' }))
    .setMimeType(ContentService.MimeType.JSON);
}

/* ── validation (server side — mirrors, never trusts, the client) ── */
function validate(p) {
  var errors = [];
  p = p || {};
  var name = String(p.name || '').trim();
  if (name.length < 2 || name.length > 80) errors.push('name');

  var email = String(p.email || '').trim();
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push('email');

  var phone = String(p.phone || '').trim();
  var digits = (phone.match(/\d/g) || []).length;
  if (digits < 7 || digits > 15 || !/^[+()\d\s.\-]+$/.test(phone)) errors.push('phone');

  var service = String(p.service || '').trim();
  if (!service || service.length > 80) errors.push('service');

  var message = String(p.message || '').trim();
  if (message.length < 10 || message.length > 3000) errors.push('message');

  if (String(p.budget || '') === 'Custom Budget') {
    var cb = digitsOnly(p.customBudget);
    if (!cb || cb.length < 3 || cb.length > 12) errors.push('customBudget');
  } else if (String(p.customBudget || '').trim() !== '') {
    errors.push('customBudget'); // custom amount sent without Custom Budget selected
  }
  return errors;
}

/* Bengali digits (০১২৩৪৫৬৭৮৯) and Latin digits both count as digits. */
function digitsOnly(value) {
  var map = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
  return String(value == null ? '' : value).replace(/./g, function (ch) {
    return map[ch] || (/\d/.test(ch) ? ch : '');
  });
}

/* ── sanitising: trim, collapse whitespace, length cap, formula guard ── */
function clean(value, maxLen) {
  var s = String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, maxLen || 500);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
  return s;
}

/* Sheet is created on first lead and header-checked afterwards. */
function getOrCreateSheet(ss) {
  var sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
    return sheet;
  }
  if (sheet.getLastColumn() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
    return sheet;
  }
  var header = sheet.getRange(1, 1, 1, COLUMNS.length).getValues()[0];
  for (var i = 0; i < COLUMNS.length; i++) {
    if (header[i] !== COLUMNS[i]) {
      throw new Error('Sheet header mismatch at column ' + (i + 1) + ': expected "' + COLUMNS[i] + '", found "' + header[i] + '"');
    }
  }
  return sheet;
}

function makeLeadId() {
  return 'TT-' + Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'yyyyMMdd-HHmmss') + '-' +
    Math.random().toString(36).slice(2, 6).toUpperCase();
}

function serverTimestamp() {
  return Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'yyyy-MM-dd HH:mm:ss') + ' (' + CONFIG.TIMEZONE + ')';
}

/* ── optional owner notification ── */
function emailSubject(leadId, p) {
  return 'New lead ' + leadId + ' — ' + clean(p.service, 80) + ' — ' + clean(p.name, 60);
}

function emailBody(leadId, p) {
  var rows = [
    ['Lead ID', leadId],
    ['Submitted', serverTimestamp()],
    ['Name', p.name],
    ['Company', p.company],
    ['Email', p.email],
    ['Phone / WhatsApp', p.phone],
    ['Requested Service', p.service],
    ['Budget Selection', p.budget],
    ['Custom Budget', p.customBudget],
    ['Page URL', p.pageUrl],
    ['Referrer', p.referrer],
    ['UTM', [p.utmSource, p.utmMedium, p.utmCampaign].filter(String).join(' / ')],
    ['Project Description', p.message]
  ];
  var html = '<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto">';
  html += '<h2 style="color:#0E5A43;font-size:20px">New project inquiry — ' + esc(leadId) + '</h2>';
  html += '<table cellpadding="8" style="border-collapse:collapse;width:100%;font-size:14px">';
  rows.forEach(function (r) {
    var v = esc(r[1] == null ? '' : String(r[1])) || '<span style="color:#999">—</span>';
    html += '<tr>' +
      '<td style="border:1px solid #ddd;background:#F7F5F0;font-weight:bold;width:180px;vertical-align:top">' + esc(r[0]) + '</td>' +
      '<td style="border:1px solid #ddd;vertical-align:top">' + v + '</td></tr>';
  });
  html += '</table>';
  html += '<p style="color:#888;font-size:12px;margin-top:14px">Automated message from the TopTen website lead form. Configure or disable these emails in Code.gs → CONFIG.</p>';
  html += '</div>';
  return html;
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

/* Confirmation page: rendered inside the hidden iframe after the POST;
 * it posts the result to the parent window so the site can confirm storage. */
function htmlResponse(obj) {
  var payload = {
    type: 'topten-lead',
    ok: !!obj.ok,
    leadId: String(obj.leadId || ''),
    errors: obj.errors || []
  };
  return HtmlService.createHtmlOutput(
    '<!DOCTYPE html><html><body><scr' + 'ipt>parent.postMessage(' + JSON.stringify(payload) + ', "*");</scr' + 'ipt></body></html>'
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
