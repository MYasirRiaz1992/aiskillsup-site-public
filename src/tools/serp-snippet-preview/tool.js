(function () {
  'use strict';

  function serpGuidance(title, description) {
    var titleLen = title.length;
    var descLen = description.length;
    var titleNote;
    if (titleLen === 0) { titleNote = 'Add a title for your page.'; }
    else if (titleLen <= 60) { titleNote = 'Good length. The full title should show in search results.'; }
    else if (titleLen <= 70) { titleNote = 'A little long. The end of the title may be cut off.'; }
    else { titleNote = 'Too long. Shorten the title so it is not cut off in results.'; }
    var descNote;
    if (descLen === 0) { descNote = 'Add a description for your page.'; }
    else if (descLen < 120) { descNote = 'Short. You have room to add more detail, up to about 160 characters.'; }
    else if (descLen <= 160) { descNote = 'Good length. The full description should show in search results.'; }
    else { descNote = 'Too long. Shorten the description so it is not cut off in results.'; }
    return { titleLen: titleLen, descLen: descLen, titleNote: titleNote, descNote: descNote };
  }

  function serpVisual(title, description) {
    var t = (title || '').length;
    var d = (description || '').length;
    return {
      titleLen: t,
      titlePct: Math.min(100, Math.round(t / 60 * 100)),
      titleOver: t > 60,
      descLen: d,
      descPct: Math.min(100, Math.round(d / 155 * 100)),
      descOver: d > 155,
      empty: t === 0 && d === 0
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { serpGuidance: serpGuidance, serpVisual: serpVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="serp-snippet-preview"]');
    if (!root) { return; }
    var title = root.querySelector('#ssp-title');
    var url = root.querySelector('#ssp-url');
    var desc = root.querySelector('#ssp-desc');
    if (!title || !url || !desc) { return; }

    function renderVisual(data) {
      var empty = root.querySelector('#ssp-visual-empty');
      var bars = root.querySelector('#ssp-visual-bars');
      if (data.empty) { empty.hidden = false; bars.hidden = true; return; }
      empty.hidden = true; bars.hidden = false;
      root.querySelector('#ssp-visual-title-label').textContent = 'Title: ' + data.titleLen + ' of 60';
      root.querySelector('#ssp-visual-title-bar').style.width = data.titlePct + '%';
      root.querySelector('#ssp-visual-title-note').textContent = data.titleOver ? 'Title is longer than the usual 60 characters' : '';
      root.querySelector('#ssp-visual-desc-label').textContent = 'Description: ' + data.descLen + ' of 155';
      root.querySelector('#ssp-visual-desc-bar').style.width = data.descPct + '%';
      root.querySelector('#ssp-visual-desc-note').textContent = data.descOver ? 'Description is longer than the usual 155 characters' : '';
    }

    function update() {
      var g = serpGuidance(title.value, desc.value);
      root.querySelector('#ssp-title-count').textContent = 'Title: ' + g.titleLen + ' characters. ' + g.titleNote;
      root.querySelector('#ssp-desc-count').textContent = 'Description: ' + g.descLen + ' characters. ' + g.descNote;
      root.querySelector('#ssp-preview-title').textContent = title.value || 'Your page title';
      root.querySelector('#ssp-preview-url').textContent = url.value || 'example.com/your-page';
      root.querySelector('#ssp-preview-desc').textContent = desc.value || 'Your page description will appear here.';
      renderVisual(serpVisual(title.value, desc.value));
    }
    title.addEventListener('input', update);
    url.addEventListener('input', update);
    desc.addEventListener('input', update);
    update();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();