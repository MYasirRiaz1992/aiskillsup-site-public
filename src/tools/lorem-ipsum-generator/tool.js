(function () {
  'use strict';

  var WORDS = ['lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate', 'velit', 'esse', 'cillum', 'eu', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'];
  var CLASSIC = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';

  function capFirst(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }

  function makeParagraph(wordCount, startClassic, offset) {
    var words = [];
    var i = 0;
    if (startClassic) {
      words = ['Lorem', 'ipsum', 'dolor', 'sit', 'amet,', 'consectetur', 'adipiscing', 'elit.'];
      i = 8;
    }
    var idx = offset;
    while (words.length < wordCount) {
      words.push(WORDS[idx % WORDS.length]);
      idx++;
    }
    var out = '';
    var pos = 0;
    var sentenceNo = 0;
    while (pos < words.length) {
      var len = 8 + ((sentenceNo * 5 + offset) % 7);
      if (pos + len > words.length) { len = words.length - pos; }
      var sentence = words.slice(pos, pos + len);
      sentence[0] = capFirst(sentence[0]);
      var last = sentence[sentence.length - 1];
      var lastChar = last.charAt(last.length - 1);
      if (lastChar === ',' || lastChar === '.') { sentence[sentence.length - 1] = last.slice(0, -1); }
      out += sentence.join(' ') + '. ';
      pos += len;
      sentenceNo++;
    }
    return out.trim();
  }

  function generateLorem(paragraphs, wordsPerParagraph, startClassic) {
    if (!paragraphs || paragraphs < 1) { return ''; }
    if (!wordsPerParagraph || wordsPerParagraph < 1) { return ''; }
    var parts = [];
    for (var p = 0; p < paragraphs; p++) {
      parts.push(makeParagraph(wordsPerParagraph, startClassic && p === 0, p * 13));
    }
    return parts.join('\n\n');
  }

  function visualData(text) {
    var trimmed = text.trim();
    var paragraphs = text === '' ? 0 : text.split(/\n\n/).length;
    var words = trimmed === '' ? 0 : trimmed.split(/\s+/).length;
    var sentences = trimmed === '' ? 0 : text.split(/[.!?]+/).filter(function (s) { return s.trim() !== ''; }).length;
    var bars = [
      { label: 'Paragraphs', value: paragraphs },
      { label: 'Words', value: words },
      { label: 'Sentences', value: sentences }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: text === '', bars: bars };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateLorem: generateLorem, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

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
      track.className = 'lig-visual-track';
      var fill = document.createElement('div');
      fill.className = 'lig-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="lorem-ipsum-generator"]');
    if (!root) { return; }
    var paragraphs = root.querySelector('#lig-paragraphs');
    var words = root.querySelector('#lig-words');
    var classic = root.querySelector('#lig-classic');
    var output = root.querySelector('#lig-output');
    var status = root.querySelector('#lig-status');
    if (!paragraphs || !words || !output) { return; }
    var visual = root.querySelector('#lig-visual');
    if (visual) { renderVisual(visual, visualData('')); }

    root.querySelector('#lig-generate').addEventListener('click', function () {
      var p = parseInt(paragraphs.value, 10);
      var w = parseInt(words.value, 10);
      if (isNaN(p) || p < 1 || p > 10) { status.textContent = 'Paragraphs must be between 1 and 10.'; return; }
      if (isNaN(w) || w < 10 || w > 200) { status.textContent = 'Words per paragraph must be between 10 and 200.'; return; }
      output.value = generateLorem(p, w, classic.checked);
      if (visual) { renderVisual(visual, visualData(output.value)); }
      status.textContent = p + (p === 1 ? ' paragraph' : ' paragraphs') + ' generated.';
    });

    root.querySelector('#lig-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Generate some text first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'Text copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();