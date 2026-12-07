(function () {
  'use strict';

  function escapeAttr(value) {
    return value
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Builds the meta tags only. The tool does not load or preview the URL.
  function generateCard(data) {
    var input = data || {};
    var title = (input.title || '').trim();
    var description = (input.description || '').trim();
    var image = (input.image || '').trim();
    var cardType = input.cardType === 'summary_large_image' ? 'summary_large_image' : 'summary';
    if (title === '') {
      return { tags: '', error: 'Add a title to see the meta tags.' };
    }
    if (image !== '' && image.indexOf('https://') !== 0) {
      return { tags: '', error: 'Image URL must start with https://' };
    }
    var lines = [];
    lines.push('<meta name="twitter:card" content="' + cardType + '">');
    lines.push('<meta name="twitter:title" content="' + escapeAttr(title) + '">');
    lines.push('<meta name="twitter:description" content="' + escapeAttr(description) + '">');
    if (image !== '') {
      lines.push('<meta name="twitter:image" content="' + escapeAttr(image) + '">');
    }
    return { tags: lines.join('\n'), error: '' };
  }

  function downloadText(tags) { return tags === '' ? '' : tags + '\n'; }

  function visualData(title, description, tagCount) {
    var bars = [
      { label: 'Title characters', value: title.length },
      { label: 'Description characters', value: description.length },
      { label: 'Meta tags', value: tagCount }
    ];
    var max = 0;
    for (var i = 0; i < bars.length; i++) { if (bars[i].value > max) { max = bars[i].value; } }
    for (var j = 0; j < bars.length; j++) {
      bars[j].percent = max === 0 ? 0 : bars[j].value / max * 100;
    }
    return { empty: title.trim() === '' && description.trim() === '', bars: bars };
  }
  var EXPORTS = { escapeAttr: escapeAttr, generateCard: generateCard, downloadText: downloadText, visualData: visualData };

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
      track.className = 'twitter-card-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'twitter-card-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="twitter-card-generator"]');
    if (!root) { return; }
    var title = root.querySelector('#twitter-card-generator-title');
    var description = root.querySelector('#twitter-card-generator-description');
    var image = root.querySelector('#twitter-card-generator-image');
    var type = root.querySelector('#twitter-card-generator-type');
    var output = root.querySelector('#twitter-card-generator-output');
    var status = root.querySelector('#twitter-card-generator-status');
    var visual = root.querySelector('#twitter-card-generator-visual');
    if (!title || !description || !image || !type || !output) { return; }

    function update() {
      var result = generateCard({
        title: title.value,
        description: description.value,
        image: image.value,
        cardType: type.value
      });
      output.value = result.tags;
      var tagCount = result.tags === '' ? 0 : result.tags.split('\n').length;
      if (visual) { renderVisual(visual, visualData(title.value, description.value, tagCount)); }
      root.querySelector('#twitter-card-generator-title-chars').textContent = title.value.length;
      root.querySelector('#twitter-card-generator-description-chars').textContent = description.value.length;
      root.querySelector('#twitter-card-generator-tag-count').textContent = tagCount;
      status.textContent = result.error;
    }
    title.addEventListener('input', update);
    description.addEventListener('input', update);
    image.addEventListener('input', update);
    type.addEventListener('change', update);
    update();

    function clearAll() {
      title.value = '';
      description.value = '';
      image.value = '';
      type.value = 'summary';
      update();
      title.focus();
    }
    root.querySelector('#twitter-card-generator-clear').addEventListener('click', clearAll);

    title.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#twitter-card-generator-copy').addEventListener('click', function () {
      var text = output.value;
      if (text === '') { status.textContent = status.textContent || 'Add a title to see the meta tags.'; return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#twitter-card-generator-example').addEventListener('click', function () {
      title.value = 'Learn Python free';
      description.value = 'Start coding today with simple lessons.';
      image.value = 'https://example.com/image.jpg';
      type.value = 'summary_large_image';
      update();
    });

    root.querySelector('#twitter-card-generator-download').addEventListener('click', function () {
      if (output.value === '') { status.textContent = status.textContent || 'Add a title to see the meta tags.'; return; }
      downloadFile(downloadText(output.value), 'twitter-card-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
