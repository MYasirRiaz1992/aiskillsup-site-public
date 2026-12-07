(function () {
  'use strict';

  function detailBlocks(detail) {
    if (detail === 'Detailed') { return 5; }
    if (detail === 'Medium') { return 3; }
    return 2;
  }

  function detailBar(detail) {
    var n = detailBlocks(detail);
    var filled = '';
    var empty = '';
    var i;
    for (i = 0; i < n; i++) { filled += '■'; }
    for (i = 0; i < 5 - n; i++) { empty += '□'; }
    return filled + empty;
  }

  function convertToImagePrompt(input) {
    var subject = String(input.subject || '').trim();
    if (subject === '') {
      throw new Error('Type your subject first.');
    }
    var style = input.style || 'Photorealistic';
    var mood = input.mood || 'Calm';
    var lighting = input.lighting || 'Soft daylight';
    var detail = input.detail || 'Medium';
    var out = subject + ', ' + style + ' style, ' + mood + ' mood, ' + lighting + ' lighting';
    if (detail === 'Detailed') {
      out += ', highly detailed, sharp focus, rich colours, fine texture';
    } else if (detail === 'Medium') {
      out += ', clear detail, sharp focus';
    } else {
      out += ', simple and clean';
    }
    return out + '.';
  }

  function buildNegativePrompt() {
    return 'Negative prompt: blurry image, low quality, distorted shapes, extra limbs, text, watermark.';
  }

  function promptStats(text) {
    var clean = String(text || '').trim();
    var words = clean === '' ? 0 : clean.split(/\s+/).length;
    return { words: words, chars: clean.length };
  }

  function imagePromptText(input) {
    var prompt = convertToImagePrompt(input);
    var stats = promptStats(prompt);
    var lines = [];
    lines.push('Image prompt: ' + prompt);
    lines.push(buildNegativePrompt());
    lines.push('Detail level: ' + detailBar(input.detail || 'Medium') + ' (' + (input.detail || 'Medium') + ')');
    lines.push('Word count: ' + stats.words + '. Character count: ' + stats.chars + '.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { convertToImagePrompt: convertToImagePrompt, buildNegativePrompt: buildNegativePrompt, promptStats: promptStats, detailBlocks: detailBlocks, detailBar: detailBar, imagePromptText: imagePromptText };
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

  function renderChart(chartEl, input, prompt) {
    var stats = promptStats(prompt);
    var rows = [
      { label: 'Words in prompt', num: stats.words, max: 60 },
      { label: 'Characters in prompt', num: stats.chars, max: 400 },
      { label: 'Detail blocks', num: detailBlocks(input.detail || 'Medium'), max: 5 }
    ];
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
      row.setAttribute('class', 'pc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'pc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'pc-chart-bar');
      pct = Math.round(rows[i].num / rows[i].max * 100);
      if (pct > 100) { pct = 100; }
      if (pct < 4) { pct = 4; }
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
    var root = document.querySelector('[data-tool-shell="prompt-to-image-prompt-converter"]');
    if (!root) { return; }
    var subject = root.querySelector('#pc-subject');
    var style = root.querySelector('#pc-style');
    var mood = root.querySelector('#pc-mood');
    var lighting = root.querySelector('#pc-lighting');
    var detail = root.querySelector('#pc-detail');
    var result = root.querySelector('#pc-result');
    var error = root.querySelector('#pc-error');
    var status = root.querySelector('#pc-status');
    var chart = root.querySelector('#pc-chart');
    if (!subject || !style || !mood || !lighting || !detail || !result || !error || !status || !chart) { return; }

    function readInput() {
      return { subject: subject.value, style: style.value, mood: mood.value, lighting: lighting.value, detail: detail.value };
    }

    function convertNow() {
      error.textContent = '';
      status.textContent = '';
      var input = readInput();
      var text;
      try {
        text = imagePromptText(input);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = text;
      renderChart(chart, input, convertToImagePrompt(input));
      status.textContent = 'Image prompt ready. Copy it into your image tool.';
    }

    function clearAll() {
      subject.value = '';
      style.value = 'Photorealistic';
      mood.value = 'Calm';
      lighting.value = 'Soft daylight';
      detail.value = 'Medium';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      subject.focus();
    }

    subject.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pc-convert').addEventListener('click', convertNow);
    root.querySelector('#pc-clear').addEventListener('click', clearAll);
    root.querySelector('#pc-example').addEventListener('click', function () {
      subject.value = 'A cat sitting on a rooftop at sunset';
      style.value = 'Cinematic';
      mood.value = 'Calm';
      lighting.value = 'Golden hour';
      detail.value = 'Detailed';
      convertNow();
    });
    root.querySelector('#pc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'prompt-to-image-prompt-converter-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
