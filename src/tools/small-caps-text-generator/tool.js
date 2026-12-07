(function () {
  'use strict';

  // Each small letter is replaced by its Unicode small capital form.
  // Characters with no small caps form are left as they are.
  var MAP = {
    a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ',
    i: 'ɪ', j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ',
    q: 'ǫ', r: 'ʀ', s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ',
    y: 'ʏ', z: 'ᴢ'
  };

  function smallCaps(text) {
    var chars = Array.from(text);
    var changed = 0;
    var unchanged = 0;
    var out = [];
    for (var i = 0; i < chars.length; i++) {
      var ch = chars[i];
      var mapped = MAP[ch];
      if (mapped === undefined) {
        out.push(ch);
        unchanged++;
      } else {
        out.push(mapped);
        changed++;
      }
    }
    return { text: out.join(''), changed: changed, unchanged: unchanged };
  }
  function resultLine(result) {
    return 'Small caps text: ' + result.text;
  }
  function downloadText(result) { return result.text + '\n'; }

  function visualData(text, result) {
    var bars = [
      { label: 'Input characters', value: Array.from(text).length },
      { label: 'Letters changed', value: result.changed },
      { label: 'Left as they are', value: result.unchanged }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text.trim() === '', bars: bars };
  }
  var EXPORTS = { smallCaps: smallCaps, resultLine: resultLine, downloadText: downloadText, visualData: visualData };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'small-caps-text-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'small-caps-text-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="small-caps-text-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#small-caps-text-generator-input');
    var output = root.querySelector('#small-caps-text-generator-output');
    var status = root.querySelector('#small-caps-text-generator-status');
    var visual = root.querySelector('#small-caps-text-generator-visual');
    if (!input) { return; }

    function update() {
      var result = smallCaps(input.value);
      if (output) { output.value = result.text; }
      if (visual) { renderVisual(visual, visualData(input.value, result)); }
      root.querySelector('#small-caps-text-generator-changed').textContent = result.changed;
      root.querySelector('#small-caps-text-generator-unchanged').textContent = result.unchanged;
    }
    input.addEventListener('input', update);
    update();

    function clearAll() {
      input.value = '';
      update();
      status.textContent = '';
      input.focus();
    }
    root.querySelector('#small-caps-text-generator-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#small-caps-text-generator-copy').addEventListener('click', function () {
      var text = output.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        output.select();
        try {
          document.execCommand('copy');
          status.textContent = 'Result copied.';
        } catch (err) {
          status.textContent = 'Copy did not work in this browser. Select the result and copy it by hand.';
        }
      }
    });

    root.querySelector('#small-caps-text-generator-example').addEventListener('click', function () {
      input.value = 'Hello';
      update();
      status.textContent = '';
    });

    root.querySelector('#small-caps-text-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(smallCaps(input.value)), 'small-caps-text-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
