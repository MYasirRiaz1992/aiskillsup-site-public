(function () {
  'use strict';

  var GENRES = ['fantasy', 'mystery', 'science fiction', 'romance', 'horror', 'adventure', 'historical', 'comedy'];

  var DEFAULT_TOPICS = ['a lost key', 'a small town', 'an old letter', 'a hidden door', 'a last train', 'a quiet library'];

  var CHARACTERS = ['a young teacher', 'a retired sailor', 'a curious child', 'a night guard', 'a travelling cook', 'a new neighbour'];

  var SETTINGS = ['in a small village', 'on a rainy night', 'in a busy city', 'at the edge of a forest', 'in an old house', 'on a long journey'];

  var TWISTS = ['but nothing is quite what it seems', 'and a secret from the past comes back', 'but time is running out', 'and one small choice changes everything', 'but someone is watching from far away', 'and the truth is stranger than the story'];

  var TEMPLATES = [
    'Write a {genre} story about {topic}. Your main character is {character}, and the story begins {setting}. Tell the story in about 500 words, {twist}.',
    'Write a {genre} story that starts with {topic}. Your main character is {character}. Set the story {setting}, and end it with a surprise, {twist}.',
    'Write a {genre} story about {topic}. Your main character is {character}, and the story takes place {setting}. Give the story a clear start, a problem in the middle, and a hopeful end, {twist}.',
    'Write a {genre} story in which {character} finds {topic} {setting}. What happens next, {twist}? Write it in about 500 words.',
    'Write a {genre} story about {topic} {setting}. Your main character is {character}. Keep the reader guessing until the last line, {twist}.',
    'Write a short {genre} story about {topic}. Your main character is {character}, and the story begins {setting}. Show how the character changes by the end, {twist}.'
  ];

  function hashSeed(text) {
    var hash = 2166136261;
    var i;
    for (i = 0; i < text.length; i = i + 1) {
      hash = hash ^ text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededRandom(seed) {
    var state = seed >>> 0;
    return function () {
      state = state + 0x6D2B79F5;
      var t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t = t ^ (t + Math.imul(t ^ (t >>> 7), t | 61));
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededPick(list, rand) {
    var index = Math.floor(rand() * list.length);
    return list[index];
  }

  function generatePrompt(genre, topic, seed) {
    var cleanGenre = (typeof genre === 'string' && genre.trim() !== '') ? genre.trim().toLowerCase() : 'fantasy';
    if (GENRES.indexOf(cleanGenre) === -1) { cleanGenre = 'fantasy'; }
    var seedNumber;
    if (typeof seed === 'number') { seedNumber = seed; }
    else if (typeof seed === 'string' && seed !== '') { seedNumber = hashSeed(seed); }
    else { seedNumber = 42; }
    var rand = seededRandom(seedNumber ^ hashSeed(cleanGenre));
    var cleanTopic = (typeof topic === 'string' && topic.trim() !== '') ? topic.trim().toLowerCase() : seededPick(DEFAULT_TOPICS, rand);
    var rand2 = seededRandom(seedNumber ^ hashSeed(cleanGenre + '|' + cleanTopic));
    var template = seededPick(TEMPLATES, rand2);
    var character = seededPick(CHARACTERS, rand2);
    var setting = seededPick(SETTINGS, rand2);
    var twist = seededPick(TWISTS, rand2);
    return template.split('{genre}').join(cleanGenre).split('{topic}').join(cleanTopic).split('{character}').join(character).split('{setting}').join(setting).split('{twist}').join(twist);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generatePrompt: generatePrompt, hashSeed: hashSeed, seededPick: seededPick, genres: GENRES };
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
    var root = document.querySelector('[data-tool-shell="writing-prompt-generator"]');
    if (!root) { return; }
    var genre = root.querySelector('#wp-genre');
    var topic = root.querySelector('#wp-topic');
    var result = root.querySelector('#wp-result');
    var error = root.querySelector('#wp-error');
    var status = root.querySelector('#wp-status');
    if (!genre || !topic || !result || !error || !status) { return; }

    function generateNow(seed) {
      error.textContent = '';
      status.textContent = '';
      var prompt = generatePrompt(genre.value, topic.value, seed);
      result.textContent = prompt;
    }

    function clearAll() {
      topic.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      topic.focus();
    }

    topic.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#wp-generate').addEventListener('click', function () {
      generateNow(Date.now() % 100000);
    });
    root.querySelector('#wp-clear').addEventListener('click', clearAll);
    root.querySelector('#wp-example').addEventListener('click', function () {
      genre.value = 'fantasy';
      topic.value = 'a dragon';
      generateNow(7);
    });
    root.querySelector('#wp-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#wp-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'writing-prompt-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
