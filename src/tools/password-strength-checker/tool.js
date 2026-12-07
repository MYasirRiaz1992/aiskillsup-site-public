(function () {
  'use strict';

  var COMMON = ['password', '123456', '12345678', '12345', '123123', 'qwerty', 'abc123', 'letmein', 'admin', 'welcome', 'monkey', 'dragon', '111111', '1234', 'iloveyou', 'sunshine', 'princess', 'football'];
  var SEQUENCES = ['012', '123', '234', '345', '456', '567', '678', '789', '890', 'abc', 'bcd', 'cde', 'def', 'xyz', '987', '876', '765', '654', '543', '432', '321', '210', 'zyx'];

  function hasClass(password, pattern) { return pattern.test(password); }

  function scorePassword(password) {
    if (typeof password !== 'string' || password === '') {
      return { score: 0, verdict: 'Weak', reason: 'Enter a password to check it.' };
    }
    var lower = password.toLowerCase();
    var length = password.length;
    var score = 0;
    if (length >= 16) { score += 40; }
    else if (length >= 12) { score += 30; }
    else if (length >= 8) { score += 20; }
    else if (length >= 6) { score += 10; }
    else { score += length * 2; }
    var classes = 0;
    if (hasClass(password, /[A-Z]/)) { classes++; }
    if (hasClass(password, /[a-z]/)) { classes++; }
    if (hasClass(password, /[0-9]/)) { classes++; }
    if (hasClass(password, /[^A-Za-z0-9]/)) { classes++; }
    score += classes * 10;
    var allSame = true;
    var i;
    for (i = 1; i < length; i++) {
      if (password[i] !== password[0]) { allSame = false; break; }
    }
    var common = false;
    for (i = 0; i < COMMON.length; i++) {
      if (lower.indexOf(COMMON[i]) !== -1) { common = true; break; }
    }
    var sequential = false;
    for (i = 0; i < SEQUENCES.length; i++) {
      if (lower.indexOf(SEQUENCES[i]) !== -1) { sequential = true; break; }
    }
    var repeated = /(.)\1\1/.test(password);
    if (allSame) { score = 5; }
    else {
      if (common) { score -= 20; }
      if (sequential) { score -= 10; }
      if (repeated) { score -= 5; }
    }
    if (score < 0) { score = 0; }
    if (score > 100) { score = 100; }
    var verdict;
    if (score < 30) { verdict = 'Weak'; }
    else if (score < 55) { verdict = 'Fair'; }
    else if (score < 80) { verdict = 'Good'; }
    else { verdict = 'Strong'; }
    var reason;
    if (allSame) {
      reason = 'Every character is the same, so it is easy to guess.';
    } else if (common) {
      reason = 'It holds a common word or pattern that attackers try first.';
    } else if (length < 8) {
      reason = 'It is too short, so a longer password would be much stronger.';
    } else if (classes < 2) {
      reason = 'It uses only one kind of character, so add another kind to make it stronger.';
    } else if (classes < 4 || length < 12) {
      reason = 'It is decent, but more length or another kind of character would make it stronger.';
    } else {
      reason = 'It is long and mixes several kinds of characters, which makes it hard to guess.';
    }
    return { score: score, verdict: verdict, reason: reason };
  }

  function strengthVisual(password) {
    if (typeof password !== 'string' || password === '') { return null; }
    var data = scorePassword(password);
    return { score: data.score, verdict: data.verdict, reason: data.reason };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { scorePassword: scorePassword, strengthVisual: strengthVisual };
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
    var root = document.querySelector('[data-tool-shell="password-strength-checker"]');
    if (!root) { return; }
    var input = root.querySelector('#psc-password');
    var result = root.querySelector('#psc-result');
    var error = root.querySelector('#psc-error');
    var status = root.querySelector('#psc-status');
    var visualEmpty = root.querySelector('#psc-visual-empty');
    var visualContent = root.querySelector('#psc-visual-content');
    var visualVerdict = root.querySelector('#psc-visual-verdict');
    var visualFill = root.querySelector('#psc-visual-fill');
    var visualReason = root.querySelector('#psc-visual-reason');
    if (!input || !result || !error || !status || !visualEmpty || !visualContent || !visualVerdict || !visualFill || !visualReason) { return; }
    var lastText = '';

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualVerdict.textContent = data.verdict + ': ' + data.score + ' out of 100';
      visualFill.style.width = data.score + '%';
      visualReason.textContent = data.reason;
    }

    function check() {
      error.textContent = '';
      status.textContent = '';
      if (input.value === '') {
        error.textContent = 'Type a password first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var data = scorePassword(input.value);
      result.textContent = data.verdict + ' (' + data.score + ' out of 100). ' + data.reason;
      lastText = result.textContent;
      renderVisual(strengthVisual(input.value));
    }
    root.querySelector('#psc-check').addEventListener('click', check);

    function clearAll() {
      input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      input.focus();
    }
    root.querySelector('#psc-clear').addEventListener('click', clearAll);

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') { event.preventDefault(); check(); }
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#psc-example').addEventListener('click', function () {
      input.value = 'Mango!River42Sun';
      check();
    });
    root.querySelector('#psc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastText, status, 'Result copied.');
    });
    root.querySelector('#psc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastText + '\n', 'password-strength-checker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
