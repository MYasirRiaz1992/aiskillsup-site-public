(function () {
  'use strict';

  function cleanKeyword(keyword) {
    if (typeof keyword !== 'string') { return ''; }
    return keyword.replace(/\s+/g, ' ').trim();
  }

  function generateSeoTitles(keyword, type) {
    var word = cleanKeyword(keyword);
    if (word === '' || word.length > 100) { return null; }
    var templates;
    if (type === 'product-page') {
      templates = [
        word + ' That Works for You',
        'Buy ' + word + ' With Confidence: A Simple Buying Guide',
        'Top 10 ' + word + ' Picks for This Year',
        word + ': Features, Benefits, and What to Look For',
        'The Best ' + word + ' for Everyday Use'
      ];
    } else if (type === 'how-to-guide') {
      templates = [
        'How to Use ' + word + ' Step by Step',
        word + ' in 5 Easy Steps',
        'A Beginner Guide to ' + word,
        'Learn ' + word + ' Fast: A Simple How To Guide',
        word + ' Made Simple: Start Today'
      ];
    } else {
      templates = [
        'How to ' + word + ': A Simple Guide for Beginners',
        '10 ' + word + ' Tips You Can Use Today',
        word + ' Explained in Simple Words',
        'The Best ' + word + ' Ideas for Beginners',
        'Why ' + word + ' Matters and How to Start'
      ];
    }
    return templates.slice();
  }

  function seoTitlesVisual(titles) {
    if (!titles || titles.length === 0) { return null; }
    return {
      count: titles.length,
      text: titles.length + ' titles generated',
      items: titles.slice()
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateSeoTitles: generateSeoTitles, seoTitlesVisual: seoTitlesVisual };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="seo-title-generator"]');
    if (!root) { return; }
    var keywordInput = root.querySelector('#seo-keyword');
    var typeSelect = root.querySelector('#seo-type');
    var result = root.querySelector('#seo-result');
    var error = root.querySelector('#seo-error');
    var status = root.querySelector('#seo-status');
    var visualEmpty = root.querySelector('#seo-visual-empty');
    var visualContent = root.querySelector('#seo-visual-content');
    var visualText = root.querySelector('#seo-visual-text');
    var visualList = root.querySelector('#seo-visual-list');
    if (!keywordInput || !typeSelect || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualList) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        visualText.textContent = '';
        while (visualList.firstChild) { visualList.removeChild(visualList.firstChild); }
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualList.firstChild) { visualList.removeChild(visualList.firstChild); }
      data.items.forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        visualList.appendChild(li);
      });
    }

    function generate() {
      error.textContent = '';
      status.textContent = '';
      var titles = generateSeoTitles(keywordInput.value, typeSelect.value);
      if (!titles) {
        error.textContent = 'Enter a keyword first. Use 1 to 100 characters.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var word = cleanKeyword(keywordInput.value);
      result.textContent = 'Here are ' + titles.length + ' title ideas for ' + word + '. The first idea is ' + titles[0] + '.';
      renderVisual(seoTitlesVisual(titles));
    }
    root.querySelector('#seo-generate').addEventListener('click', generate);

    function clearAll() {
      keywordInput.value = '';
      typeSelect.value = 'blog-post';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      keywordInput.focus();
    }
    root.querySelector('#seo-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); generate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    keywordInput.addEventListener('keydown', onKey);
    typeSelect.addEventListener('keydown', onKey);

    root.querySelector('#seo-example').addEventListener('click', function () {
      keywordInput.value = 'solar panels';
      typeSelect.value = 'blog-post';
      generate();
    });
    root.querySelector('#seo-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent + ' ' + visualList.textContent, status, 'Result copied.');
    });
    root.querySelector('#seo-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n' + visualList.textContent + '\n', 'seo-title-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
