(function () {
  'use strict';

  function parseLines(text) {
    var items = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line !== '') { items.push(line); }
    }
    return items;
  }

  function buildCanvas(partnersText, activitiesText, resourcesText, propositionsText, relationshipsText, channelsText, segmentsText, costsText, revenueText) {
    var sections = [
      { heading: 'Key partners', items: parseLines(partnersText) },
      { heading: 'Key activities', items: parseLines(activitiesText) },
      { heading: 'Key resources', items: parseLines(resourcesText) },
      { heading: 'Value propositions', items: parseLines(propositionsText) },
      { heading: 'Customer relationships', items: parseLines(relationshipsText) },
      { heading: 'Channels', items: parseLines(channelsText) },
      { heading: 'Customer segments', items: parseLines(segmentsText) },
      { heading: 'Cost structure', items: parseLines(costsText) },
      { heading: 'Revenue streams', items: parseLines(revenueText) }
    ];
    var totalItems = 0;
    var i;
    for (i = 0; i < sections.length; i++) {
      totalItems = totalItems + sections[i].items.length;
    }
    if (totalItems === 0) {
      throw new Error('Type at least one item under one of the nine blocks.');
    }
    return { sections: sections, totalItems: totalItems };
  }

  function canvasText(outcome) {
    var lines = [];
    var i;
    var j;
    lines.push('Business Model Canvas');
    for (i = 0; i < outcome.sections.length; i++) {
      lines.push(outcome.sections[i].heading);
      if (outcome.sections[i].items.length === 0) {
        lines.push('  No items added yet.');
      }
      for (j = 0; j < outcome.sections[i].items.length; j++) {
        lines.push('  - ' + outcome.sections[i].items[j]);
      }
    }
    lines.push('Total items: ' + outcome.totalItems);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.sections.length; i++) {
      rows.push({ label: outcome.sections[i].heading, num: outcome.sections[i].items.length });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseLines: parseLines, buildCanvas: buildCanvas, canvasText: canvasText, chartRows: chartRows };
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
      row.setAttribute('class', 'bmc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bmc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bmc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="business-model-canvas-builder"]');
    if (!root) { return; }
    var partners = root.querySelector('#bmc-partners');
    var activities = root.querySelector('#bmc-activities');
    var resources = root.querySelector('#bmc-resources');
    var propositions = root.querySelector('#bmc-propositions');
    var relationships = root.querySelector('#bmc-relationships');
    var channels = root.querySelector('#bmc-channels');
    var segments = root.querySelector('#bmc-segments');
    var costs = root.querySelector('#bmc-costs');
    var revenue = root.querySelector('#bmc-revenue');
    var result = root.querySelector('#bmc-result');
    var error = root.querySelector('#bmc-error');
    var status = root.querySelector('#bmc-status');
    var chart = root.querySelector('#bmc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildCanvas(partners.value, activities.value, resources.value, propositions.value, relationships.value, channels.value, segments.value, costs.value, revenue.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = canvasText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Business model canvas built.';
    }

    function clearAll() {
      partners.value = '';
      activities.value = '';
      resources.value = '';
      propositions.value = '';
      relationships.value = '';
      channels.value = '';
      segments.value = '';
      costs.value = '';
      revenue.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      partners.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bmc-calc').addEventListener('click', calcNow);
    root.querySelector('#bmc-clear').addEventListener('click', clearAll);
    root.querySelector('#bmc-example').addEventListener('click', function () {
      partners.value = 'Local suppliers\nDelivery company';
      activities.value = 'Baking fresh bread daily\nTaking online orders';
      resources.value = 'Bakery oven\nShop on the high street';
      propositions.value = 'Fresh bread every morning\nLow prices for families';
      relationships.value = 'Friendly counter service\nLoyalty card';
      channels.value = 'Shop counter\nWebsite orders';
      segments.value = 'Local families\nNearby offices';
      costs.value = 'Flour and ingredients\nShop rent';
      revenue.value = 'Bread sales\nCake orders';
      calcNow();
    });
    root.querySelector('#bmc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bmc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'business-model-canvas-builder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
