(function () {
  'use strict';

  function isPrime(n) {
    var num = Number(n);
    var i;
    if (!isFinite(num) || Math.floor(num) !== num || num < 2) { return false; }
    if (num === 2) { return true; }
    if (num % 2 === 0) { return false; }
    for (i = 3; i * i <= num; i = i + 2) {
      if (num % i === 0) { return false; }
    }
    return true;
  }

  function primesUpTo(limit) {
    var top = Number(limit);
    if (!isFinite(top) || Math.floor(top) !== top) {
      throw new Error('Type a whole number for the limit.');
    }
    if (top < 2) {
      throw new Error('Type a number of 2 or more, because 2 is the smallest prime.');
    }
    if (top > 10000) {
      throw new Error('Type a number of 10000 or less to keep the list short enough to read.');
    }
    var primes = [];
    var i;
    for (i = 2; i <= top; i++) {
      if (isPrime(i)) { primes.push(i); }
    }
    return primes;
  }

  function primeDetail(limit) {
    var primes = primesUpTo(limit);
    return {
      limit: Number(limit),
      primes: primes,
      count: primes.length,
      largest: primes.length > 0 ? primes[primes.length - 1] : null,
      smallest: primes.length > 0 ? primes[0] : null
    };
  }

  function primeText(detail) {
    var lines = [];
    lines.push('Primes up to ' + detail.limit + ': ' + detail.primes.join(', ') + '.');
    lines.push('Count: ' + detail.count + '. Smallest prime: ' + detail.smallest + '. Largest prime: ' + detail.largest + '.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { isPrime: isPrime, primesUpTo: primesUpTo, primeDetail: primeDetail, primeText: primeText };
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

  function drawVisual(visual, detail) {
    while (visual.firstChild) { visual.removeChild(visual.firstChild); }
    var wrap = document.createElement('div');
    wrap.setAttribute('class', 'pg-chips');
    var i;
    var chip;
    for (i = 0; i < detail.primes.length; i++) {
      chip = document.createElement('span');
      chip.setAttribute('class', 'pg-chip');
      chip.textContent = String(detail.primes[i]);
      wrap.appendChild(chip);
    }
    var note = document.createElement('p');
    note.textContent = 'Count: ' + detail.count + '. The chips above show every prime up to ' + detail.limit + '.';
    visual.appendChild(wrap);
    visual.appendChild(note);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="prime-number-generator"]');
    if (!root) { return; }
    var limitInput = root.querySelector('#pg-limit');
    var result = root.querySelector('#pg-result');
    var error = root.querySelector('#pg-error');
    var status = root.querySelector('#pg-status');
    var visual = root.querySelector('#pg-visual');
    if (!limitInput || !result || !error || !status || !visual) { return; }

    function findNow() {
      error.textContent = '';
      status.textContent = '';
      var detail;
      try {
        detail = primeDetail(limitInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        while (visual.firstChild) { visual.removeChild(visual.firstChild); }
        return;
      }
      result.textContent = primeText(detail);
      drawVisual(visual, detail);
      status.textContent = 'Primes found.';
    }

    function clearAll() {
      limitInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      limitInput.focus();
    }

    limitInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#pg-find').addEventListener('click', findNow);
    root.querySelector('#pg-clear').addEventListener('click', clearAll);
    root.querySelector('#pg-example').addEventListener('click', function () {
      limitInput.value = '20';
      findNow();
    });
    root.querySelector('#pg-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pg-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'prime-number-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
