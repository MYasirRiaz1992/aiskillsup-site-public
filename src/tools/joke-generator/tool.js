(function () {
  'use strict';

  var JOKES = [
    'Why did the laptop take a nap? It had too many open windows and needed to rest its screen.',
    'What did the pencil say to the paper? You are looking sharp today, so let us draw a fine line together.',
    'Why did the tomato turn red? It saw the salad dressing and felt a little shy.',
    'What do you call a fish that wears a crown? The king of the sea, of course.',
    'Why did the clock go to school? It wanted to learn how to pass the time wisely.',
    'What did the cloud say to the sun? You brighten my day, even when I am feeling grey.',
    'Why did the bicycle fall over? It was two tired to stand up straight.',
    'What do you call a sleeping pizza? A slice of peace and quiet.',
    'Why did the book join the gym? It wanted to work on its spine and get in good shape.',
    'What did the sock say to the shoe? We make a great pair, so let us stick together.',
    'Why did the banana go to the party? It heard the event would be a peeling good time.',
    'What do you call a cat that loves to bake? A purrfect little chef.',
    'Why did the tree go to the dentist? It needed a root canal and a good check of its branches.',
    'What did the moon say to the stars? You light up my night, so keep on shining.',
    'Why did the chair apply for a job? It wanted to support people and sit in on big meetings.',
    'What do you call a dog that does magic tricks? A labracadabrador.',
    'Why did the cookie go to the doctor? It was feeling crumbly and a little bit broken.',
    'What did the rain say to the umbrella? Thanks for having my back on a cloudy day.',
    'Why did the guitar go to school? It wanted to learn a few new strings and chords.',
    'What do you call a bear with no teeth? A gummy bear, and it still gives the sweetest hugs.'
  ];

  function pickJoke(index) {
    if (typeof index !== 'number' || !isFinite(index)) { return JOKES[0]; }
    var i = Math.floor(index) % JOKES.length;
    if (i < 0) { i = i + JOKES.length; }
    return JOKES[i];
  }

  function randomJoke() {
    return pickJoke(Math.floor(Math.random() * JOKES.length));
  }

  function jokeResultLine(joke) {
    if (typeof joke !== 'string' || joke === '') { return ''; }
    return joke;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { JOKES: JOKES, pickJoke: pickJoke, randomJoke: randomJoke, jokeResultLine: jokeResultLine };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="joke-generator"]');
    if (!root) { return; }
    var result = root.querySelector('#jg-result');
    var error = root.querySelector('#jg-error');
    var status = root.querySelector('#jg-status');
    var visualEmpty = root.querySelector('#jg-visual-empty');
    var visualContent = root.querySelector('#jg-visual-content');
    var visualText = root.querySelector('#jg-visual-text');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText) { return; }
    var lastIndex = -1;
    var currentJoke = '';

    function showJoke(joke) {
      currentJoke = joke;
      error.textContent = '';
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = joke;
      result.textContent = joke;
    }

    function showAnother() {
      var index = Math.floor(Math.random() * JOKES.length);
      if (JOKES.length > 1 && index === lastIndex) {
        index = (index + 1) % JOKES.length;
      }
      lastIndex = index;
      showJoke(pickJoke(index));
    }

    root.querySelector('#jg-tell').addEventListener('click', showAnother);
    root.querySelector('#jg-another').addEventListener('click', showAnother);
    root.querySelector('#jg-example').addEventListener('click', function () {
      lastIndex = 0;
      showJoke(pickJoke(0));
    });
    root.querySelector('#jg-copy').addEventListener('click', function () {
      if (currentJoke === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(currentJoke, status, 'Result copied.');
    });
    root.querySelector('#jg-download').addEventListener('click', function () {
      if (currentJoke === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(currentJoke + '\n', 'joke-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
