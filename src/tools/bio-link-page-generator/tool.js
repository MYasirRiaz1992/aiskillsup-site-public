(function () {
  'use strict';

  function wordCount(text) {
    var raw = String(text || '').trim();
    if (raw === '') { return 0; }
    return raw.split(/\s+/).length;
  }

  function bioPageText(page) {
    var lines = [];
    var i;
    lines.push(page.name);
    lines.push(page.bio);
    lines.push('Links:');
    for (i = 0; i < page.links.length; i++) {
      lines.push(page.links[i].label + ': ' + page.links[i].url);
    }
    return lines.join('\n');
  }

  function buildBioPage(nameText, bioText, linksText) {
    var name = String(nameText || '').trim();
    var bio = String(bioText || '').trim();
    var raw = String(linksText || '').trim();
    if (name === '') {
      throw new Error('Name is empty. Type a name.');
    }
    if (bio === '') {
      throw new Error('Bio is empty. Type a short bio.');
    }
    if (raw === '') {
      throw new Error('Links are empty. Add at least one link line.');
    }
    var lines = raw.split(/\n/);
    var links = [];
    var i;
    var line;
    var cut;
    var label;
    var url;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      cut = line.indexOf('=');
      if (cut <= 0) {
        throw new Error('Bad link line: ' + line + '. Use the form label=url.');
      }
      label = line.slice(0, cut).trim();
      url = line.slice(cut + 1).trim();
      if (label === '' || url === '') {
        throw new Error('Bad link line: ' + line + '. Use the form label=url.');
      }
      links.push({ label: label, url: url });
    }
    if (links.length === 0) {
      throw new Error('Links are empty. Add at least one link line.');
    }
    var page = { name: name, bio: bio, links: links };
    page.pageText = bioPageText(page);
    return page;
  }

  function chartRows(page) {
    return [
      { label: 'Links', num: page.links.length },
      { label: 'Bio words', num: wordCount(page.bio) }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildBioPage: buildBioPage, wordCount: wordCount, bioPageText: bioPageText, chartRows: chartRows };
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

  function renderChart(chartEl, page) {
    var rows = chartRows(page);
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
      row.setAttribute('class', 'bl-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'bl-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'bl-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="bio-link-page-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#bl-name');
    var bioInput = root.querySelector('#bl-bio');
    var linksInput = root.querySelector('#bl-links');
    var result = root.querySelector('#bl-result');
    var error = root.querySelector('#bl-error');
    var status = root.querySelector('#bl-status');
    var chart = root.querySelector('#bl-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var page;
      try {
        page = buildBioPage(nameInput.value, bioInput.value, linksInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = page.pageText;
      renderChart(chart, page);
      status.textContent = 'Bio link page built.';
    }

    function clearAll() {
      nameInput.value = '';
      bioInput.value = '';
      linksInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      nameInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#bl-calc').addEventListener('click', calcNow);
    root.querySelector('#bl-clear').addEventListener('click', clearAll);
    root.querySelector('#bl-example').addEventListener('click', function () {
      nameInput.value = 'Ayesha Khan';
      bioInput.value = 'Python teacher';
      linksInput.value = 'YouTube=https://youtube.com/@ayesha\nBlog=https://example.com';
      calcNow();
    });
    root.querySelector('#bl-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bl-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'bio-link-page-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
