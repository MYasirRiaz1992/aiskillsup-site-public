(function () {
  'use strict';

  function clean(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  var PARAM_ORDER = [
    ['source', 'utm_source'],
    ['medium', 'utm_medium'],
    ['campaign', 'utm_campaign'],
    ['term', 'utm_term'],
    ['content', 'utm_content']
  ];

  // Builds a full URL with the UTM parameters added, each value encoded.
  // Parameters left empty are left out. A base URL that already has a
  // question mark gets its parameters joined with an ampersand.
  function buildUtmUrl(base, params) {
    params = params || {};
    var cleanBase = clean(base);
    var pairs = [];
    PARAM_ORDER.forEach(function (pair) {
      var value = clean(params[pair[0]]);
      if (value) { pairs.push(pair[1] + '=' + encodeURIComponent(value)); }
    });
    if (!cleanBase) { return { url: '', count: 0 }; }
    if (pairs.length === 0) { return { url: cleanBase, count: 0 }; }
    var sep = cleanBase.indexOf('?') >= 0 ? '&' : '?';
    return { url: cleanBase + sep + pairs.join('&'), count: pairs.length };
  }

  function utmVisual(base, params) {
    var built = buildUtmUrl(base, params);
    if (!built.url) { return null; }
    return {
      url: built.url,
      count: built.count,
      text: built.count + ' UTM parameters added'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildUtmUrl: buildUtmUrl, utmVisual: utmVisual };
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
    var root = document.querySelector('[data-tool-shell="utm-link-builder"]');
    if (!root) { return; }
    var baseInput = root.querySelector('#ub-base');
    var sourceInput = root.querySelector('#ub-source');
    var mediumInput = root.querySelector('#ub-medium');
    var campaignInput = root.querySelector('#ub-campaign');
    var termInput = root.querySelector('#ub-term');
    var contentInput = root.querySelector('#ub-content');
    var result = root.querySelector('#ub-result');
    var error = root.querySelector('#ub-error');
    var status = root.querySelector('#ub-status');
    var visualEmpty = root.querySelector('#ub-visual-empty');
    var visualContent = root.querySelector('#ub-visual-content');
    var visualText = root.querySelector('#ub-visual-text');
    var prevUrl = root.querySelector('#ub-prev-url');
    if (!baseInput || !sourceInput || !mediumInput || !campaignInput || !termInput || !contentInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !prevUrl) { return; }

    function collectParams() {
      return {
        source: sourceInput.value,
        medium: mediumInput.value,
        campaign: campaignInput.value,
        term: termInput.value,
        content: contentInput.value
      };
    }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      prevUrl.textContent = data.url;
    }

    function build() {
      error.textContent = '';
      status.textContent = '';
      var params = collectParams();
      var built = buildUtmUrl(baseInput.value, params);
      if (!built.url) {
        error.textContent = 'Enter a base URL first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      if (built.count === 0) {
        error.textContent = 'Fill in at least one UTM parameter.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = built.url;
      renderVisual(utmVisual(baseInput.value, params));
    }
    root.querySelector('#ub-build').addEventListener('click', build);

    function clearAll() {
      baseInput.value = '';
      sourceInput.value = '';
      mediumInput.value = '';
      campaignInput.value = '';
      termInput.value = '';
      contentInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      baseInput.focus();
    }
    root.querySelector('#ub-clear').addEventListener('click', clearAll);

    [baseInput, sourceInput, mediumInput, campaignInput, termInput, contentInput].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); build(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#ub-example').addEventListener('click', function () {
      baseInput.value = 'https://example.com/page';
      sourceInput.value = 'google';
      mediumInput.value = 'cpc';
      campaignInput.value = 'spring_sale';
      termInput.value = '';
      contentInput.value = '';
      build();
    });
    root.querySelector('#ub-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ub-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'utm-link-builder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
