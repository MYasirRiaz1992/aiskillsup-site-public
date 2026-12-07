(function () {
  'use strict';

  function buildPolicy(options) {
    var opts = options || {};
    var length = parseInt(opts.minLength, 10);
    var expiry = parseInt(opts.expiryDays, 10);
    var lockout = parseInt(opts.lockoutTries, 10);
    if (isNaN(length) || length < 8 || length > 64) {
      return { error: 'Minimum length must be a whole number from 8 to 64.', value: '' };
    }
    if (isNaN(expiry) || expiry < 0 || expiry > 365) {
      return { error: 'Expiry must be a whole number from 0 to 365 days.', value: '' };
    }
    if (isNaN(lockout) || lockout < 1 || lockout > 20) {
      return { error: 'Lockout must be a whole number from 1 to 20 tries.', value: '' };
    }
    var types = [];
    if (opts.uppercase) { types.push('uppercase letters (A to Z)'); }
    if (opts.lowercase) { types.push('lowercase letters (a to z)'); }
    if (opts.numbers) { types.push('numbers (0 to 9)'); }
    if (opts.symbols) { types.push('symbols such as !, @ and #'); }
    if (types.length === 0) {
      return { error: 'Pick at least one required character type.', value: '' };
    }
    var lines = [];
    lines.push('Password Policy');
    lines.push('');
    lines.push('1. Minimum length: ' + length + ' characters.');
    lines.push('2. Required character types: ' + types.join(', ') + '.');
    lines.push('3. Password expiry: ' + (expiry === 0 ? 'passwords do not expire' : 'passwords expire after ' + expiry + ' days') + '.');
    lines.push('4. Lockout: the account is locked after ' + lockout + ' failed tries.');
    lines.push('5. Do not reuse your last 5 passwords.');
    lines.push('6. Do not share your password with anyone.');
    return { error: '', value: lines.join('\n'), minLength: length, expiryDays: expiry, lockoutTries: lockout, typeCount: types.length };
  }

  function resultText(parsed) {
    if (!parsed || parsed.error) {
      return parsed && parsed.error ? parsed.error : 'Fill in the values first.';
    }
    return parsed.value;
  }

  function downloadText(parsed) {
    return resultText(parsed) + '\n';
  }

  function visualData(parsed) {
    if (!parsed || parsed.error) {
      return { bars: [] };
    }
    var biggest = Math.max(parsed.minLength, parsed.expiryDays, parsed.lockoutTries, parsed.typeCount, 1);
    return {
      bars: [
        { label: 'Minimum length', value: parsed.minLength, percent: parsed.minLength / biggest * 100 },
        { label: 'Character types', value: parsed.typeCount, percent: parsed.typeCount / biggest * 100 },
        { label: 'Expiry in days', value: parsed.expiryDays, percent: parsed.expiryDays / biggest * 100 },
        { label: 'Lockout after tries', value: parsed.lockoutTries, percent: parsed.lockoutTries / biggest * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildPolicy: buildPolicy, resultText: resultText, downloadText: downloadText, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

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
      emptyLine.textContent = 'Fill in the values to see the counts.';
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
      track.className = 'password-policy-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'password-policy-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="password-policy-generator"]');
    if (!root) { return; }
    var lengthInput = root.querySelector('#password-policy-generator-length');
    var upper = root.querySelector('#password-policy-generator-upper');
    var lower = root.querySelector('#password-policy-generator-lower');
    var numbers = root.querySelector('#password-policy-generator-numbers');
    var symbols = root.querySelector('#password-policy-generator-symbols');
    var expiryInput = root.querySelector('#password-policy-generator-expiry');
    var lockoutInput = root.querySelector('#password-policy-generator-lockout');
    var result = root.querySelector('#password-policy-generator-result');
    var status = root.querySelector('#password-policy-generator-status');
    var visual = root.querySelector('#password-policy-generator-visual');
    if (!lengthInput || !result) { return; }

    function readOptions() {
      return {
        minLength: lengthInput.value,
        uppercase: upper.checked,
        lowercase: lower.checked,
        numbers: numbers.checked,
        symbols: symbols.checked,
        expiryDays: expiryInput.value,
        lockoutTries: lockoutInput.value
      };
    }

    function show() {
      var parsed = buildPolicy(readOptions());
      if (parsed.error) {
        result.textContent = parsed.error;
        if (visual) { renderVisual(visual, parsed); }
        return parsed;
      }
      result.textContent = parsed.value;
      if (visual) { renderVisual(visual, parsed); }
      return parsed;
    }

    function clearAll() {
      lengthInput.value = '12';
      upper.checked = true;
      lower.checked = true;
      numbers.checked = true;
      symbols.checked = false;
      expiryInput.value = '90';
      lockoutInput.value = '5';
      result.textContent = 'Fill in the values to see the policy.';
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    var fields = [lengthInput, upper, lower, numbers, symbols, expiryInput, lockoutInput];
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener('change', show);
      fields[i].addEventListener('input', show);
    }

    root.querySelector('#password-policy-generator-example').addEventListener('click', function () {
      lengthInput.value = '12';
      upper.checked = true;
      lower.checked = true;
      numbers.checked = true;
      symbols.checked = true;
      expiryInput.value = '90';
      lockoutInput.value = '5';
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#password-policy-generator-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#password-policy-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'password-policy.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#password-policy-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { show(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    show();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
