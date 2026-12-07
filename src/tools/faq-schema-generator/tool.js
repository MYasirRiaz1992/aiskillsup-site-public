(function () {
  'use strict';

  function parseFaqs(text) {
    var faqs = [];
    var blocks = text.split(/\n\s*\n/);
    for (var i = 0; i < blocks.length; i++) {
      var lines = blocks[i].split(/\r?\n/);
      var q = '';
      var aParts = [];
      for (var j = 0; j < lines.length; j++) {
        var line = lines[j].trim();
        if (/^Q\s*:/i.test(line)) { q = line.replace(/^Q\s*:/i, '').trim(); }
        else if (/^A\s*:/i.test(line)) { aParts.push(line.replace(/^A\s*:/i, '').trim()); }
        else if (line !== '') { aParts.push(line); }
      }
      if (q !== '' && aParts.length > 0) { faqs.push({ q: q, a: aParts.join(' ') }); }
    }
    return faqs;
  }

  function buildFaqVisual(faqs) {
    var list = faqs || [];
    var answered = 0;
    var questions = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].a) { answered++; }
      questions.push(list[i].q);
    }
    return { count: list.length, answered: answered,
      barPercent: Math.min(100, Math.round(list.length / 10 * 100)),
      questions: questions, empty: list.length === 0 };
  }

  function generateFaqSchema(faqs) {
    var entities = [];
    for (var i = 0; i < faqs.length; i++) {
      entities.push({
        '@type': 'Question',
        name: faqs[i].q,
        acceptedAnswer: { '@type': 'Answer', text: faqs[i].a }
      });
    }
    var obj = {};
    obj['@context'] = 'https' + '://schema.org';
    obj['@type'] = 'FAQPage';
    obj.mainEntity = entities;
    return JSON.stringify(obj, null, 2);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseFaqs: parseFaqs, generateFaqSchema: generateFaqSchema, buildFaqVisual: buildFaqVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="faq-schema-generator"]');
    if (!root) { return; }
    var input = root.querySelector('#fsg-input');
    var output = root.querySelector('#fsg-output');
    var status = root.querySelector('#fsg-status');
    if (!input || !output) { return; }
    var visualLabel = root.querySelector('#fsg-visual-label');
    var visualBar = root.querySelector('#fsg-visual-bar');
    var visualSummary = root.querySelector('#fsg-visual-summary');
    var visualEmpty = root.querySelector('#fsg-visual-empty');
    var visualList = root.querySelector('#fsg-visual-list');
    function renderFaqVisual(data) {
      visualLabel.textContent = 'Questions added: ' + data.count + ' of 10';
      visualBar.style.width = data.barPercent + '%';
      visualSummary.textContent = data.count + (data.count === 1 ? ' question, ' : ' questions, ') + data.answered + ' answers filled';
      visualEmpty.hidden = !data.empty;
      while (visualList.firstChild) { visualList.removeChild(visualList.firstChild); }
      for (var i = 0; i < data.questions.length; i++) {
        var li = document.createElement('li');
        li.textContent = data.questions[i];
        visualList.appendChild(li);
      }
    }

    root.querySelector('#fsg-generate').addEventListener('click', function () {
      var faqs = parseFaqs(input.value);
      if (faqs.length === 0) {
        output.value = '';
        renderFaqVisual(buildFaqVisual([]));
        status.textContent = 'No questions found. Write each question starting with Q: and each answer starting with A:, with a blank line between pairs.';
        return;
      }
      output.value = generateFaqSchema(faqs);
      renderFaqVisual(buildFaqVisual(faqs));
      status.textContent = 'FAQ schema generated with ' + faqs.length + (faqs.length === 1 ? ' question.' : ' questions.') + ' Paste it inside a script tag of type application/ld+json in the head of your page.';
    });

    root.querySelector('#fsg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Generate the schema first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'Schema copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();