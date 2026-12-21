/* India 7th CPC (7th Pay Commission) helpers — MultiTools Hub by Unique Bengal.
   Pay Matrix first-cell values are the official 7th CPC matrix starting basic pay per Level.
   Later cells rise by about 3% per increment, rounded to the nearest ₹100 (matrix pattern).
   Estimates only — always verify with your office / official orders. */
(function () {
  var LEVELS = [
    ['1', 18000], ['2', 19900], ['3', 21700], ['4', 25500], ['5', 29200], ['6', 35400],
    ['7', 44900], ['8', 47600], ['9', 53100], ['10', 56100], ['11', 67700], ['12', 78800],
    ['13', 118500], ['13A', 131100], ['14', 144200], ['15', 182200], ['16', 205400],
    ['17', 225000], ['18', 250000]
  ];
  function round100(n) { return Math.round(n / 100) * 100; }
  function cells(levelIdx, count) {
    var out = [LEVELS[levelIdx][1]];
    for (var i = 1; i < (count || 40); i++) out.push(round100(out[i - 1] * 1.03));
    return out;
  }
  function basicAt(levelIdx, cellIdx) { return cells(levelIdx, cellIdx + 1)[cellIdx]; }
  function inr(n) {
    n = Math.round(n);
    return '₹' + n.toLocaleString('en-IN');
  }
  /* HRA: X/Y/Z = 27/18/9%, rising to 30/20/10% when DA crosses 25% and 33/22/11% at 50%. */
  function hraRate(daPct, city) {
    var base = { X: 27, Y: 18, Z: 9 }[city] || 9;
    if (daPct >= 50) base += (city === 'X' ? 6 : city === 'Y' ? 4 : 2);
    else if (daPct >= 25) base += (city === 'X' ? 3 : city === 'Y' ? 2 : 1);
    return base;
  }
  /* Transport Allowance base (before DA on TA): higher-TPTA cities vs other places. */
  function taBase(levelNum, higherCity) {
    var lvl = parseFloat(levelNum);
    if (higherCity) return lvl >= 9 ? 7200 : (lvl >= 3 ? 3600 : 1350);
    return lvl >= 9 ? 3600 : (lvl >= 3 ? 1800 : 900);
  }
  function levelOptions(selected) {
    return LEVELS.map(function (l, i) {
      return '<option value="' + i + '"' + (i === selected ? ' selected' : '') + '>Level ' + l[0] + ' (starts ' + inr(l[1]) + ')</option>';
    }).join('');
  }
  function table(rows) {
    return '<table class="table"><tbody>' + rows.map(function (r) {
      return '<tr' + (r[2] ? ' style="font-weight:700"' : '') + '><td>' + r[0] + '</td><td style="text-align:right">' + r[1] + '</td></tr>';
    }).join('') + '</tbody></table>';
  }
  window.CPC = { LEVELS: LEVELS, cells: cells, basicAt: basicAt, inr: inr, hraRate: hraRate, taBase: taBase, levelOptions: levelOptions, table: table, round100: round100 };
})();
/* Auto-fill any Pay Level dropdown on the page */
document.querySelectorAll('select.level-select').forEach(function (s) {
  s.innerHTML = window.CPC.levelOptions(parseInt(s.getAttribute('data-sel') || '5', 10));
});
