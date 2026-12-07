(function () {
  'use strict';

  function clean(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  // Turns a name such as "John A. Smith" into APA form: "Smith, J. A."
  function formatAuthor(author) {
    var parts = clean(author).split(/\s+/).filter(function (part) { return part !== ''; });
    if (parts.length === 0) { return ''; }
    if (parts.length === 1) { return parts[0]; }
    var surname = parts[parts.length - 1];
    var initials = [];
    for (var i = 0; i < parts.length - 1; i++) {
      initials.push(parts[i].charAt(0).toUpperCase() + '.');
    }
    return surname + ', ' + initials.join(' ');
  }

  // APA titles use sentence case: only the first word is capitalised.
  function sentenceCase(title) {
    var text = clean(title);
    if (!text) { return ''; }
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }

  // Formats an APA 7th edition reference: Author, A. (Year). Title. Source.
  function buildApaCitation(data) {
    data = data || {};
    var author = formatAuthor(data.author);
    var year = clean(String(data.year === undefined || data.year === null ? '' : data.year));
    var title = sentenceCase(data.title);
    var source = clean(data.source);
    var type = clean(data.type) || 'book';
    if (!author || !year || !title) { return { text: '', type: type }; }
    var text = author + ' (' + year + '). ' + title + '.';
    if (source) { text += ' ' + source + '.'; }
    return { text: text, type: type };
  }

  function apaVisual(data) {
    var built = buildApaCitation(data);
    if (!built.text) { return null; }
    return {
      type: built.type,
      text: 'Citation type: ' + built.type
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatAuthor: formatAuthor, sentenceCase: sentenceCase, buildApaCitation: buildApaCitation, apaVisual: apaVisual };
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

  function init() {
    var root = document.querySelector('[data-tool-shell="apa-citation-generator"]');
    if (!root) { return; }
    var authorInput = root.querySelector('#ac-author');
    var yearInput = root.querySelector('#ac-year');
    var titleInput = root.querySelector('#ac-title');
    var sourceInput = root.querySelector('#ac-source');
    var typeInput = root.querySelector('#ac-type');
    var result = root.querySelector('#ac-result');
    var error = root.querySelector('#ac-error');
    var status = root.querySelector('#ac-status');
    var visualEmpty = root.querySelector('#ac-visual-empty');
    var visualContent = root.querySelector('#ac-visual-content');
    var visualText = root.querySelector('#ac-visual-text');
    var prevCitation = root.querySelector('#ac-prev-citation');
    if (!authorInput || !yearInput || !titleInput || !sourceInput || !typeInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !prevCitation) { return; }

    function collectData() {
      return {
        author: authorInput.value,
        year: yearInput.value,
        title: titleInput.value,
        source: sourceInput.value,
        type: typeInput.value
      };
    }

    function renderVisual(data, built) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      prevCitation.textContent = built.text;
    }

    function build() {
      error.textContent = '';
      status.textContent = '';
      var data = collectData();
      var built = buildApaCitation(data);
      if (!built.text) {
        error.textContent = 'Fill in the author, year and title first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = built.text;
      renderVisual(apaVisual(data), built);
    }
    root.querySelector('#ac-build').addEventListener('click', build);

    function clearAll() {
      authorInput.value = '';
      yearInput.value = '';
      titleInput.value = '';
      sourceInput.value = '';
      typeInput.value = 'book';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      authorInput.focus();
    }
    root.querySelector('#ac-clear').addEventListener('click', clearAll);

    [authorInput, yearInput, titleInput, sourceInput, typeInput].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); build(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#ac-example').addEventListener('click', function () {
      authorInput.value = 'John Smith';
      yearInput.value = '2020';
      titleInput.value = 'The Art of Learning';
      sourceInput.value = 'Oxford University Press';
      typeInput.value = 'book';
      build();
    });
    root.querySelector('#ac-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ac-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'apa-citation-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
