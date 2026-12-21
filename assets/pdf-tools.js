/* MultiTools Hub PDF helpers — everything runs locally in the browser.
   Files are never uploaded to a server. Uses pdf-lib (PDFLib) and pdf.js (pdfjsLib) from CDN. */
(function () {
  function status(msg) { var el = document.getElementById('status'); if (el) el.innerHTML = msg; }
  function result(html) { var el = document.getElementById('result'); if (el) el.innerHTML = html; }
  function fail(e) { console.error(e); status('⚠️ ' + (e && e.message ? e.message : 'Something went wrong. Please check the file and try again.')); }
  function fmtSize(b) { if (b < 1024) return b + ' B'; if (b < 1048576) return (b / 1024).toFixed(1) + ' KB'; return (b / 1048576).toFixed(2) + ' MB'; }
  function download(bytes, name, type) {
    var blob = bytes instanceof Blob ? bytes : new Blob([bytes], { type: type || 'application/pdf' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }
  function baseName(name) { return (name || 'document').replace(/\.[^.]+$/, ''); }
  async function fileBytes(input) {
    if (!input || !input.files || !input.files[0]) throw new Error('Please choose a PDF file first.');
    return new Uint8Array(await input.files[0].arrayBuffer());
  }
  async function loadPdf(input) {
    var bytes = await fileBytes(input);
    try { return await PDFLib.PDFDocument.load(bytes); }
    catch (e) { throw new Error('Could not open this PDF. It may be password-protected or damaged.'); }
  }
  /* Parse "1,3,5-8" into sorted unique 0-based indexes. Empty/all => all pages. */
  function parsePages(str, count) {
    str = (str || '').trim().toLowerCase();
    if (!str || str === 'all') return Array.from({ length: count }, function (_, i) { return i; });
    var out = [];
    str.split(',').forEach(function (part) {
      part = part.trim(); if (!part) return;
      var m = part.match(/^(\d+)\s*-\s*(\d+)$/);
      if (m) { var a = +m[1], b = +m[2]; if (a > b) { var t = a; a = b; b = t; } for (var i = a; i <= b; i++) out.push(i - 1); }
      else if (/^\d+$/.test(part)) out.push(+part - 1);
      else throw new Error('Invalid page list: "' + part + '". Use numbers and ranges like 1,3,5-8.');
    });
    out = out.filter(function (i, idx) { return i >= 0 && i < count && out.indexOf(i) === idx; });
    if (!out.length) throw new Error('No valid pages selected. This PDF has ' + count + ' page(s).');
    return out.sort(function (a, b) { return a - b; });
  }
  /* Parse keeping user order (for organize): "3,1,2" */
  function parseOrder(str, count) {
    var out = [];
    (str || '').split(',').forEach(function (p) { p = p.trim(); if (/^\d+$/.test(p)) out.push(+p - 1); });
    out = out.filter(function (i) { return i >= 0 && i < count; });
    if (!out.length) throw new Error('Enter the new page order, e.g. 3,1,2 for a 3-page PDF.');
    return out;
  }
  async function copyToNew(srcDoc, indexes) {
    var out = await PDFLib.PDFDocument.create();
    var pages = await out.copyPages(srcDoc, indexes);
    pages.forEach(function (p) { out.addPage(p); });
    return out;
  }
  async function pdfjsDoc(input) {
    var bytes = await fileBytes(input);
    if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    try { return await pdfjsLib.getDocument({ data: bytes }).promise; }
    catch (e) { throw new Error('Could not open this PDF. It may be password-protected or damaged.'); }
  }
  window.PDFX = { status: status, result: result, fail: fail, fmtSize: fmtSize, download: download, baseName: baseName, fileBytes: fileBytes, loadPdf: loadPdf, parsePages: parsePages, parseOrder: parseOrder, copyToNew: copyToNew, pdfjsDoc: pdfjsDoc };
})();
