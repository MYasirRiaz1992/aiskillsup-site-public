(function () {
  'use strict';

  var ICON_SIZES = {
    ios: [
      { use: 'App Store icon', width: 1024, height: 1024 },
      { use: 'iPhone app icon', width: 180, height: 180 },
      { use: 'iPad app icon', width: 152, height: 152 },
      { use: 'Spotlight search icon', width: 120, height: 120 },
      { use: 'Settings icon', width: 87, height: 87 },
      { use: 'Notification icon', width: 60, height: 60 }
    ],
    android: [
      { use: 'Google Play Store icon', width: 512, height: 512 },
      { use: 'Launcher icon xxxhdpi', width: 192, height: 192 },
      { use: 'Launcher icon xxhdpi', width: 144, height: 144 },
      { use: 'Launcher icon xhdpi', width: 96, height: 96 },
      { use: 'Launcher icon hdpi', width: 72, height: 72 },
      { use: 'Launcher icon mdpi', width: 48, height: 48 }
    ],
    web: [
      { use: 'PWA install icon large', width: 512, height: 512 },
      { use: 'PWA install icon', width: 192, height: 192 },
      { use: 'Apple touch icon', width: 180, height: 180 },
      { use: 'Favicon large', width: 64, height: 64 },
      { use: 'Favicon medium', width: 48, height: 48 },
      { use: 'Favicon small', width: 32, height: 32 }
    ]
  };

  var PLATFORM_LABELS = { ios: 'iOS', android: 'Android', web: 'Web' };

  function listSizes(platform) {
    if (!ICON_SIZES[platform]) {
      throw new Error('Pick a valid platform.');
    }
    return ICON_SIZES[platform].slice();
  }

  function standardSizes() {
    return [1024, 512, 192, 180, 152, 120, 96, 64, 48];
  }

  function getIconSize(platform, useText) {
    var sizes = listSizes(platform);
    var found = null;
    sizes.forEach(function (item) {
      if (item.use === useText) { found = item; }
    });
    if (!found) {
      throw new Error('Pick a use that matches the chosen platform.');
    }
    return found;
  }

  function resultText(platform, useText) {
    var size = getIconSize(platform, useText);
    return 'For ' + PLATFORM_LABELS[platform] + ', the ' + size.use.toLowerCase() + ' is ' + size.width + ' by ' + size.height + ' pixels. Make the source image at least that size, and keep it square.';
  }

  function iconVisual(platform) {
    var sizes;
    try { sizes = listSizes(platform); } catch (e) { return null; }
    var top = 0;
    sizes.forEach(function (item) {
      if (item.width > top) { top = item.width; }
    });
    var bars = sizes.map(function (item) {
      return { label: item.use + ': ' + item.width + ' by ' + item.height + ' pixels', value: item.width, width: top === 0 ? 0 : item.width / top * 100 };
    });
    return {
      bars: bars,
      text: 'Standard ' + PLATFORM_LABELS[platform] + ' icon sizes, from the largest to the smallest. Start from the largest size and scale down, so small icons stay sharp.'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { listSizes: listSizes, standardSizes: standardSizes, getIconSize: getIconSize, resultText: resultText, iconVisual: iconVisual };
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
    var root = document.querySelector('[data-tool-shell="app-icon-size-calculator"]');
    if (!root) { return; }
    var platformInput = root.querySelector('#ai-platform');
    var useInput = root.querySelector('#ai-use');
    var result = root.querySelector('#ai-result');
    var error = root.querySelector('#ai-error');
    var status = root.querySelector('#ai-status');
    var visualEmpty = root.querySelector('#ai-visual-empty');
    var visualContent = root.querySelector('#ai-visual-content');
    var visualText = root.querySelector('#ai-visual-text');
    var visualBars = root.querySelector('#ai-visual-bars');
    if (!platformInput || !useInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

    function fillUses(platform) {
      var sizes = listSizes(platform);
      while (useInput.firstChild) { useInput.removeChild(useInput.firstChild); }
      sizes.forEach(function (item) {
        var option = document.createElement('option');
        option.value = item.use;
        option.textContent = item.use;
        useInput.appendChild(option);
      });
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
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'ai-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ai-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try { text = resultText(platformInput.value, useInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(iconVisual(platformInput.value));
    }

    function clearAll() {
      platformInput.value = 'ios';
      fillUses('ios');
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      platformInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(platformInput);
    bindKeys(useInput);

    platformInput.addEventListener('change', function () {
      fillUses(platformInput.value);
    });

    root.querySelector('#ai-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ai-clear').addEventListener('click', clearAll);
    root.querySelector('#ai-example').addEventListener('click', function () {
      platformInput.value = 'ios';
      fillUses('ios');
      useInput.value = 'App Store icon';
      calculateNow();
    });
    root.querySelector('#ai-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ai-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'app-icon-size-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
