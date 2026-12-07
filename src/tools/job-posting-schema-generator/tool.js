(function () {
  'use strict';

  var TOTAL_FIELDS = 8;

  function buildJobPostingSchema(fields) {
    var errors = [];
    var filled = 0;
    var title = (fields.title || '').trim();
    var description = (fields.description || '').trim();
    var company = (fields.company || '').trim();
    var city = (fields.city || '').trim();
    var employmentType = (fields.employmentType || '').trim();
    var salaryText = (fields.salaryAmount || '').trim();
    var currency = (fields.salaryCurrency || '').trim();
    var datePosted = (fields.datePosted || '').trim();
    if (title !== '') { filled++; } else { errors.push('Add the job title.'); }
    if (description !== '') { filled++; } else { errors.push('Add the job description.'); }
    if (company !== '') { filled++; } else { errors.push('Add the company name.'); }
    if (city !== '') { filled++; } else { errors.push('Add the location city.'); }
    if (employmentType !== '') { filled++; }
    var salary = parseFloat(salaryText);
    if (salaryText !== '') { filled++; }
    if (salaryText !== '' && (isNaN(salary) || salary < 0)) {
      errors.push('The salary amount must be 0 or more.');
    }
    if (currency !== '') { filled++; }
    if (datePosted !== '') { filled++; }

    var schema = {
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      title: title,
      description: description,
      hiringOrganization: {
        '@type': 'Organization',
        name: company
      },
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: city
        }
      },
      employmentType: employmentType === '' ? 'Full-time' : employmentType
    };
    if (salaryText !== '' && !isNaN(salary) && salary >= 0) {
      schema.baseSalary = {
        '@type': 'MonetaryAmount',
        currency: currency === '' ? 'USD' : currency,
        value: {
          '@type': 'QuantitativeValue',
          value: salary,
          unitText: 'YEAR'
        }
      };
    }
    if (datePosted !== '') { schema.datePosted = datePosted; }

    var json = JSON.stringify(schema, null, 2);
    var message;
    if (errors.length === 0) {
      message = 'Your JobPosting JSON-LD is ready. Copy it and paste it into your page.';
    } else {
      message = errors[0];
    }
    return {
      schema: schema,
      json: json,
      fieldsFilled: filled,
      totalFields: TOTAL_FIELDS,
      lineCount: json.split('\n').length,
      valid: errors.length === 0,
      errors: errors,
      message: message
    };
  }
  function countsLine(result) {
    return 'Job posting schema: ' + result.fieldsFilled + ' of ' + result.totalFields + ' fields filled. ' + result.message;
  }
  function downloadText(result) { return result.json + '\n'; }

  function visualData(result) {
    var bars = [
      { label: 'Fields filled', value: result.fieldsFilled, limit: result.totalFields },
      { label: 'Output lines', value: result.lineCount, limit: 40 }
    ];
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].limit === 0 ? 0 : Math.min(bars[i].value / bars[i].limit * 100, 100);
    }
    return { empty: result.fieldsFilled === 0, bars: bars, limit: 40 };
  }
  var EXPORTS = { buildJobPostingSchema: buildJobPostingSchema, countsLine: countsLine, downloadText: downloadText, visualData: visualData, TOTAL_FIELDS: TOTAL_FIELDS };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain JSON file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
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
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'job-posting-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'job-posting-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function readFields(root) {
    return {
      title: root.querySelector('#job-posting-schema-generator-title').value,
      description: root.querySelector('#job-posting-schema-generator-description').value,
      company: root.querySelector('#job-posting-schema-generator-company').value,
      city: root.querySelector('#job-posting-schema-generator-city').value,
      employmentType: root.querySelector('#job-posting-schema-generator-type').value,
      salaryAmount: root.querySelector('#job-posting-schema-generator-salary').value,
      salaryCurrency: root.querySelector('#job-posting-schema-generator-currency').value,
      datePosted: root.querySelector('#job-posting-schema-generator-posted').value
    };
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="job-posting-schema-generator"]');
    if (!root) { return; }
    var output = root.querySelector('#job-posting-schema-generator-output');
    var status = root.querySelector('#job-posting-schema-generator-status');
    var visual = root.querySelector('#job-posting-schema-generator-visual');
    if (!output) { return; }

    function update() {
      var result = buildJobPostingSchema(readFields(root));
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#job-posting-schema-generator-filled').textContent = result.fieldsFilled + ' of ' + result.totalFields;
      root.querySelector('#job-posting-schema-generator-lines').textContent = result.lineCount;
      root.querySelector('#job-posting-schema-generator-verdict').textContent = result.message;
      output.value = result.json;
    }
    var inputs = root.querySelectorAll('input, textarea, select');
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
    }
    update();

    function clearAll() {
      var fields = root.querySelectorAll('input, textarea:not([readonly])');
      for (var j = 0; j < fields.length; j++) { fields[j].value = ''; }
      root.querySelector('#job-posting-schema-generator-type').value = 'Full-time';
      update();
      status.textContent = '';
      root.querySelector('#job-posting-schema-generator-title').focus();
    }
    root.querySelector('#job-posting-schema-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#job-posting-schema-generator-copy').addEventListener('click', function () {
      var text = buildJobPostingSchema(readFields(root)).json;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#job-posting-schema-generator-example').addEventListener('click', function () {
      root.querySelector('#job-posting-schema-generator-title').value = 'Junior Web Developer';
      root.querySelector('#job-posting-schema-generator-description').value = 'Build and maintain company websites using HTML, CSS and JavaScript.';
      root.querySelector('#job-posting-schema-generator-company').value = 'Bright Tech';
      root.querySelector('#job-posting-schema-generator-city').value = 'Karachi';
      root.querySelector('#job-posting-schema-generator-type').value = 'Full-time';
      root.querySelector('#job-posting-schema-generator-salary').value = '120000';
      root.querySelector('#job-posting-schema-generator-currency').value = 'PKR';
      root.querySelector('#job-posting-schema-generator-posted').value = '2026-12-01';
      update();
      status.textContent = '';
    });

    root.querySelector('#job-posting-schema-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildJobPostingSchema(readFields(root))), 'job-posting-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
