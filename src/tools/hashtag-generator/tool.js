(function () {
  'use strict';

  function cleanKeyword(keyword) {
    if (typeof keyword !== 'string') { return ''; }
    return keyword.replace(/\s+/g, ' ').trim();
  }

  function hashtagBase(keyword) {
    var word = cleanKeyword(keyword);
    if (word === '' || word.length > 100) { return ''; }
    var words = word.split(' ');
    if (words.length < 1 || words.length > 2) { return ''; }
    var base = words.join('').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (base === '') { return ''; }
    return base;
  }

  function generateHashtags(keyword, platform) {
    var base = hashtagBase(keyword);
    if (base === '') { return null; }
    var site = 'instagram';
    if (platform === 'x' || platform === 'tiktok' || platform === 'linkedin') { site = platform; }
    return [
      '#' + base,
      '#' + base + 'tips',
      '#' + base + 'guide',
      '#' + base + 'howto',
      '#' + base + 'daily',
      '#' + base + '2026',
      '#' + site,
      '#' + base + site,
      '#learn' + base,
      '#' + base + 'forbeginners'
    ];
  }

  function hashtagVisual(tags) {
    if (!tags || tags.length === 0) { return null; }
    return {
      count: tags.length,
      text: tags.length + ' hashtags generated',
      items: tags.slice()
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateHashtags: generateHashtags, hashtagVisual: hashtagVisual, hashtagBase: hashtagBase };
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
    var root = document.querySelector('[data-tool-shell="hashtag-generator"]');
    if (!root) { return; }
    var keywordInput = root.querySelector('#hashtag-keyword');
    var platformSelect = root.querySelector('#hashtag-platform');
    var result = root.querySelector('#hashtag-result');
    var error = root.querySelector('#hashtag-error');
    var status = root.querySelector('#hashtag-status');
    var visualEmpty = root.querySelector('#hashtag-visual-empty');
    var visualContent = root.querySelector('#hashtag-visual-content');
    var visualText = root.querySelector('#hashtag-visual-text');
    var visualList = root.querySelector('#hashtag-visual-list');
    if (!keywordInput || !platformSelect || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualList) { return; }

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
      var tags = generateHashtags(keywordInput.value, platformSelect.value);
      if (!tags) {
        error.textContent = 'Enter a keyword of one or two words first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var word = cleanKeyword(keywordInput.value);
      result.textContent = 'Here are ' + tags.length + ' hashtags for ' + word + '. The first hashtag is ' + tags[0] + '.';
      renderVisual(hashtagVisual(tags));
    }
    root.querySelector('#hashtag-generate').addEventListener('click', generate);

    function clearAll() {
      keywordInput.value = '';
      platformSelect.value = 'instagram';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      keywordInput.focus();
    }
    root.querySelector('#hashtag-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); generate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    keywordInput.addEventListener('keydown', onKey);
    platformSelect.addEventListener('keydown', onKey);

    root.querySelector('#hashtag-example').addEventListener('click', function () {
      keywordInput.value = 'gardening';
      platformSelect.value = 'instagram';
      generate();
    });
    root.querySelector('#hashtag-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent + ' ' + visualList.textContent, status, 'Result copied.');
    });
    root.querySelector('#hashtag-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n' + visualList.textContent + '\n', 'hashtag-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
