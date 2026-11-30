// Content Plan 2027 – GKM. API Apps Script untuk halaman yang di-host di Vercel.
var SHEET_ID = '1YYqNw1g6UCR75phrlkJJS8CyBpu4pyeQFtnt4zIMsac';
var BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

// Token rahasia: ganti dengan teks acak panjang (minimal 20 karakter). Token yang sama dimasukkan di halaman web saat pertama dibuka.
var TOKEN = 'GANTI-DENGAN-TOKEN-ACAK-PANJANG';

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doGet() { return json_({ ok: true, info: 'Content Plan 2027 API' }); }
function doPost(e) {
  try {
    var b = JSON.parse(e.postData.contents);
    if (TOKEN.indexOf('GANTI') === 0) return json_({ error: 'TOKEN di Code.gs belum diganti' });
    if (b.token !== TOKEN) return json_({ error: 'unauthorized' });
    return json_({ data: api(b.tool, b.input) });
  } catch (err) { return json_({ error: String(err.message || err) }); }
}

function allowed_(n) {
  return BULAN.indexOf(n) >= 0 || (n.indexOf('Tracking ') === 0 && BULAN.indexOf(n.slice(9)) >= 0) || n === 'Referensi';
}
function colNum_(s) { var n = 0; for (var i = 0; i < s.length; i++) n = n * 26 + s.charCodeAt(i) - 64; return n; }
function parse_(r) {
  var m = /^'([^']+)'!([A-Z]+)(\d*)(?::([A-Z]+)(\d*))?$/.exec(String(r));
  if (!m) throw new Error('Range tidak valid: ' + r);
  if (!allowed_(m[1])) throw new Error('Sheet tidak diizinkan: ' + m[1]);
  var r1 = m[3] ? +m[3] : 1;
  var r2 = m[5] ? +m[5] : (m[4] ? null : (m[3] ? +m[3] : null));
  return { name: m[1], c1: colNum_(m[2]), r1: r1, c2: colNum_(m[4] || m[2]), r2: r2 };
}
function ss_() { return SpreadsheetApp.openById(SHEET_ID); }
function sheet_(name) {
  var sh = ss_().getSheetByName(name);
  if (!sh) throw new Error('Sheet "' + name + '" tidak ditemukan');
  return sh;
}
function rect_(p, vals) {
  var rows = vals ? vals.length : (p.r2 || p.r1) - p.r1 + 1;
  return rows;
}

// Dipanggil dari halaman lewat google.script.run.api(tool, input)
function api(tool, input) {
  input = input || {};
  var write = tool !== 'get_values';
  var lock = null;
  if (write) { lock = LockService.getScriptLock(); lock.waitLock(20000); }
  try {
    if (tool === 'get_values') {
      var p = parse_(input.range), sh = sheet_(p.name), last = sh.getLastRow();
      var r2 = p.r2 == null ? last : Math.min(p.r2, last);
      if (r2 < p.r1) return { values: [] };
      var tz = ss_().getSpreadsheetTimeZone();
      var vals = sh.getRange(p.r1, p.c1, r2 - p.r1 + 1, p.c2 - p.c1 + 1).getValues();
      return { values: vals.map(function (row) { return row.map(function (v) { return v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd') : v; }); }) };
    }
    if (tool === 'update_values') {
      var p2 = parse_(input.range), sh2 = sheet_(p2.name), v = input.values;
      if (!Array.isArray(v) || !v.length) throw new Error('Data kosong');
      var cols = Math.max.apply(null, v.map(function (r) { return r.length; }));
      sh2.getRange(p2.r1, p2.c1, v.length, cols).setValues(v.map(function (r) { r = r.slice(); while (r.length < cols) r.push(''); return r; }));
      return { ok: true };
    }
    if (tool === 'append_values') {
      var p3 = parse_(input.range), sh3 = sheet_(p3.name);
      (input.values || []).forEach(function (r) { sh3.appendRow(r); });
      return { ok: true };
    }
    if (tool === 'batch_clear_values') {
      (input.ranges || []).forEach(function (rg) {
        var q = parse_(rg);
        sheet_(q.name).getRange(q.r1, q.c1, (q.r2 || q.r1) - q.r1 + 1, q.c2 - q.c1 + 1).clearContent();
      });
      return { ok: true };
    }
    if (tool === 'update_spreadsheet') {
      var rq = input.requests;
      var okReq = Array.isArray(rq) && rq.length === 1 && rq[0].addSheet && rq[0].addSheet.properties && rq[0].addSheet.properties.title === 'Referensi';
      if (!okReq) throw new Error('Hanya pembuatan sheet "Referensi" yang diizinkan');
      if (!ss_().getSheetByName('Referensi')) ss_().insertSheet('Referensi');
      return { ok: true };
    }
    throw new Error('Tool tidak dikenal: ' + tool);
  } finally {
    if (lock) lock.releaseLock();
  }
}
