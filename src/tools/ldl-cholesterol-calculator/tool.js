(function () {
  'use strict';

  function parseNum(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type a number.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type a number.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Type a number.');
    }
    if (num <= 0) {
      throw new Error(label + ' must be above 0. Type a number above 0.');
    }
    return num;
  }

  function ldlCategory(ldl) {
    if (ldl < 100) { return 'optimal'; }
    if (ldl < 130) { return 'near optimal'; }
    if (ldl < 160) { return 'borderline high'; }
    if (ldl < 190) { return 'high'; }
    return 'very high';
  }

  function calcLDL(totalText, hdlText, tgText) {
    var total = parseNum(totalText, 'Total cholesterol in mg per dL');
    var hdl = parseNum(hdlText, 'HDL cholesterol in mg per dL');
    var tg = parseNum(tgText, 'Triglycerides in mg per dL');
    var ldl = Math.round((total - hdl - tg / 5) * 10) / 10;
    if (ldl <= 0) {
      throw new Error('The numbers give an LDL of 0 or below. Check your inputs.');
    }
    return { total: total, hdl: hdl, tg: tg, ldl: ldl, category: ldlCategory(ldl) };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('LDL cholesterol (Friedewald formula)');
    lines.push('Total cholesterol: ' + outcome.total + ' mg per dL');
    lines.push('HDL cholesterol: ' + outcome.hdl + ' mg per dL');
    lines.push('Triglycerides: ' + outcome.tg + ' mg per dL');
    lines.push('LDL cholesterol: ' + outcome.ldl + ' mg per dL');
    lines.push('LDL range: ' + outcome.category);
    if (outcome.tg >= 400) {
      lines.push('Your triglycerides are 400 mg per dL or higher, so the Friedewald formula is less accurate for you. Ask your doctor for a direct LDL test.');
    } else {
      lines.push('The Friedewald formula is less accurate when triglycerides are very high.');
    }
    lines.push('This is an estimate for general information only. It is not medical advice. Talk to a doctor for personal health decisions.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'LDL cholesterol mg per dL', num: outcome.ldl },
      { label: 'HDL cholesterol mg per dL', num: outcome.hdl },
      { label: 'Total cholesterol mg per dL', num: outcome.total }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcLDL: calcLDL, resultText: resultText, chartRows: chartRows, parseNum: parseNum };
  }

  if (typeof document === 'undefined') { return; }

  function copyText(text, statusEl, doneMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = doneMessage;
      }, function () {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      });
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        statusEl.textContent = doneMessage;
      } catch (e) {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      }
      document.body.removeChild(area);
    }
  }

  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'text/plain' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderChart(chartEl, outcome) {
    var rows = chartRows(outcome);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'ld-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ld-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ld-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="ldl-cholesterol-calculator"]');
    if (!root) { return; }
    var totalInput = root.querySelector('#ld-total');
    var hdlInput = root.querySelector('#ld-hdl');
    var tgInput = root.querySelector('#ld-tg');
    var result = root.querySelector('#ld-result');
    var error = root.querySelector('#ld-error');
    var status = root.querySelector('#ld-status');
    var chart = root.querySelector('#ld-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcLDL(totalInput.value, hdlInput.value, tgInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'LDL calculated.';
    }

    function clearAll() {
      totalInput.value = '';
      hdlInput.value = '';
      tgInput.value = '';
      totalInput.focus();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); return; }
      if (event.key === 'Enter') { calcNow(); }
    });

    root.querySelector('#ld-calc').addEventListener('click', calcNow);
    root.querySelector('#ld-clear').addEventListener('click', clearAll);
    root.querySelector('#ld-example').addEventListener('click', function () {
      totalInput.value = '200';
      hdlInput.value = '50';
      tgInput.value = '150';
      calcNow();
    });
    root.querySelector('#ld-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ld-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'ldl-cholesterol-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
