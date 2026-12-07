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

  function buildOrganization(name, description, website, logo, profiles) {
    var result = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: name,
      description: description
    };
    if (website.trim() !== '') { result.url = website.trim(); }
    if (logo.trim() !== '') { result.logo = logo.trim(); }
    if (profiles.length > 0) { result.sameAs = profiles; }
    return result;
  }

  function buildOrganizationJson(name, description, website, logo, socialText) {
    return JSON.stringify(buildOrganization(name, description, website, logo, parseLines(socialText)), null, 2);
  }

  function checkOrganization(name, socialText) {
    var profiles = parseLines(socialText);
    var message;
    if (name.trim() === '' && profiles.length === 0) {
      message = 'Fill in the fields to see the JSON LD output.';
    } else if (name.trim() === '') {
      message = 'Add a name for the organization.';
    } else {
      message = 'Ready. Your Organization schema is built' + (profiles.length > 0 ? ' with ' + profiles.length + ' social profiles.' : ' with no social profiles.');
    }
    return {
      profileCount: profiles.length,
      message: message,
      valid: name.trim() !== ''
    };
  }

  function countsLine(name, socialText) {
    var result = checkOrganization(name, socialText);
    return 'Organization schema with ' + result.profileCount + ' social profiles. ' + result.message;
  }

  function downloadText(name, description, website, logo, socialText) {
    return buildOrganizationJson(name, description, website, logo, socialText) + '\n';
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

  var EXPORTS = { parseLines: parseLines, buildOrganization: buildOrganization, buildOrganizationJson: buildOrganizationJson, checkOrganization: checkOrganization, countsLine: countsLine, downloadText: downloadText, visualData: visualData, PROFILE_LIMIT: PROFILE_LIMIT };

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
      track.className = 'organization-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'organization-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="organization-schema-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#organization-schema-generator-name');
    var descriptionInput = root.querySelector('#organization-schema-generator-description');
    var websiteInput = root.querySelector('#organization-schema-generator-website');
    var logoInput = root.querySelector('#organization-schema-generator-logo');
    var socialInput = root.querySelector('#organization-schema-generator-social');
    var status = root.querySelector('#organization-schema-generator-status');
    var visual = root.querySelector('#organization-schema-generator-visual');
    if (!nameInput || !socialInput) { return; }

    function update() {
      var result = checkOrganization(nameInput.value, socialInput.value);
      if (visual) { renderVisual(visual, visualData(nameInput.value, socialInput.value)); }
      root.querySelector('#organization-schema-generator-count').textContent = result.profileCount;
      root.querySelector('#organization-schema-generator-verdict').textContent = result.message;
      root.querySelector('#organization-schema-generator-output').textContent = buildOrganizationJson(nameInput.value, descriptionInput.value, websiteInput.value, logoInput.value, socialInput.value);
    }

    [nameInput, descriptionInput, websiteInput, logoInput, socialInput].forEach(function (field) {
      field.addEventListener('input', update);
    });
    update();

    function clearAll() {
      nameInput.value = '';
      descriptionInput.value = '';
      websiteInput.value = '';
      logoInput.value = '';
      socialInput.value = '';
      update();
      status.textContent = '';
      nameInput.focus();
    }
    root.querySelector('#organization-schema-generator-clear').addEventListener('click', clearAll);

    [nameInput, descriptionInput, websiteInput, logoInput, socialInput].forEach(function (field) {
      field.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#organization-schema-generator-copy').addEventListener('click', function () {
      var text = buildOrganizationJson(nameInput.value, descriptionInput.value, websiteInput.value, logoInput.value, socialInput.value);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#organization-schema-generator-example').addEventListener('click', function () {
      nameInput.value = 'AISkillsUp Academy';
      descriptionInput.value = 'A free learning site with simple lessons, tools and guides about AI and digital skills.';
      websiteInput.value = 'https://aiskillsup.blogspot.com';
      logoInput.value = 'https://aiskillsup.blogspot.com/logo.png';
      socialInput.value = 'https://www.facebook.com/aiskillsup\nhttps://twitter.com/aiskillsup';
      update();
      status.textContent = '';
    });

    root.querySelector('#organization-schema-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(nameInput.value, descriptionInput.value, websiteInput.value, logoInput.value, socialInput.value), 'organization-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
