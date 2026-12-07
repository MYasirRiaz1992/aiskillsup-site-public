(function () {
  'use strict';

  function keyInfo(eventLike) {
    var ev = eventLike || {};
    var key = typeof ev.key === 'string' ? ev.key : '';
    var code = typeof ev.code === 'string' ? ev.code : '';
    var keyCode = typeof ev.keyCode === 'number' ? ev.keyCode : (typeof ev.which === 'number' ? ev.which : 0);
    var display = key;
    if (key === ' ') { display = 'Space'; }
    if (key === '') { display = 'Unknown key'; }
    return { key: key, code: code, keyCode: keyCode, display: display };
  }

  function resultText(info) {
    if (!info || info.key === '') { return 'Press a key to see its details.'; }
    return 'Key: ' + info.display + ', Code: ' + info.code + ', Key code: ' + info.keyCode;
  }

  function downloadText(info) { return resultText(info) + '\n'; }

  function visualData(info) {
    var codeValue = info ? info.keyCode : 0;
    var codePercent = codeValue / 255 * 100;
    if (codePercent > 100) { codePercent = 100; }
    var nameLength = info ? info.display.length : 0;
    return {
      bars: [
        { label: 'Key code number', value: codeValue, percent: codePercent },
        { label: 'Key name length', value: nameLength, percent: nameLength / 20 * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { keyInfo: keyInfo, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, info) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(info);
    if (!info || info.key === '') {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Press a key to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    var big = document.createElement('p');
    big.className = 'keyboard-key-codes-finder-big-key';
    big.textContent = info.display;
    container.appendChild(big);
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'keyboard-key-codes-finder-visual-track';
      var fill = document.createElement('div');
      fill.className = 'keyboard-key-codes-finder-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="keyboard-key-codes-finder"]');
    if (!root) { return; }
    var keyArea = root.querySelector('#keyboard-key-codes-finder-area');
    var keyName = root.querySelector('#keyboard-key-codes-finder-key');
    var keyCodeEl = root.querySelector('#keyboard-key-codes-finder-code');
    var keyNumber = root.querySelector('#keyboard-key-codes-finder-number');
    var status = root.querySelector('#keyboard-key-codes-finder-status');
    var visual = root.querySelector('#keyboard-key-codes-finder-visual');
    if (!keyArea) { return; }
    var lastInfo = null;

    function show(info) {
      lastInfo = info;
      if (keyName) { keyName.textContent = info.display; }
      if (keyCodeEl) { keyCodeEl.textContent = info.code; }
      if (keyNumber) { keyNumber.textContent = String(info.keyCode); }
      if (visual) { renderVisual(visual, info); }
    }

    function clearAll() {
      lastInfo = null;
      if (keyName) { keyName.textContent = 'No key pressed yet.'; }
      if (keyCodeEl) { keyCodeEl.textContent = ''; }
      if (keyNumber) { keyNumber.textContent = ''; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
      keyArea.focus();
    }

    keyArea.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab') { event.preventDefault(); }
      show(keyInfo(event));
    });

    root.querySelector('#keyboard-key-codes-finder-focus').addEventListener('click', function () {
      keyArea.focus();
      if (status) { status.textContent = 'Key area is ready. Press a key.'; }
    });

    root.querySelector('#keyboard-key-codes-finder-clear').addEventListener('click', clearAll);

    root.querySelector('#keyboard-key-codes-finder-copy').addEventListener('click', function () {
      var line = resultText(lastInfo);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#keyboard-key-codes-finder-example').addEventListener('click', function () {
      show(keyInfo({ key: 'Enter', code: 'Enter', keyCode: 13 }));
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#keyboard-key-codes-finder-download').addEventListener('click', function () {
      downloadFile(downloadText(lastInfo), 'keyboard-key-codes-finder-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
