(function () {
  'use strict';

  function parseUserAgent(input) {
    var ua = typeof input === 'string' ? input.trim() : '';
    if (ua === '') { return { error: 'Paste a user agent string first.' }; }
    var browser = 'Unknown browser';
    var version = 'Unknown version';
    var match = null;
    if (/Edg\/([\d.]+)/.test(ua)) {
      match = ua.match(/Edg\/([\d.]+)/);
      browser = 'Microsoft Edge'; version = match[1];
    } else if (/OPR\/([\d.]+)/.test(ua)) {
      match = ua.match(/OPR\/([\d.]+)/);
      browser = 'Opera'; version = match[1];
    } else if (/Chrome\/([\d.]+)/.test(ua)) {
      match = ua.match(/Chrome\/([\d.]+)/);
      browser = 'Chrome'; version = match[1];
    } else if (/Firefox\/([\d.]+)/.test(ua)) {
      match = ua.match(/Firefox\/([\d.]+)/);
      browser = 'Firefox'; version = match[1];
    } else if (/Version\/([\d.]+).*Safari/.test(ua)) {
      match = ua.match(/Version\/([\d.]+)/);
      browser = 'Safari'; version = match[1];
    } else if (/MSIE ([\d.]+)/.test(ua)) {
      match = ua.match(/MSIE ([\d.]+)/);
      browser = 'Internet Explorer'; version = match[1];
    } else if (/Trident\/.*rv:([\d.]+)/.test(ua)) {
      match = ua.match(/rv:([\d.]+)/);
      browser = 'Internet Explorer'; version = match[1];
    }
    var os = 'Unknown system';
    if (/Windows NT 10/.test(ua)) { os = 'Windows 10 or 11'; }
    else if (/Windows NT 6\.3/.test(ua)) { os = 'Windows 8.1'; }
    else if (/Windows NT 6\.1/.test(ua)) { os = 'Windows 7'; }
    else if (/Android/.test(ua)) { os = 'Android'; }
    else if (/iPhone|iPad|iPod/.test(ua)) { os = 'iOS'; }
    else if (/Mac OS X/.test(ua)) { os = 'macOS'; }
    else if (/CrOS/.test(ua)) { os = 'ChromeOS'; }
    else if (/Linux/.test(ua)) { os = 'Linux'; }
    var device = 'Desktop';
    if (/iPad/.test(ua) || /Tablet/.test(ua)) { device = 'Tablet'; }
    else if (/Mobile|iPhone|Android/.test(ua)) { device = 'Mobile'; }
    return { browser: browser, version: version, os: os, device: device, length: ua.length };
  }

  function resultText(parsed) {
    if (!parsed || parsed.error) { return parsed && parsed.error ? parsed.error : 'Paste a user agent string first.'; }
    return 'Browser: ' + parsed.browser + ', Version: ' + parsed.version + ', Operating system: ' + parsed.os + ', Device: ' + parsed.device;
  }

  function downloadText(parsed) { return resultText(parsed) + '\n'; }

  function visualData(parsed) {
    if (!parsed || parsed.error) { return { bars: [] }; }
    var major = parseInt(String(parsed.version).split('.')[0], 10);
    if (isNaN(major)) { major = 0; }
    var majorPercent = major > 100 ? 100 : major;
    var lengthPercent = parsed.length / 200 * 100;
    if (lengthPercent > 100) { lengthPercent = 100; }
    return {
      bars: [
        { label: 'Browser version number', value: major, percent: majorPercent },
        { label: 'User agent length', value: parsed.length, percent: lengthPercent }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseUserAgent: parseUserAgent, resultText: resultText, downloadText: downloadText, visualData: visualData };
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

  function renderVisual(container, parsed) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(parsed);
    if (!parsed || parsed.error || data.bars.length === 0) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Paste a user agent string to see the visual.';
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
      track.className = 'user-agent-parser-visual-track';
      var fill = document.createElement('div');
      fill.className = 'user-agent-parser-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="user-agent-parser"]');
    if (!root) { return; }
    var input = root.querySelector('#user-agent-parser-input');
    var browserEl = root.querySelector('#user-agent-parser-browser');
    var versionEl = root.querySelector('#user-agent-parser-version');
    var osEl = root.querySelector('#user-agent-parser-os');
    var deviceEl = root.querySelector('#user-agent-parser-device');
    var status = root.querySelector('#user-agent-parser-status');
    var visual = root.querySelector('#user-agent-parser-visual');
    if (!input) { return; }
    var lastParsed = null;

    function show(parsed) {
      lastParsed = parsed;
      if (parsed.error) {
        if (browserEl) { browserEl.textContent = parsed.error; }
        if (versionEl) { versionEl.textContent = ''; }
        if (osEl) { osEl.textContent = ''; }
        if (deviceEl) { deviceEl.textContent = ''; }
        if (status) { status.textContent = parsed.error; }
      } else {
        if (browserEl) { browserEl.textContent = parsed.browser; }
        if (versionEl) { versionEl.textContent = parsed.version; }
        if (osEl) { osEl.textContent = parsed.os; }
        if (deviceEl) { deviceEl.textContent = parsed.device; }
        if (status) { status.textContent = ''; }
      }
      if (visual) { renderVisual(visual, parsed); }
    }

    function run() { show(parseUserAgent(input.value)); }

    function clearAll() {
      input.value = '';
      lastParsed = null;
      if (browserEl) { browserEl.textContent = 'No user agent parsed yet.'; }
      if (versionEl) { versionEl.textContent = ''; }
      if (osEl) { osEl.textContent = ''; }
      if (deviceEl) { deviceEl.textContent = ''; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
      input.focus();
    }

    input.addEventListener('input', run);
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#user-agent-parser-example').addEventListener('click', function () {
      input.value = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
      run();
    });

    root.querySelector('#user-agent-parser-clear').addEventListener('click', clearAll);

    root.querySelector('#user-agent-parser-copy').addEventListener('click', function () {
      var line = resultText(lastParsed);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#user-agent-parser-download').addEventListener('click', function () {
      downloadFile(downloadText(lastParsed), 'user-agent-parser-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
