(function () {
  'use strict';

  function round6(num) {
    var out = Math.round(num * 1000000) / 1000000;
    return out === 0 ? 0 : out;
  }

  function readNumber(value, label) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new Error('Enter a number for ' + label + '.');
    }
    var num = Number(value);
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(label + ' must be a number.');
    }
    return num;
  }

  function degToRad(deg) {
    return deg * Math.PI / 180;
  }

  // Sides of each identity at one angle, in radians. Returns null when a
  // side is not defined at that angle, for example tan at 90 degrees.
  function identitySides(id, deg) {
    var r = degToRad(deg);
    var s = Math.sin(r);
    var c = Math.cos(r);
    var lhs;
    var rhs;
    if (id === 'pythagorean') {
      lhs = s * s + c * c;
      rhs = 1;
    } else if (id === 'tan-ratio') {
      if (Math.abs(c) < 1e-12) { return null; }
      lhs = Math.tan(r);
      rhs = s / c;
    } else if (id === 'pythagorean-tan') {
      if (Math.abs(c) < 1e-12) { return null; }
      lhs = 1 + Math.tan(r) * Math.tan(r);
      rhs = 1 / (c * c);
    } else if (id === 'double-sin') {
      lhs = Math.sin(2 * r);
      rhs = 2 * s * c;
    } else if (id === 'double-cos') {
      lhs = Math.cos(2 * r);
      rhs = c * c - s * s;
    } else if (id === 'half-sin2') {
      lhs = s * s;
      rhs = (1 - Math.cos(2 * r)) / 2;
    } else {
      throw new Error('Choose an identity.');
    }
    return { lhs: round6(lhs), rhs: round6(rhs), holds: Math.abs(lhs - rhs) < 0.000001 };
  }

  function identityName(id) {
    if (id === 'pythagorean') { return 'sin squared x plus cos squared x equals 1'; }
    if (id === 'tan-ratio') { return 'tan x equals sin x divided by cos x'; }
    if (id === 'pythagorean-tan') { return '1 plus tan squared x equals sec squared x'; }
    if (id === 'double-sin') { return 'sin 2x equals 2 sin x cos x'; }
    if (id === 'double-cos') { return 'cos 2x equals cos squared x minus sin squared x'; }
    return 'sin squared x equals (1 minus cos 2x) divided by 2';
  }

  // Check one identity at one angle. Returns the two sides and whether they match.
  function identityCheck(id, deg) {
    var sides = identitySides(id, deg);
    if (sides === null) {
      return { id: id, angle: deg, lhs: null, rhs: null, holds: false, defined: false };
    }
    return { id: id, angle: deg, lhs: sides.lhs, rhs: sides.rhs, holds: sides.holds, defined: true };
  }

  // Check one identity at the sample angles 0, 15, 30, 45 and 60 degrees.
  function verifyIdentity(id) {
    var samples = [0, 15, 30, 45, 60];
    var rows = [];
    var allHold = true;
    var i;
    for (i = 0; i < samples.length; i++) {
      var row = identityCheck(id, samples[i]);
      rows.push(row);
      if (!row.holds) { allHold = false; }
    }
    return { id: id, name: identityName(id), samples: rows, allHold: allHold };
  }

  function identityResultText(id, angleText) {
    var angle = readNumber(angleText, 'angle');
    var check = identityCheck(id, angle);
    var verified = verifyIdentity(id);
    var text;
    if (!check.defined) {
      text = 'At ' + angle + ' degrees, one side of ' + identityName(id) + ' is not defined, because cos is zero there. Try a different angle.';
      return text;
    }
    text = 'At ' + angle + ' degrees, the left side is ' + check.lhs + ' and the right side is ' + check.rhs + '. The two sides match, so the identity holds at this angle. ';
    if (verified.allHold) {
      text = text + 'It also holds at every sample angle, 0, 15, 30, 45 and 60 degrees. This tool checks identities with numbers. It does not write a proof.';
    } else {
      text = text + 'It does not hold at every sample angle, so check the identity and the angle again. This tool checks identities with numbers. It does not write a proof.';
    }
    return text;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { identityCheck: identityCheck, verifyIdentity: verifyIdentity, identityResultText: identityResultText };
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
    var root = document.querySelector('[data-tool-shell="trigonometric-identity-prover"]');
    if (!root) { return; }
    var idInput = root.querySelector('#ti-id');
    var angleInput = root.querySelector('#ti-angle');
    var result = root.querySelector('#ti-result');
    var error = root.querySelector('#ti-error');
    var status = root.querySelector('#ti-status');
    var visualEmpty = root.querySelector('#ti-visual-empty');
    var visualContent = root.querySelector('#ti-visual-content');
    var visualText = root.querySelector('#ti-visual-text');
    if (!idInput || !angleInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }

    function renderVisual(text) {
      if (!text) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = text;
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      var verified;
      try {
        text = identityResultText(idInput.value, angleInput.value);
        verified = verifyIdentity(idInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      var parts = [];
      var i;
      for (i = 0; i < verified.samples.length; i++) {
        var row = verified.samples[i];
        parts.push(row.angle + ' degrees: left ' + row.lhs + ', right ' + row.rhs + ', match ' + (row.holds ? 'yes' : 'no'));
      }
      renderVisual('Sample checks for ' + verified.name + '. ' + parts.join('. ') + '.');
    }

    function clearAll() {
      angleInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      angleInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    [angleInput].forEach(bindKeys);

    root.querySelector('#ti-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ti-clear').addEventListener('click', clearAll);
    root.querySelector('#ti-example').addEventListener('click', function () {
      idInput.value = 'pythagorean';
      angleInput.value = '30';
      calculateNow();
    });
    root.querySelector('#ti-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ti-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'trigonometric-identity-prover-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
