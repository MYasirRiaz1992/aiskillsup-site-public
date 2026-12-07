(function () {
  'use strict';

  var SYMBOLS = ['CHERRY', 'LEMON', 'BELL', 'STAR', 'SEVEN', 'BAR'];
  var SPIN_COST = 10;
  var START_CREDITS = 100;

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t = t ^ (t + Math.imul(t ^ (t >>> 7), t | 61));
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function spinReels(randomFn) {
    var reels = [];
    var i = 0;
    for (i = 0; i < 3; i++) {
      reels.push(SYMBOLS[Math.floor(randomFn() * SYMBOLS.length)]);
    }
    return reels;
  }

  function spinWithSeed(seed) {
    return spinReels(mulberry32(seed));
  }

  function scoreSpin(reels) {
    if (reels[0] === reels[1] && reels[1] === reels[2]) {
      return { kind: 'jackpot', credits: 100 };
    }
    if (reels[0] === reels[1] || reels[1] === reels[2] || reels[0] === reels[2]) {
      return { kind: 'pair', credits: 20 };
    }
    return { kind: 'none', credits: 0 };
  }

  function spinText(reels, score, creditsLeft) {
    var lines = [];
    lines.push('Reels: ' + reels[0] + ', ' + reels[1] + ', ' + reels[2] + '.');
    if (score.kind === 'jackpot') {
      lines.push('Three matching symbols. Jackpot. You won ' + score.credits + ' credits.');
    } else if (score.kind === 'pair') {
      lines.push('Two matching symbols. You won ' + score.credits + ' credits.');
    } else {
      lines.push('No match this time. You won 0 credits.');
    }
    lines.push('Credits left: ' + creditsLeft + '.');
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SYMBOLS: SYMBOLS, mulberry32: mulberry32, spinReels: spinReels, spinWithSeed: spinWithSeed, scoreSpin: scoreSpin, spinText: spinText, SPIN_COST: SPIN_COST, START_CREDITS: START_CREDITS };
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
    var root = document.querySelector('[data-tool-shell="slot-machine"]');
    if (!root) { return; }
    var seedInput = root.querySelector('#sm-seed');
    var reelEls = [root.querySelector('#sm-reel-1'), root.querySelector('#sm-reel-2'), root.querySelector('#sm-reel-3')];
    var creditsEl = root.querySelector('#sm-credits');
    var result = root.querySelector('#sm-result');
    var error = root.querySelector('#sm-error');
    var status = root.querySelector('#sm-status');
    if (!seedInput || !reelEls[0] || !reelEls[1] || !reelEls[2] || !creditsEl || !result || !error || !status) { return; }
    var credits = START_CREDITS;

    function showCredits() {
      creditsEl.textContent = 'Credits: ' + credits + '.';
    }

    function doSpin(reels) {
      var score = scoreSpin(reels);
      credits = credits - SPIN_COST + score.credits;
      reelEls[0].textContent = reels[0];
      reelEls[1].textContent = reels[1];
      reelEls[2].textContent = reels[2];
      result.textContent = spinText(reels, score, credits);
      showCredits();
      if (score.kind === 'jackpot') {
        status.textContent = 'Jackpot. You won 100 credits.';
      } else if (score.kind === 'pair') {
        status.textContent = 'A pair. You won 20 credits.';
      } else {
        status.textContent = 'No win this time.';
      }
    }

    function spinNow() {
      error.textContent = '';
      status.textContent = '';
      if (credits < SPIN_COST) {
        error.textContent = 'You are out of credits. Press Clear to start again with 100 credits.';
        return;
      }
      var seedText = seedInput.value.trim();
      if (seedText !== '') {
        var seed = Number(seedText);
        if (!isFinite(seed) || Math.floor(seed) !== seed) {
          error.textContent = 'Enter a whole number for the seed, or leave it empty for a random spin.';
          return;
        }
        doSpin(spinWithSeed(seed));
      } else {
        doSpin(spinReels(Math.random));
      }
    }

    function clearAll() {
      credits = START_CREDITS;
      seedInput.value = '';
      reelEls[0].textContent = 'SEVEN';
      reelEls[1].textContent = 'SEVEN';
      reelEls[2].textContent = 'SEVEN';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      showCredits();
      seedInput.focus();
    }

    root.querySelector('#sm-spin').addEventListener('click', spinNow);
    root.querySelector('#sm-clear').addEventListener('click', clearAll);
    root.querySelector('#sm-example').addEventListener('click', function () {
      credits = START_CREDITS;
      seedInput.value = '42';
      spinNow();
      status.textContent = 'Seeded spin with seed 42. The same seed always gives the same reels.';
    });
    root.querySelector('#sm-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#sm-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'slot-machine-result.txt');
      status.textContent = 'Result downloaded.';
    });

    showCredits();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
