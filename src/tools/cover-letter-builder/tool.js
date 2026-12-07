(function () {
  'use strict';

  function trimText(input) {
    if (typeof input !== 'string') { return ''; }
    return input.replace(/^\s+|\s+$/g, '');
  }

  function cleanPoints(points) {
    var out = [];
    for (var i = 0; i < points.length && out.length < 3; i++) {
      var line = trimText(points[i]);
      if (line) { out.push(line); }
    }
    return out;
  }

  // Checks the cover letter inputs. Returns an error message, or '' when all is fine.
  function validateCoverLetter(name, job, company) {
    if (!trimText(name)) { return 'Enter your name first.'; }
    if (!trimText(job)) { return 'Enter the job title first.'; }
    if (!trimText(company)) { return 'Enter the company name first.'; }
    return '';
  }

  // Builds a cover letter: greeting, three short paragraphs, and a closing.
  function buildCoverLetter(name, job, company, points) {
    var error = validateCoverLetter(name, job, company);
    if (error) { throw new Error(error); }
    var cleanName = trimText(name);
    var cleanJob = trimText(job);
    var cleanCompany = trimText(company);
    var keptPoints = cleanPoints(points || []);
    var lines = [];
    lines.push('Dear Hiring Manager,');
    lines.push('');
    lines.push('I am writing to apply for the ' + cleanJob + ' role at ' + cleanCompany + '. My name is ' + cleanName + ', and I am keen to bring my skills and experience to your team.');
    lines.push('');
    if (keptPoints.length > 0) {
      var middle = 'What I can bring to ' + cleanCompany + ': ';
      for (var i = 0; i < keptPoints.length; i++) {
        var point = keptPoints[i];
        if (point.charAt(point.length - 1) !== '.') { point += '.'; }
        middle += point + ' ';
      }
      lines.push(trimText(middle));
    } else {
      lines.push('I have worked hard to build the skills this role needs, and I am ready to learn quickly and help the team from the first day.');
    }
    lines.push('');
    lines.push('Thank you for your time and consideration. I would welcome the chance to talk about how I can help ' + cleanCompany + ', and I look forward to hearing from you.');
    lines.push('');
    lines.push('Kind regards,');
    lines.push(cleanName);
    return lines.join('\n');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { trimText: trimText, cleanPoints: cleanPoints, validateCoverLetter: validateCoverLetter, buildCoverLetter: buildCoverLetter };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="cover-letter-builder"]');
    if (!root) { return; }
    var nameField = root.querySelector('#cover-letter-builder-name');
    var jobField = root.querySelector('#cover-letter-builder-job');
    var companyField = root.querySelector('#cover-letter-builder-company');
    var result = root.querySelector('#cover-letter-builder-result');
    var status = root.querySelector('#cover-letter-builder-status');
    if (!nameField || !jobField || !companyField || !result) { return; }

    var pointFields = [];
    for (var i = 1; i <= 3; i++) {
      pointFields.push(root.querySelector('#cover-letter-builder-point' + i));
    }

    var lastLetter = '';

    function readPoints() {
      var out = [];
      for (var j = 0; j < 3; j++) { out.push(pointFields[j].value); }
      return out;
    }

    function build() {
      var error = validateCoverLetter(nameField.value, jobField.value, companyField.value);
      if (error) {
        result.textContent = error;
        lastLetter = '';
        return;
      }
      lastLetter = buildCoverLetter(nameField.value, jobField.value, companyField.value, readPoints());
      result.textContent = lastLetter + '\n\nYour details were used only in the browser and never sent anywhere.';
    }

    nameField.addEventListener('input', build);
    jobField.addEventListener('input', build);
    companyField.addEventListener('input', build);
    for (var k = 0; k < 3; k++) {
      pointFields[k].addEventListener('input', build);
    }

    root.querySelector('#cover-letter-builder-example').addEventListener('click', function () {
      nameField.value = 'Ayesha Khan';
      jobField.value = 'Customer Support Assistant';
      companyField.value = 'Bright Solutions';
      pointFields[0].value = 'I have two years of experience helping customers by phone and email';
      pointFields[1].value = 'I stay calm and polite when a customer is upset';
      pointFields[2].value = 'I learn new tools quickly and enjoy working in a team';
      build();
      if (status) { status.textContent = 'Example loaded. A cover letter for Ayesha Khan is ready.'; }
    });

    root.querySelector('#cover-letter-builder-copy').addEventListener('click', function () {
      if (!lastLetter) { if (status) { status.textContent = 'Nothing to copy yet. Enter your name, job title and company first.'; } return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastLetter).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastLetter;
      }
    });

    root.querySelector('#cover-letter-builder-download').addEventListener('click', function () {
      if (!lastLetter) { if (status) { status.textContent = 'Nothing to download yet. Enter your name, job title and company first.'; } return; }
      var blob = new Blob([lastLetter + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'cover-letter-builder-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    function clearAll() {
      nameField.value = '';
      jobField.value = '';
      companyField.value = '';
      for (var m = 0; m < 3; m++) { pointFields[m].value = ''; }
      lastLetter = '';
      result.textContent = 'Enter your name, the job title and the company to build your cover letter.';
      if (status) { status.textContent = ''; }
    }

    root.querySelector('#cover-letter-builder-clear').addEventListener('click', clearAll);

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
