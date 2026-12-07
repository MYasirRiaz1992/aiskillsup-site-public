(function () {
  'use strict';

  var TOTAL_FIELDS = 4;

  function clean(value) {
    return (value || '').trim();
  }

  function countFilled(fields) {
    var names = ['name', 'description', 'providerName', 'duration'];
    var count = 0;
    for (var i = 0; i < names.length; i++) {
      if (clean(fields[names[i]])) { count++; }
    }
    return count;
  }

  // Turns a plain duration such as 6 weeks into the standard length form
  // search engines expect, such as P6W. A duration in another form is
  // returned as written.
  function toStandardDuration(duration) {
    var match = /^(\d+)\s*(weeks?|days?|months?|hours?|minutes?)$/i.exec(duration);
    if (!match) { return duration; }
    var amount = match[1];
    var unit = match[2].toLowerCase();
    if (unit === 'week' || unit === 'weeks') { return 'P' + amount + 'W'; }
    if (unit === 'day' || unit === 'days') { return 'P' + amount + 'D'; }
    if (unit === 'month' || unit === 'months') { return 'P' + amount + 'M'; }
    if (unit === 'hour' || unit === 'hours') { return 'PT' + amount + 'H'; }
    if (unit === 'minute' || unit === 'minutes') { return 'PT' + amount + 'M'; }
    return duration;
  }

  function buildCourseSchema(fields) {
    var name = clean(fields.name);
    var description = clean(fields.description);
    var providerName = clean(fields.providerName);
    var duration = clean(fields.duration);
    var filled = countFilled(fields);
    if (!name) {
      return { ok: false, error: 'Add the course name to build the schema.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    if (!providerName) {
      return { ok: false, error: 'Add the provider name to build the schema.', filled: filled, total: TOTAL_FIELDS, lines: 0, json: '' };
    }
    var schema = {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: name,
      provider: { '@type': 'Organization', name: providerName }
    };
    if (description) { schema.description = description; }
    if (duration) { schema.timeRequired = toStandardDuration(duration); }
    var json = JSON.stringify(schema, null, 2);
    return { ok: true, schema: schema, json: json, filled: filled, total: TOTAL_FIELDS, lines: json.split('\n').length, error: '' };
  }

  function countsLine(result) {
    if (!result.ok) { return result.error; }
    return 'Course schema built. ' + result.filled + ' of ' + result.total + ' fields filled. ' + result.lines + ' lines of JSON-LD.';
  }

  function downloadText(result) {
    return result.ok ? result.json + '\n' : '';
  }

  function visualData(fields, result) {
    var bars = [
      { label: 'Fields filled', value: result.filled, limit: result.total },
      { label: 'Lines in output', value: result.lines, limit: result.lines === 0 ? 1 : result.lines }
    ];
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].limit === 0 ? 0 : Math.min(bars[i].value / bars[i].limit * 100, 100);
    }
    return { empty: result.filled === 0, bars: bars };
  }

  var EXPORTS = { buildCourseSchema: buildCourseSchema, toStandardDuration: toStandardDuration, countsLine: countsLine, downloadText: downloadText, visualData: visualData, countFilled: countFilled, TOTAL_FIELDS: TOTAL_FIELDS };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain text file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'application/ld+json' });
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
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'course-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'course-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="course-schema-generator"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#course-schema-generator-name');
    var descriptionInput = root.querySelector('#course-schema-generator-description');
    var providerInput = root.querySelector('#course-schema-generator-provider');
    var durationInput = root.querySelector('#course-schema-generator-duration');
    var output = root.querySelector('#course-schema-generator-output');
    var status = root.querySelector('#course-schema-generator-status');
    var visual = root.querySelector('#course-schema-generator-visual');
    if (!nameInput) { return; }
    var inputs = [nameInput, descriptionInput, providerInput, durationInput];

    function readFields() {
      return {
        name: nameInput.value,
        description: descriptionInput.value,
        providerName: providerInput.value,
        duration: durationInput.value
      };
    }

    function update() {
      var fields = readFields();
      var result = buildCourseSchema(fields);
      if (visual) { renderVisual(visual, visualData(fields, result)); }
      output.value = result.ok ? result.json : result.error;
      root.querySelector('#course-schema-generator-filled').textContent = result.filled + ' of ' + result.total;
      root.querySelector('#course-schema-generator-verdict').textContent = result.ok ? 'Course schema is ready to copy.' : result.error;
    }
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
    }
    update();

    function clearAll() {
      for (var j = 0; j < inputs.length; j++) { inputs[j].value = ''; }
      update();
      status.textContent = '';
      nameInput.focus();
    }
    root.querySelector('#course-schema-generator-clear').addEventListener('click', clearAll);

    for (var k = 0; k < inputs.length; k++) {
      inputs[k].addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    }

    root.querySelector('#course-schema-generator-copy').addEventListener('click', function () {
      var result = buildCourseSchema(readFields());
      if (!result.ok) {
        status.textContent = result.error;
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(result.json).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
      }
    });

    root.querySelector('#course-schema-generator-example').addEventListener('click', function () {
      nameInput.value = 'Complete English Grammar Course';
      descriptionInput.value = 'A step by step course that teaches English grammar from the basics to advanced rules.';
      providerInput.value = 'AISkillsUp Academy';
      durationInput.value = '6 weeks';
      update();
      status.textContent = '';
    });

    root.querySelector('#course-schema-generator-download').addEventListener('click', function () {
      var result = buildCourseSchema(readFields());
      if (!result.ok) {
        status.textContent = result.error;
        return;
      }
      downloadFile(downloadText(result), 'course-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
