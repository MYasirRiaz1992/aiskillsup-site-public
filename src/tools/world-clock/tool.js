(function () {
  'use strict';

  var CITIES = [
    { key: 'newYork', name: 'New York', zone: 'America/New_York' },
    { key: 'london', name: 'London', zone: 'Europe/London' },
    { key: 'tokyo', name: 'Tokyo', zone: 'Asia/Tokyo' },
    { key: 'karachi', name: 'Karachi', zone: 'Asia/Karachi' }
  ];

  function formatTimeInZone(date, zone) {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
      throw new Error('Enter a valid date.');
    }
    if (typeof zone !== 'string' || zone === '') {
      throw new Error('Enter a valid time zone.');
    }
    var formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: zone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23'
    });
    var parts = formatter.formatToParts(date);
    var values = {};
    var i;
    for (i = 0; i < parts.length; i++) {
      values[parts[i].type] = parts[i].value;
    }
    return values.hour + ':' + values.minute + ':' + values.second;
  }

  function cityTimes(date) {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
      throw new Error('Enter a valid date.');
    }
    var out = {};
    var i;
    for (i = 0; i < CITIES.length; i++) {
      out[CITIES[i].key] = formatTimeInZone(date, CITIES[i].zone);
    }
    return out;
  }

  function resultText(date) {
    var times = cityTimes(date);
    return 'New York ' + times.newYork + '. London ' + times.london + '. Tokyo ' + times.tokyo + '. Karachi ' + times.karachi + '.';
  }

  function toolVisual(date) {
    var useDate = date === undefined ? new Date() : date;
    var text;
    try { text = resultText(useDate); } catch (e) { return null; }
    return { text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatTimeInZone: formatTimeInZone, cityTimes: cityTimes, resultText: resultText, toolVisual: toolVisual };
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
    var root = document.querySelector('[data-tool-shell="world-clock"]');
    if (!root) { return; }
    var result = root.querySelector('#wc-result');
    var error = root.querySelector('#wc-error');
    var status = root.querySelector('#wc-status');
    var visualEmpty = root.querySelector('#wc-visual-empty');
    var visualContent = root.querySelector('#wc-visual-content');
    var visualText = root.querySelector('#wc-visual-text');
    var visualNewYork = root.querySelector('#wc-visual-new-york');
    var visualLondon = root.querySelector('#wc-visual-london');
    var visualTokyo = root.querySelector('#wc-visual-tokyo');
    var visualKarachi = root.querySelector('#wc-visual-karachi');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualNewYork || !visualLondon || !visualTokyo || !visualKarachi) { return; }
    var timerId = null;
    var fixedDate = null;

    function renderVisual(date) {
      var visual = toolVisual(date);
      if (!visual) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        visualText.textContent = '';
        visualNewYork.textContent = '';
        visualLondon.textContent = '';
        visualTokyo.textContent = '';
        visualKarachi.textContent = '';
        return;
      }
      var times = cityTimes(date);
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = visual.text;
      visualNewYork.textContent = 'New York ' + times.newYork;
      visualLondon.textContent = 'London ' + times.london;
      visualTokyo.textContent = 'Tokyo ' + times.tokyo;
      visualKarachi.textContent = 'Karachi ' + times.karachi;
    }

    function showTime(date) {
      var text;
      try { text = resultText(date); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      error.textContent = '';
      result.textContent = text;
      renderVisual(date);
    }

    function stopClock() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function showNow() {
      fixedDate = null;
      stopClock();
      showTime(new Date());
      timerId = window.setInterval(function () {
        showTime(new Date());
      }, 1000);
    }

    function clearAll() {
      stopClock();
      fixedDate = null;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      showNow();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); showNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(root.querySelector('#wc-now'));
    bindKeys(root.querySelector('#wc-example'));

    root.querySelector('#wc-now').addEventListener('click', showNow);
    root.querySelector('#wc-clear').addEventListener('click', clearAll);
    root.querySelector('#wc-example').addEventListener('click', function () {
      stopClock();
      fixedDate = new Date(Date.UTC(2026, 11, 6, 12, 0, 0));
      showTime(fixedDate);
      status.textContent = 'Example time shown for 2026-12-06 12:00:00 UTC.';
    });
    root.querySelector('#wc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'world-clock-result.txt');
      status.textContent = 'Result downloaded.';
    });

    showNow();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
