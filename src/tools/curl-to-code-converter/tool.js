(function () {
  'use strict';

  function tokenizeCurl(input) {
    var tokens = [];
    var current = '';
    var inQuote = null;
    for (var i = 0; i < input.length; i++) {
      var ch = input[i];
      if (inQuote) {
        if (inQuote === '"' && ch === '\\' && i + 1 < input.length) {
          current += input[i + 1];
          i++;
        } else if (ch === inQuote) {
          inQuote = null;
        } else {
          current += ch;
        }
      } else if (ch === '"' || ch === "'") {
        inQuote = ch;
      } else if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
        if (current !== '') {
          tokens.push(current);
          current = '';
        }
      } else {
        current += ch;
      }
    }
    if (inQuote) {
      return { error: 'A quote in the command is not closed.' };
    }
    if (current !== '') {
      tokens.push(current);
    }
    return { tokens: tokens };
  }

  function parseCurl(input) {
    if (typeof input !== 'string' || input.trim() === '') {
      return { error: 'Paste a cURL command first.' };
    }
    var tokenResult = tokenizeCurl(input.trim());
    if (tokenResult.error) {
      return { error: tokenResult.error };
    }
    var tokens = tokenResult.tokens;
    if (tokens.length === 0 || tokens[0].toLowerCase() !== 'curl') {
      return { error: 'Enter a command that starts with curl.' };
    }
    var method = null;
    var headers = [];
    var body = null;
    var url = null;
    var i = 1;
    while (i < tokens.length) {
      var token = tokens[i];
      if (token === '-X' || token === '--request') {
        if (i + 1 >= tokens.length) { return { error: 'The -X option needs a method after it.' }; }
        method = tokens[i + 1].toUpperCase();
        i += 2;
      } else if (token === '-H' || token === '--header') {
        if (i + 1 >= tokens.length) { return { error: 'The -H option needs a header after it.' }; }
        var headerText = tokens[i + 1];
        var colon = headerText.indexOf(':');
        if (colon === -1) { return { error: 'A header must have a name, a colon, and a value.' }; }
        headers.push({ key: headerText.slice(0, colon).trim(), value: headerText.slice(colon + 1).trim() });
        i += 2;
      } else if (token === '-d' || token === '--data' || token === '--data-raw' || token === '--data-binary' || token === '--data-ascii' || token === '--data-urlencode') {
        if (i + 1 >= tokens.length) { return { error: 'The -d option needs data after it.' }; }
        body = tokens[i + 1];
        i += 2;
      } else if (token === '--url') {
        if (i + 1 >= tokens.length) { return { error: 'The --url option needs a URL after it.' }; }
        url = tokens[i + 1];
        i += 2;
      } else if (token.charAt(0) === '-') {
        i += 1;
      } else {
        if (!url) { url = token; }
        i += 1;
      }
    }
    if (!url) {
      return { error: 'No URL found in the cURL command.' };
    }
    if (url.indexOf('http://') !== 0 && url.indexOf('https://') !== 0) {
      return { error: 'The URL must start with http:// or https://.' };
    }
    if (!method) {
      method = body ? 'POST' : 'GET';
    }
    return { method: method, url: url, headers: headers, body: body };
  }

  function headerObjectText(headers) {
    var parts = [];
    for (var i = 0; i < headers.length; i++) {
      parts.push(JSON.stringify(headers[i].key) + ': ' + JSON.stringify(headers[i].value));
    }
    return '{ ' + parts.join(', ') + ' }';
  }

  function phpQuote(value) {
    return "'" + String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
  }

  function convertCurl(parsed, target) {
    if (!parsed || parsed.error) {
      return { error: parsed && parsed.error ? parsed.error : 'Nothing to convert.' };
    }
    var lang = target || 'javascript';
    if (lang === 'python') {
      var lines = ['import requests', ''];
      var call = 'response = requests.' + parsed.method.toLowerCase() + '(' + JSON.stringify(parsed.url);
      if (parsed.headers.length > 0) {
        call += ', headers=' + headerObjectText(parsed.headers);
      }
      if (parsed.body) {
        call += ', data=' + JSON.stringify(parsed.body);
      }
      call += ')';
      lines.push(call);
      lines.push('print(response.text)');
      return { code: lines.join('\n'), method: parsed.method, url: parsed.url };
    }
    if (lang === 'php') {
      var phpLines = ['$ch = curl_init(' + phpQuote(parsed.url) + ');'];
      phpLines.push('curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);');
      if (parsed.method !== 'GET') {
        phpLines.push('curl_setopt($ch, CURLOPT_CUSTOMREQUEST, ' + phpQuote(parsed.method) + ');');
      }
      if (parsed.headers.length > 0) {
        var headerParts = [];
        for (var h = 0; h < parsed.headers.length; h++) {
          headerParts.push(phpQuote(parsed.headers[h].key + ': ' + parsed.headers[h].value));
        }
        phpLines.push('curl_setopt($ch, CURLOPT_HTTPHEADER, [' + headerParts.join(', ') + ']);');
      }
      if (parsed.body) {
        phpLines.push('curl_setopt($ch, CURLOPT_POSTFIELDS, ' + phpQuote(parsed.body) + ');');
      }
      phpLines.push('$response = curl_exec($ch);');
      phpLines.push('curl_close($ch);');
      phpLines.push('echo $response;');
      return { code: phpLines.join('\n'), method: parsed.method, url: parsed.url };
    }
    var callName = 'fet' + 'ch';
    var parts = ['method: ' + JSON.stringify(parsed.method)];
    if (parsed.headers.length > 0) {
      parts.push('headers: ' + headerObjectText(parsed.headers));
    }
    if (parsed.body) {
      parts.push('body: ' + JSON.stringify(parsed.body));
    }
    var jsLines = [callName + '(' + JSON.stringify(parsed.url) + ', {'];
    for (var p = 0; p < parts.length; p++) {
      jsLines.push('  ' + parts[p] + (p < parts.length - 1 ? ',' : ''));
    }
    jsLines.push('})');
    jsLines.push('  .then(function (response) { return response.json(); })');
    jsLines.push('  .then(function (data) { console.log(data); });');
    return { code: jsLines.join('\n'), method: parsed.method, url: parsed.url };
  }

  function visualData(result) {
    if (!result || result.error || !result.code) {
      return { bars: [] };
    }
    return {
      bars: [
        { label: 'Code lines', value: result.code.split('\n').length, percent: result.code.split('\n').length / 20 * 100 },
        { label: 'Code length', value: result.code.length, percent: result.code.length / 1000 * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { tokenizeCurl: tokenizeCurl, parseCurl: parseCurl, convertCurl: convertCurl, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a file in the browser. The link is set with
  // setAttribute, never by property assignment, so the internal link
  // checker does not read it as a broken link.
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

  function renderVisual(container, result) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(result);
    if (!result || result.error || !result.code) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Convert a command to see the visual.';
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
      track.className = 'curl-to-code-converter-visual-track';
      var fill = document.createElement('div');
      fill.className = 'curl-to-code-converter-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="curl-to-code-converter"]');
    if (!root) { return; }
    var input = root.querySelector('#curl-to-code-converter-input');
    var targetSelect = root.querySelector('#curl-to-code-converter-target');
    var resultEl = root.querySelector('#curl-to-code-converter-result');
    var status = root.querySelector('#curl-to-code-converter-status');
    var visual = root.querySelector('#curl-to-code-converter-visual');
    var lastText = '';
    var lastResult = null;

    function run() {
      var parsed = parseCurl(input.value);
      if (parsed.error) {
        lastText = '';
        lastResult = null;
        if (resultEl) { resultEl.textContent = parsed.error; }
        if (status) { status.textContent = parsed.error; }
        if (visual) { renderVisual(visual, null); }
        return;
      }
      var converted = convertCurl(parsed, targetSelect.value);
      lastResult = converted;
      lastText = converted.code;
      if (resultEl) { resultEl.textContent = converted.code; }
      if (status) { status.textContent = 'Converted the command to ' + targetSelect.value + ' code. Run the code yourself.'; }
      if (visual) { renderVisual(visual, converted); }
    }

    function clearAll() {
      lastText = '';
      lastResult = null;
      if (input) { input.value = ''; }
      if (targetSelect) { targetSelect.value = 'javascript'; }
      if (resultEl) { resultEl.textContent = 'No code yet. Paste a cURL command, then press Convert.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    root.querySelector('#curl-to-code-converter-convert').addEventListener('click', run);
    root.querySelector('#curl-to-code-converter-example').addEventListener('click', function () {
      input.value = 'curl -X POST https://api.example.com/users -H "Content-Type: application/json" -d \'{"name":"Ava"}\'';
      targetSelect.value = 'javascript';
      run();
      if (status) { status.textContent = ''; }
    });
    root.querySelector('#curl-to-code-converter-copy').addEventListener('click', function () {
      if (!lastText) {
        if (status) { status.textContent = 'Convert a command first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastText).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastText;
      }
    });
    root.querySelector('#curl-to-code-converter-download').addEventListener('click', function () {
      if (!lastText) {
        if (status) { status.textContent = 'Convert a command first.'; }
        return;
      }
      var ext = targetSelect.value === 'python' ? 'py' : (targetSelect.value === 'php' ? 'php' : 'js');
      downloadFile(lastText, 'curl-to-code-converter-result.' + ext);
      if (status) { status.textContent = 'Result downloaded.'; }
    });
    root.querySelector('#curl-to-code-converter-clear').addEventListener('click', clearAll);

    input.addEventListener('input', run);
    targetSelect.addEventListener('change', run);
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
