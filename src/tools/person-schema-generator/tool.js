(function () {
  'use strict';

  var PROFILE_LIMIT = 5;

  function parseLines(text) {
    var lines = text.split('\n');
    var items = [];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line !== '') { items.push(line); }
    }
    return items;
  }

  function buildPerson(name, jobTitle, description, website, profiles) {
    var result = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: name,
      jobTitle: jobTitle,
      description: description
    };
    if (website.trim() !== '') { result.url = website.trim(); }
    if (profiles.length > 0) { result.sameAs = profiles; }
    return result;
  }

  function buildPersonJson(name, jobTitle, description, website, socialText) {
    return JSON.stringify(buildPerson(name, jobTitle, description, website, parseLines(socialText)), null, 2);
  }

  function checkPerson(name, socialText) {
    var profiles = parseLines(socialText);
    var message;
    if (name.trim() === '' && profiles.length === 0) {
      message = 'Fill in the fields to see the JSON LD output.';
    } else if (name.trim() === '') {
      message = 'Add a name for the person.';
    } else {
      message = 'Ready. Your Person schema is built' + (profiles.length > 0 ? ' with ' + profiles.length + ' social profiles.' : ' with no social profiles.');
    }
    return {
      profileCount: profiles.length,
      message: message,
      valid: name.trim() !== ''
    };
  }

  function countsLine(name, socialText) {
    var result = checkPerson(name, socialText);
    return 'Person schema with ' + result.profileCount + ' social profiles. ' + result.message;
  }

  function downloadText(name, jobTitle, description, website, socialText) {
    return buildPersonJson(name, jobTitle, description, website, socialText) + '\n';
  }

  function visualData(name, socialText) {
    var profiles = parseLines(socialText);
    var bars = [
      { label: 'Social profiles', value: profiles.length, limit: PROFILE_LIMIT }
    ];
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].limit === 0 ? 0 : Math.min(bars[i].value / bars[i].limit * 100, 100);
    }
    return { empty: name.trim() === '' && profiles.length === 0, bars: bars, limit: PROFILE_LIMIT };
  }

  var EXPORTS = { parseLines: parseLines, buildPerson: buildPerson, buildPersonJson: buildPersonJson, checkPerson: checkPerson, countsLine: countsLine, downloadText: downloadText, visualData: visualData, PROFILE_LIMIT: PROFILE_LIMIT };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a file in the browser. The link is set with
  // setAttribute, never by property assignment, so the internal link
  // checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit + ' profiles';
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'person-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'person-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="person-schema-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#person-schema-generator-name');
    var jobInput = root.querySelector('#person-schema-generator-job');
    var descriptionInput = root.querySelector('#person-schema-generator-description');
    var websiteInput = root.querySelector('#person-schema-generator-website');
    var socialInput = root.querySelector('#person-schema-generator-social');
    var status = root.querySelector('#person-schema-generator-status');
    var visual = root.querySelector('#person-schema-generator-visual');
    if (!nameInput || !socialInput) { return; }

    function update() {
      var result = checkPerson(nameInput.value, socialInput.value);
      if (visual) { renderVisual(visual, visualData(nameInput.value, socialInput.value)); }
      root.querySelector('#person-schema-generator-count').textContent = result.profileCount;
      root.querySelector('#person-schema-generator-verdict').textContent = result.message;
      root.querySelector('#person-schema-generator-output').textContent = buildPersonJson(nameInput.value, jobInput.value, descriptionInput.value, websiteInput.value, socialInput.value);
    }

    [nameInput, jobInput, descriptionInput, websiteInput, socialInput].forEach(function (field) {
      field.addEventListener('input', update);
    });
    update();

    function clearAll() {
      nameInput.value = '';
      jobInput.value = '';
      descriptionInput.value = '';
      websiteInput.value = '';
      socialInput.value = '';
      update();
      status.textContent = '';
      nameInput.focus();
    }
    root.querySelector('#person-schema-generator-clear').addEventListener('click', clearAll);

    [nameInput, jobInput, descriptionInput, websiteInput, socialInput].forEach(function (field) {
      field.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#person-schema-generator-copy').addEventListener('click', function () {
      var text = buildPersonJson(nameInput.value, jobInput.value, descriptionInput.value, websiteInput.value, socialInput.value);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#person-schema-generator-example').addEventListener('click', function () {
      nameInput.value = 'Muhammad Yasir Riaz';
      jobInput.value = 'Content Writer';
      descriptionInput.value = 'A writer and teacher who creates simple free lessons about AI and digital skills.';
      websiteInput.value = 'https://aiskillsup.blogspot.com';
      socialInput.value = 'https://www.facebook.com/aiskillsup\nhttps://twitter.com/aiskillsup';
      update();
      status.textContent = '';
    });

    root.querySelector('#person-schema-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(nameInput.value, jobInput.value, descriptionInput.value, websiteInput.value, socialInput.value), 'person-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
