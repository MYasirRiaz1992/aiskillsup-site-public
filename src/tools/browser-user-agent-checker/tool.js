(function () {
  'use strict';

  function parseUserAgent(ua) {
    if (ua === null || ua === undefined || String(ua).trim() === '') {
      throw new Error('Enter a user agent string, or press Detect my browser.');
    }
    var text = String(ua);
    var browser = 'Unknown browser';
    var version = 'Unknown version';
    var m;
    if (text.indexOf('Edg/') !== -1) {
      browser = 'Edge';
      m = /Edg\/([\d.]+)/.exec(text);
      if (m) { version = m[1]; }
    } else if (text.indexOf('OPR/') !== -1) {
      browser = 'Opera';
      m = /OPR\/([\d.]+)/.exec(text);
      if (m) { version = m[1]; }
    } else if (text.indexOf('Chrome/') !== -1) {
      browser = 'Chrome';
      m = /Chrome\/([\d.]+)/.exec(text);
      if (m) { version = m[1]; }
    } else if (text.indexOf('Firefox/') !== -1) {
      browser = 'Firefox';
      m = /Firefox\/([\d.]+)/.exec(text);
      if (m) { version = m[1]; }
    } else if (text.indexOf('Safari/') !== -1) {
      browser = 'Safari';
      m = /Version\/([\d.]+)/.exec(text);
      if (m) { version = m[1]; }
      else {
        m = /Safari\/([\d.]+)/.exec(text);
        if (m) { version = m[1]; }
      }
    }
    var os = 'Unknown operating system';
    if (text.indexOf('Windows NT 10') !== -1) { os = 'Windows 10 or 11'; }
    else if (text.indexOf('Windows NT 6.3') !== -1) { os = 'Windows 8.1'; }
    else if (text.indexOf('Windows NT 6.1') !== -1) { os = 'Windows 7'; }
    else if (text.indexOf('Windows') !== -1) { os = 'Windows'; }
    else if (text.indexOf('Android') !== -1) { os = 'Android'; }
    else if (text.indexOf('iPhone') !== -1 || text.indexOf('iPad') !== -1) { os = 'iOS'; }
    else if (text.indexOf('Mac OS X') !== -1) { os = 'macOS'; }
    else if (text.indexOf('Linux') !== -1) { os = 'Linux'; }
    else if (text.indexOf('CrOS') !== -1) { os = 'ChromeOS'; }
    var device = 'Desktop';
    if (text.indexOf('iPad') !== -1 || text.indexOf('Tablet') !== -1) { device = 'Tablet'; }
    else if (text.indexOf('Mobi') !== -1 || text.indexOf('iPhone') !== -1 || text.indexOf('Android') !== -1) { device = 'Mobile'; }
    var isMobile = device === 'Mobile';
    return { browser: browser, version: version, os: os, device: device, isMobile: isMobile, userAgent: text };
  }

  function userAgentResultText(ua) {
    var p = parseUserAgent(ua);
    return 'Browser: ' + p.browser + ' ' + p.version + '. Operating system: ' + p.os + '. Device type: ' + p.device + '. This only shows the current browser information from the user agent string.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseUserAgent: parseUserAgent, userAgentResultText: userAgentResultText };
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
    var root = document.querySelector('[data-tool-shell="browser-user-agent-checker"]');
    if (!root) { return; }
    var input = root.querySelector('#ua-input');
    var result = root.querySelector('#ua-result');
    var error = root.querySelector('#ua-error');
    var status = root.querySelector('#ua-status');
    var visualEmpty = root.querySelector('#ua-visual-empty');
    var visualContent = root.querySelector('#ua-visual-content');
    var visualText = root.querySelector('#ua-visual-text');
    if (!input || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) { visualEmpty.hidden = false; visualContent.hidden = true; return; }
      visualEmpty.hidden = true; visualContent.hidden = false; visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var parsed;
      try {
        text = userAgentResultText(input.value);
        parsed = parseUserAgent(input.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual('Browser ' + parsed.browser + ' ' + parsed.version + ' on ' + parsed.os + ', device type ' + parsed.device + '. The user agent string is a short text label the browser sends, and it can be changed, so treat it as a hint, not as proof of identity.');
    }

    function clearAll() {
      input.value = '';
      result.textContent = ''; error.textContent = ''; status.textContent = '';
      renderVisual(null);
      input.focus();
    }

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); calculateNow(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ua-detect').addEventListener('click', function () {
      if (typeof navigator !== 'undefined' && navigator.userAgent) {
        input.value = navigator.userAgent;
        calculateNow();
      } else {
        error.textContent = 'This browser did not share a user agent string.';
      }
    });
    root.querySelector('#ua-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ua-clear').addEventListener('click', clearAll);
    root.querySelector('#ua-example').addEventListener('click', function () {
      input.value = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
      calculateNow();
    });
    root.querySelector('#ua-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ua-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'browser-user-agent-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
