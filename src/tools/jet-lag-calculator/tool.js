(function () {
  'use strict';

  function round2(num) {
    return Math.round(num * 100) / 100;
  }

  function parsePositiveNum(text, label) {
    var num = parseFloat(String(text || '').trim());
    if (String(text || '').trim() === '' || isNaN(num) || num <= 0) {
      throw new Error('Type a number above zero for ' + label + '.');
    }
    return num;
  }

  function calculateJetLag(zonesText, direction) {
    var zones = parsePositiveNum(zonesText, 'time zones crossed');
    var dir = direction === 'west' ? 'west' : 'east';
    var days = round2(zones * 1);
    return { zones: zones, direction: dir, days: days };
  }

  function jetLagText(zonesText, direction) {
    var outcome = calculateJetLag(zonesText, direction);
    var lines = [];
    lines.push('Time zones crossed: ' + outcome.zones + ' (' + outcome.direction + ').');
    lines.push('Estimated recovery time: about ' + outcome.days + ' days, at 1 day per time zone.');
    lines.push('This is a rough guide only. Real recovery varies from person to person.');
    return lines.join('\n');
  }


  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateJetLag: calculateJetLag, jetLagText: jetLagText };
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

  function renderChart(chartEl, rows) {
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'jl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'jl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'jl-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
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
    var root = document.querySelector('[data-tool-shell="jet-lag-calculator"]');
    if (!root) { return; }
    var zonesInput = root.querySelector('#jl-zones');
    var directionInput = root.querySelector('#jl-direction');
    var result = root.querySelector('#jl-result');
    var error = root.querySelector('#jl-error');
    var status = root.querySelector('#jl-status');
    var chart = root.querySelector('#jl-chart');
    if (!zonesInput || !directionInput || !result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calculateJetLag(zonesInput.value, directionInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = jetLagText(zonesInput.value, directionInput.value);
      renderChart(chart, [
        { label: 'Time zones crossed', num: outcome.zones, max: 12 },
        { label: 'Recovery days', num: outcome.days, max: 12 }
      ]);
      status.textContent = 'Recovery estimate ready.';
    }

    function clearAll() {
      zonesInput.value = '';
      directionInput.value = 'east';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      zonesInput.focus();
    }

    zonesInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#jl-calc').addEventListener('click', calcNow);
    root.querySelector('#jl-clear').addEventListener('click', clearAll);
    root.querySelector('#jl-example').addEventListener('click', function () {
      zonesInput.value = '6';
      directionInput.value = 'east';
      calcNow();
    });
    root.querySelector('#jl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#jl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'jet-lag-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
