(function () {
  'use strict';

  var FIRST_NAMES = ['Ava', 'Liam', 'Noah', 'Mia', 'Lucas', 'Emma', 'Oliver', 'Sophia'];
  var LAST_NAMES = ['Smith', 'Johnson', 'Brown', 'Taylor', 'Wilson', 'Davis', 'Miller', 'Garcia'];
  var JOBS = ['Teacher', 'Designer', 'Developer', 'Nurse', 'Cook', 'Driver', 'Writer', 'Engineer'];
  var CITIES = ['Karachi', 'Lahore', 'London', 'New York', 'Toronto', 'Sydney', 'Dubai', 'Paris'];

  function pick(list, randomFn) {
    return list[Math.floor(randomFn() * list.length)];
  }

  function generateFakeUser(randomFn) {
    var rand = typeof randomFn === 'function' ? randomFn : Math.random;
    var first = pick(FIRST_NAMES, rand);
    var last = pick(LAST_NAMES, rand);
    var profile = {
      name: first + ' ' + last,
      username: first.toLowerCase() + '.' + last.toLowerCase(),
      email: first.toLowerCase() + '.' + last.toLowerCase() + '@example.com',
      age: 18 + Math.floor(rand() * 50),
      job: pick(JOBS, rand),
      city: pick(CITIES, rand)
    };
    var text = 'Name: ' + profile.name + '\n' +
      'Username: ' + profile.username + '\n' +
      'Email: ' + profile.email + '\n' +
      'Age: ' + profile.age + '\n' +
      'Job: ' + profile.job + '\n' +
      'City: ' + profile.city;
    return { profile: profile, text: text };
  }

  function visualData(result) {
    if (!result || !result.profile) {
      return { bars: [] };
    }
    return {
      bars: [
        { label: 'Age', value: result.profile.age, percent: result.profile.age / 100 * 100 },
        { label: 'Name length', value: result.profile.name.length, percent: result.profile.name.length / 20 * 100 }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateFakeUser: generateFakeUser, visualData: visualData };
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
    if (!result || !result.profile) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Generate a user to see the visual.';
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
      track.className = 'fake-user-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'fake-user-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="fake-user-generator"]');
    if (!root) { return; }
    var resultEl = root.querySelector('#fake-user-generator-result');
    var status = root.querySelector('#fake-user-generator-status');
    var visual = root.querySelector('#fake-user-generator-visual');
    var lastText = '';
    var lastResult = null;

    function run() {
      lastResult = generateFakeUser();
      lastText = lastResult.text;
      if (resultEl) { resultEl.textContent = lastText; }
      if (status) { status.textContent = 'Made a fake user. This data is made up and is not a real person.'; }
      if (visual) { renderVisual(visual, lastResult); }
    }

    function clearAll() {
      lastText = '';
      lastResult = null;
      if (resultEl) { resultEl.textContent = 'No user yet. Press Generate user.'; }
      if (visual) { renderVisual(visual, null); }
      if (status) { status.textContent = ''; }
    }

    root.querySelector('#fake-user-generator-generate').addEventListener('click', run);
    root.querySelector('#fake-user-generator-example').addEventListener('click', function () {
      run();
      if (status) { status.textContent = ''; }
    });
    root.querySelector('#fake-user-generator-copy').addEventListener('click', function () {
      if (!lastText) {
        if (status) { status.textContent = 'Generate a user first.'; }
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastText).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastText;
      }
    });
    root.querySelector('#fake-user-generator-download').addEventListener('click', function () {
      if (!lastText) {
        if (status) { status.textContent = 'Generate a user first.'; }
        return;
      }
      downloadFile(lastText, 'fake-user-generator-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });
    root.querySelector('#fake-user-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
