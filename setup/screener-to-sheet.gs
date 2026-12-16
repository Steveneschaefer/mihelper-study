/**
 * Mi-Helper Alpha UX screener -> Google Sheet
 *
 * Setup (about 5 minutes):
 * 1. Create a Google Sheet, e.g. "Alpha UX screener responses". Share it with Casey.
 * 2. In the sheet: Extensions > Apps Script. Delete what's there and paste this whole file. Save.
 * 3. Deploy > New deployment > type "Web app".
 *      Execute as: Me
 *      Who has access: Anyone
 *    Click Deploy, approve the permissions, and copy the web app URL.
 * 4. In the screener page, paste that URL into SUBMIT_URL near the bottom of the file.
 *
 * Each application becomes one row on the "Responses" tab. New questions get new columns automatically.
 */

const SHEET_NAME = 'Responses';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return done_(); // spam trap: real people never fill this field

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    let headers = sh.getLastRow() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    if (!headers.length) {
      headers = ['received_at'];
      sh.getRange(1, 1).setValue('received_at');
    }
    Object.keys(p).forEach(function (k) {
      if (k === 'website' || headers.indexOf(k) !== -1) return;
      headers.push(k);
      sh.getRange(1, headers.length).setValue(k);
    });

    const row = headers.map(function (h) {
      if (h === 'received_at') return new Date();
      const v = String(p[h] == null ? '' : p[h]).slice(0, 2000);
      return /^[=+\-@]/.test(v) ? "'" + v : v; // stop typed text being read as a formula
    });
    sh.appendRow(row);
    return done_();
  } finally {
    lock.releaseLock();
  }
}

function done_() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
