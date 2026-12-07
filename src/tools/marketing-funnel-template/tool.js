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
    if (num < 0) {
      throw new Error(label + ' must not be negative. Type zero or more.');
    }
    return num;
  }

  function parseText(raw, label) {
    if (raw === undefined || raw === null) {
      throw new Error(label + ' is empty. Type some text.');
    }
    var text = String(raw).trim();
    if (text === '') {
      throw new Error(label + ' is empty. Type some text.');
    }
    return text;
  }

  function rateBetween(part, whole) {
    if (whole === 0) { return 0; }
    return part / whole * 100;
  }

  function roundTwo(num) {
    return Math.round(num * 100) / 100;
  }

  function buildFunnel(businessText, awarenessText, interestText, decisionText, actionText) {
    var business = parseText(businessText, 'Business name');
    var awareness = parseNum(awarenessText, 'Awareness');
    var interest = parseNum(interestText, 'Interest');
    var decision = parseNum(decisionText, 'Decision');
    var action = parseNum(actionText, 'Action');
    return {
      business: business,
      awareness: awareness,
      interest: interest,
      decision: decision,
      action: action,
      rateAwarenessToInterest: roundTwo(rateBetween(interest, awareness)),
      rateInterestToDecision: roundTwo(rateBetween(decision, interest)),
      rateDecisionToAction: roundTwo(rateBetween(action, decision)),
      overallRate: roundTwo(rateBetween(action, awareness))
    };
  }

  function funnelText(outcome) {
    var lines = [];
    lines.push('Marketing funnel template');
    lines.push('Business: ' + outcome.business);
    lines.push('Awareness: ' + outcome.awareness);
    lines.push('Interest: ' + outcome.interest);
    lines.push('Decision: ' + outcome.decision);
    lines.push('Action: ' + outcome.action);
    lines.push('Conversion from Awareness to Interest: ' + outcome.rateAwarenessToInterest + '%');
    lines.push('Conversion from Interest to Decision: ' + outcome.rateInterestToDecision + '%');
    lines.push('Conversion from Decision to Action: ' + outcome.rateDecisionToAction + '%');
    lines.push('Overall conversion from Awareness to Action: ' + outcome.overallRate + '%');
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Awareness', num: outcome.awareness },
      { label: 'Interest', num: outcome.interest },
      { label: 'Decision', num: outcome.decision },
      { label: 'Action', num: outcome.action }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildFunnel: buildFunnel, funnelText: funnelText, chartRows: chartRows, parseNum: parseNum };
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
      row.setAttribute('class', 'mf-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'mf-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'mf-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="marketing-funnel-template"]');
    if (!root) { return; }
    var businessInput = root.querySelector('#mf-business');
    var awarenessInput = root.querySelector('#mf-awareness');
    var interestInput = root.querySelector('#mf-interest');
    var decisionInput = root.querySelector('#mf-decision');
    var actionInput = root.querySelector('#mf-action');
    var result = root.querySelector('#mf-result');
    var error = root.querySelector('#mf-error');
    var status = root.querySelector('#mf-status');
    var chart = root.querySelector('#mf-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildFunnel(businessInput.value, awarenessInput.value, interestInput.value, decisionInput.value, actionInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = funnelText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Funnel built.';
    }

    function clearAll() {
      businessInput.value = '';
      awarenessInput.value = '';
      interestInput.value = '';
      decisionInput.value = '';
      actionInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      businessInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#mf-calc').addEventListener('click', calcNow);
    root.querySelector('#mf-clear').addEventListener('click', clearAll);
    root.querySelector('#mf-example').addEventListener('click', function () {
      businessInput.value = 'AISkillsUp';
      awarenessInput.value = '10000';
      interestInput.value = '2000';
      decisionInput.value = '500';
      actionInput.value = '100';
      calcNow();
    });
    root.querySelector('#mf-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#mf-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'marketing-funnel-template-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
