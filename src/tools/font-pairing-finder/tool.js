(function () {
  'use strict';

  var PAIRINGS = {
    serif: [
      { heading: 'Playfair Display', body: 'Merriweather', reason: 'Playfair Display gives headlines a classic feel, while Merriweather stays easy to read in long text.' },
      { heading: 'Merriweather', body: 'Lora', reason: 'Both fonts are serif fonts, so the page feels calm and book like, with a clear size contrast between heading and body.' },
      { heading: 'Cormorant Garamond', body: 'EB Garamond', reason: 'Cormorant Garamond looks light and fine at large sizes, while EB Garamond keeps body text smooth and clear.' }
    ],
    'sans-serif': [
      { heading: 'Montserrat', body: 'Open Sans', reason: 'Montserrat looks bold and modern in headings, while Open Sans is plain and easy to read in body text.' },
      { heading: 'Roboto', body: 'Lato', reason: 'Roboto is clean and strong for headings, and Lato is warm and soft for body text, so the pair feels friendly.' },
      { heading: 'Poppins', body: 'Inter', reason: 'Poppins has round and bold shapes for headings, while Inter is neat and clear for body text on screens.' }
    ],
    monospace: [
      { heading: 'JetBrains Mono', body: 'Source Code Pro', reason: 'JetBrains Mono looks sharp in headings, while Source Code Pro keeps code and body text easy to scan.' },
      { heading: 'Source Code Pro', body: 'IBM Plex Mono', reason: 'Both fonts are made for code, so the pair fits docs and code pages, with a clear size contrast.' },
      { heading: 'Fira Code', body: 'Roboto Mono', reason: 'Fira Code gives headings a code feel, while Roboto Mono keeps body text even and easy to read.' }
    ]
  };

  function pairingsFor(style) {
    if (typeof style !== 'string') { return []; }
    var key = style.trim().toLowerCase();
    var list = PAIRINGS[key];
    if (!list) { return []; }
    var out = [];
    for (var i = 0; i < list.length; i++) {
      out.push({ heading: list[i].heading, body: list[i].body, reason: list[i].reason });
    }
    return out;
  }

  function resultSummary(style) {
    var list = pairingsFor(style);
    if (!list.length) { return 'Pick a font style: serif, sans-serif or monospace.'; }
    var parts = [];
    for (var i = 0; i < list.length; i++) {
      parts.push((i + 1) + '. ' + list[i].heading + ' with ' + list[i].body);
    }
    return 'Font pairings for ' + style + ': ' + parts.join('; ') + '. These pairings are suggestions from a fixed list, and the fonts themselves are not loaded by the tool.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { pairings: PAIRINGS, pairingsFor: pairingsFor, resultSummary: resultSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="font-pairing-finder"]');
    if (!root) { return; }
    var styleField = root.querySelector('#font-pairing-finder-style');
    var result = root.querySelector('#font-pairing-finder-result');
    var status = root.querySelector('#font-pairing-finder-status');
    var visual = root.querySelector('#font-pairing-finder-visual');
    if (!styleField || !result) { return; }

    var lastSummary = '';

    function renderVisual() {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      var list = pairingsFor(styleField.value);
      if (!list.length) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a font style to see 3 pairings.';
        visual.appendChild(emptyLine);
        return;
      }
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        var card = document.createElement('div');
        var headingLine = document.createElement('p');
        headingLine.textContent = 'Heading: ' + item.heading;
        headingLine.style.fontSize = '1.5rem';
        card.appendChild(headingLine);
        var bodyLine = document.createElement('p');
        bodyLine.textContent = 'Body: ' + item.body + '. ' + item.reason;
        card.appendChild(bodyLine);
        var track = document.createElement('div');
        track.className = 'font-pairing-finder-visual-track';
        var fill = document.createElement('div');
        fill.className = 'font-pairing-finder-visual-bar';
        fill.style.width = '100%';
        track.appendChild(fill);
        card.appendChild(track);
        var track2 = document.createElement('div');
        track2.className = 'font-pairing-finder-visual-track';
        var fill2 = document.createElement('div');
        fill2.className = 'font-pairing-finder-visual-bar';
        fill2.style.width = '50%';
        track2.appendChild(fill2);
        card.appendChild(track2);
        visual.appendChild(card);
      }
    }

    function runTool() {
      lastSummary = resultSummary(styleField.value);
      result.textContent = lastSummary;
      renderVisual();
    }

    function loadExample() {
      styleField.value = 'serif';
      runTool();
      if (status) { status.textContent = 'Example loaded: serif pairings.'; }
    }

    function clearAll() {
      styleField.value = 'serif';
      lastSummary = '';
      result.textContent = 'Pick a font style to see 3 pairings.';
      if (status) { status.textContent = ''; }
      renderVisual();
    }

    styleField.addEventListener('change', runTool);

    root.querySelector('#font-pairing-finder-example').addEventListener('click', loadExample);

    root.querySelector('#font-pairing-finder-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#font-pairing-finder-download').addEventListener('click', function () {
      if (!lastSummary) {
        if (status) { status.textContent = 'Pick a font style first, then download the result.'; }
        return;
      }
      var blob = new Blob([lastSummary + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'font-pairing-finder-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#font-pairing-finder-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    renderVisual();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
