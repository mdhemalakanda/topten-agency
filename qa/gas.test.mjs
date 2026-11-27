#!/usr/bin/env node
/* Node tests for the Apps Script backend (google-apps-script/Code.gs).
 * Runs doPost against mocked GAS services — no Google account needed.
 * Usage: node qa/gas.test.mjs   → exits 1 on failure.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = fs.readFileSync(path.join(root, 'google-apps-script/Code.gs'), 'utf8');

/* ── GAS mock environment ─────────────────────────────────────── */
function makeEnv(opts = {}) {
  const rows = [];          // every appended row, including the header
  const sentEmails = [];
  const sheet = {
    _name: null,
    appendRow(r) { rows.push([...r]); },
    getLastColumn() { return rows.length ? rows[0].length : 0; },
    getRange(r, c, nr, nc) {
      return {
        setFontWeight() { return this; },
        getValues() { return [rows[r - 1] ? [...rows[r - 1]] : []]; }
      };
    },
    setFrozenRows() {}
  };
  const spreadsheet = {
    getSheetByName(n) { return (sheet._name === n) ? sheet : null; },
    insertSheet(n) { sheet._name = n; return sheet; }
  };
  const sandbox = {
    SpreadsheetApp: {
      getActiveSpreadsheet: () => spreadsheet,
      openById: () => { if (opts.openByIdThrows) throw new Error('openById failed'); return spreadsheet; }
    },
    MailApp: {
      sendEmail(to, subject) {
        if (opts.mailThrows) throw new Error('quota exceeded');
        sentEmails.push({ to, subject });
      }
    },
    HtmlService: {
      XFrameOptionsMode: { ALLOWALL: 'ALLOWALL' },
      createHtmlOutput(html) { return { _html: html, setXFrameOptionsMode() { return this; } }; }
    },
    ContentService: {
      MimeType: { JSON: 'JSON' },
      createTextOutput(t) { return { _text: t, setMimeType() { return this; } }; }
    },
    Utilities: {
      formatDate(date, tz, fmt) {
        const p = (n, w = 2) => String(n).padStart(w, '0');
        return '' + date.getFullYear() + p(date.getMonth() + 1) + p(date.getDate()) + '-' + p(date.getHours()) + p(date.getMinutes()) + p(date.getSeconds());
      }
    },
    console
  };
  vm.runInContext(src, vm.createContext(sandbox), { filename: 'Code.gs' });
  const dataRows = () => rows.filter(r => String(r[1] || '').startsWith('TT-'));
  return {
    dataRows,
    sentEmails,
    doPost(params) {
      const res = sandbox.doPost({ parameter: params, postData: { type: 'application/x-www-form-urlencoded' } });
      const html = (res && res._html) || '';
      const m = html.match(/parent\.postMessage\((\{.*\})\, "\*"\)/s);
      return m ? JSON.parse(m[1].replace(/“|”/g, '"')) : { parseFail: true, html };
    }
  };
}

/* ── assertions ───────────────────────────────────────────────── */
let passed = 0, failed = 0;
const ok = (cond, name) => { if (cond) { passed++; console.log('  ok   ' + name); } else { failed++; console.log('  FAIL ' + name); } };

const BASE = {
  name: 'রহিম উদ্দিন',
  email: 'rahim@example.com',
  phone: '+880 1712 345678',
  service: 'প্রফেশনাল বিজনেস ওয়েবসাইট',
  message: 'আমাদের দোকানের জন্য একটি ওয়েবসাইট দরকার, খুঁটিনাটি পরে জানাব।'
};

console.log('gas backend tests:');
{
  const env = makeEnv();
  const r1 = env.doPost({ ...BASE, budget: '৳৫,০০০', pageUrl: 'https://x/contact.html', referrer: 'https://google.com/', utmSource: 'fb', utmMedium: 'cpc', utmCampaign: 'launch' });
  ok(r1.ok === true && !!r1.leadId, 't1 valid submission → ok with Lead ID');
  const d = env.dataRows();
  ok(d.length === 1, 't1 exactly one data row appended (plus auto header)');
  ok(d[0][15] === 'New', 't1 default Lead Status = New');
  ok(d[0][1].startsWith('TT-'), 't1 Lead ID prefix');
  ok(d[0][2] === 'রহিম উদ্দিন', 't1 Bengali name intact');
  ok(d[0][7] === '৳৫,০০০', 't1 budget ৳৫,০০০ saved');
  ok(d[0][10] === 'https://x/contact.html', 't1 page URL captured');
  ok(d[0][12] === 'fb' && d[0][13] === 'cpc' && d[0][14] === 'launch', 't1 UTM trio captured');
  const r2 = env.doPost({ ...BASE, name: 'করিম আলী', budget: '৳১৫,০০০' });
  ok(r2.ok === true && env.dataRows().length === 2, 't2 second row appended (no overwrite)');
  ok(env.dataRows()[0][2] === 'রহিম উদ্দিন', 't2 first lead intact');
  ok(env.dataRows()[1][7] === '৳১৫,০০০', 't2 budget ৳১৫,০০০ saved');
  ok(env.dataRows()[0][1] !== env.dataRows()[1][1], 't2 Lead IDs unique');
  const r3 = env.doPost({ ...BASE, name: 'জসিম', budget: '৳৩০,০০০' });
  ok(r3.ok === true && env.dataRows()[2][7] === '৳৩০,০০০', 't3 budget ৳৩০,০০০ saved');
}
{
  const env = makeEnv();
  const r = env.doPost({ ...BASE, budget: 'Custom Budget', customBudget: '২৫,০০০' });
  ok(r.ok === true, 't5 custom budget accepted');
  ok(env.dataRows()[0][8] === '২৫,০০০', 't5 custom amount saved');
  const rBad = env.doPost({ ...BASE, budget: 'Custom Budget', customBudget: 'abc' });
  ok(rBad.ok === false && rBad.errors.includes('customBudget'), 't5 non-numeric custom rejected');
  const rEmpty = env.doPost({ ...BASE, budget: 'Custom Budget', customBudget: '' });
  ok(rEmpty.ok === false, 't5 empty custom rejected when Custom selected');
  const rMissing = env.doPost({ ...BASE, budget: '৳৫,০০০', customBudget: '999' });
  ok(rMissing.ok === false && rMissing.errors.includes('customBudget'), 't5 custom sent without Custom Budget rejected');
}
{
  const env = makeEnv();
  const r = env.doPost({ ...BASE, email: 'not-an-email' });
  ok(r.ok === false && r.errors.includes('email'), 't6 invalid email rejected, nothing saved');
  ok(env.dataRows().length === 0, 't6 nothing saved on validation failure');
}
{
  const env = makeEnv();
  const r = env.doPost({ email: 'a@b.co', phone: '01712345678', service: 'x', message: 'long enough message here' });
  ok(r.ok === false && r.errors.includes('name'), 't7 missing name rejected');
  const r2 = env.doPost({ ...BASE, service: '', message: '' });
  ok(r2.ok === false && r2.errors.includes('service') && r2.errors.includes('message'), 't7 missing service+message rejected');
}
{
  const env = makeEnv();
  const r = env.doPost({ ...BASE, company: '' });
  ok(r.ok === true, 't8 empty optional company accepted');
  ok(env.dataRows()[0][3] === '', 't8 company column empty, row intact');
}
{
  const env = makeEnv();
  env.doPost({ ...BASE, name: 'বাংলা টেস্ট নাম', message: 'বাংলা বর্ণনা — সব ঠিকঠাক সংরক্ষণ করা উচিত।' });
  ok(env.dataRows()[0][2] === 'বাংলা টেস্ট নাম', 't9 Bengali preserved');
  ok(env.dataRows()[0][9].includes('সংরক্ষণ'), 't9 Bengali description preserved');
}
{
  const env = makeEnv();
  const r = env.doPost({ ...BASE, website: 'http://spam.example', company: 'SEOnator' });
  ok(r.ok === true, 't10 honeypot answers success (bot trap)');
  ok(env.dataRows().length === 0, 't10 honeypot lead NOT saved');
}
{
  const env = makeEnv();
  env.doPost({ ...BASE, name: '=SUM(A1:A9)', message: 'normal message that is long enough' });
  ok(String(env.dataRows()[0][2]).startsWith("'"), 't12 formula injection neutralised');
}
{
  const env = makeEnv({ mailThrows: true });
  const r = env.doPost({ ...BASE, budget: '৳৩০,০০০' });
  ok(r.ok === true && env.dataRows().length === 1, 't13 email failure does not lose the lead');
}
{
  const env = makeEnv();
  env.doPost({ ...BASE, budget: '৳১৫,০০০' });
  ok(env.sentEmails.length === 0, 't14 email not-configured → skipped silently');
}

console.log(failed ? `\nFAILED: ${failed}` : `\nALL PASS (${passed} assertions)`);
process.exit(failed ? 1 : 0);
