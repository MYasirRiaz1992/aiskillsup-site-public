(function () {
  'use strict';

  function parseScore(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Pick 0, 1 or 2.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Pick 0, 1 or 2.');
    }
    var num = Number(text);
    if (isNaN(num)) {
      throw new Error(label + ' is not a number. Pick 0, 1 or 2.');
    }
    if (num !== 0 && num !== 1 && num !== 2) {
      throw new Error(label + ' must be 0, 1 or 2.');
    }
    return num;
  }

  function calcAPGAR(appearanceText, pulseText, grimaceText, activityText, respirationText) {
    var appearance = parseScore(appearanceText, 'Appearance');
    var pulse = parseScore(pulseText, 'Pulse');
    var grimace = parseScore(grimaceText, 'Grimace');
    var activity = parseScore(activityText, 'Activity');
    var respiration = parseScore(respirationText, 'Respiration');
    var total = appearance + pulse + grimace + activity + respiration;
    var meaning;
    if (total >= 7) {
      meaning = 'A score of 7 to 10 is usually a good sign. The baby is coping well.';
    } else if (total >= 4) {
      meaning = 'A score of 4 to 6 means the baby may need some help to breathe or stay warm.';
    } else {
      meaning = 'A score of 0 to 3 means the baby needs urgent help from trained health workers.';
    }
    return { appearance: appearance, pulse: pulse, grimace: grimace, activity: activity, respiration: respiration, total: total, meaning: meaning };
  }

  function resultText(outcome) {
    var lines = [];
    lines.push('APGAR score');
    lines.push('Appearance: ' + outcome.appearance);
    lines.push('Pulse: ' + outcome.pulse);
    lines.push('Grimace: ' + outcome.grimace);
    lines.push('Activity: ' + outcome.activity);
    lines.push('Respiration: ' + outcome.respiration);
    lines.push('Total APGAR score: ' + outcome.total + ' out of 10');
    lines.push(outcome.meaning);
    lines.push('This score is a guide for trained health workers and does not make a diagnosis by itself.');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Appearance', num: outcome.appearance },
      { label: 'Pulse', num: outcome.pulse },
      { label: 'Grimace', num: outcome.grimace },
      { label: 'Activity', num: outcome.activity },
      { label: 'Respiration', num: outcome.respiration }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcAPGAR: calcAPGAR, resultText: resultText, chartRows: chartRows, parseScore: parseScore };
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
      row.setAttribute('class', 'ap-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ap-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ap-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="apgar-score-calculator"]');
    if (!root) { return; }
    var appearanceInput = root.querySelector('#ap-appearance');
    var pulseInput = root.querySelector('#ap-pulse');
    var grimaceInput = root.querySelector('#ap-grimace');
    var activityInput = root.querySelector('#ap-activity');
    var respirationInput = root.querySelector('#ap-respiration');
    var result = root.querySelector('#ap-result');
    var error = root.querySelector('#ap-error');
    var status = root.querySelector('#ap-status');
    var chart = root.querySelector('#ap-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = calcAPGAR(appearanceInput.value, pulseInput.value, grimaceInput.value, activityInput.value, respirationInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = resultText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'APGAR score calculated.';
    }

    function clearAll() {
      appearanceInput.value = '0';
      pulseInput.value = '0';
      grimaceInput.value = '0';
      activityInput.value = '0';
      respirationInput.value = '0';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      appearanceInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ap-calc').addEventListener('click', calcNow);
    root.querySelector('#ap-clear').addEventListener('click', clearAll);
    root.querySelector('#ap-example').addEventListener('click', function () {
      appearanceInput.value = '2';
      pulseInput.value = '2';
      grimaceInput.value = '2';
      activityInput.value = '2';
      respirationInput.value = '2';
      calcNow();
    });
    root.querySelector('#ap-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ap-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'apgar-score-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
