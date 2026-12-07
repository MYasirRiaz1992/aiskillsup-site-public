(function () {
  'use strict';

  function clean(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  // Builds a plain text resume from the fields the user filled in.
  // Returns the text plus a count of the sections that were filled.
  function buildResume(data) {
    data = data || {};
    var name = clean(data.name);
    var title = clean(data.title);
    var email = clean(data.email);
    var phone = clean(data.phone);
    var summary = clean(data.summary);
    var jobs = [];
    (data.jobs || []).forEach(function (job) {
      if (!job) { return; }
      var jt = clean(job.title);
      var jc = clean(job.company);
      var jy = clean(job.years);
      if (jt || jc || jy) { jobs.push({ title: jt, company: jc, years: jy }); }
    });
    var skills = [];
    (data.skills || []).forEach(function (skill) {
      if (clean(skill) !== '') { skills.push(clean(skill)); }
    });
    var sections = 0;
    if (name || title || email || phone) { sections++; }
    if (summary) { sections++; }
    if (jobs.length > 0) { sections++; }
    if (skills.length > 0) { sections++; }
    var lines = [];
    if (name) { lines.push(name); }
    if (title) { lines.push(title); }
    var contact = [];
    if (email) { contact.push('Email: ' + email); }
    if (phone) { contact.push('Phone: ' + phone); }
    if (contact.length > 0) { lines.push(contact.join(' | ')); }
    if (summary) { lines.push('', 'Summary', summary); }
    if (jobs.length > 0) {
      lines.push('', 'Experience');
      jobs.forEach(function (job) {
        var line = job.title;
        if (job.company) { line += line ? ', ' + job.company : job.company; }
        if (job.years) { line += ' (' + job.years + ')'; }
        lines.push(line);
      });
    }
    if (skills.length > 0) { lines.push('', 'Skills', skills.join(', ')); }
    return { text: lines.join('\n'), sections: sections, jobCount: jobs.length };
  }

  function resumeVisual(data) {
    var built = buildResume(data);
    if (built.sections === 0) { return null; }
    return {
      sections: built.sections,
      jobCount: built.jobCount,
      text: built.sections + ' sections filled'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildResume: buildResume, resumeVisual: resumeVisual };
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
    var root = document.querySelector('[data-tool-shell="resume-builder"]');
    if (!root) { return; }
    var nameInput = root.querySelector('#rb-name');
    var titleInput = root.querySelector('#rb-title');
    var emailInput = root.querySelector('#rb-email');
    var phoneInput = root.querySelector('#rb-phone');
    var summaryInput = root.querySelector('#rb-summary');
    var skillsInput = root.querySelector('#rb-skills');
    var result = root.querySelector('#rb-result');
    var error = root.querySelector('#rb-error');
    var status = root.querySelector('#rb-status');
    var visualEmpty = root.querySelector('#rb-visual-empty');
    var visualContent = root.querySelector('#rb-visual-content');
    var visualText = root.querySelector('#rb-visual-text');
    var prevName = root.querySelector('#rb-prev-name');
    var prevTitle = root.querySelector('#rb-prev-title');
    var prevContact = root.querySelector('#rb-prev-contact');
    var prevSummary = root.querySelector('#rb-prev-summary');
    var prevJobs = root.querySelector('#rb-prev-jobs');
    var prevSkills = root.querySelector('#rb-prev-skills');
    if (!nameInput || !titleInput || !emailInput || !phoneInput || !summaryInput || !skillsInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !prevName || !prevTitle || !prevContact || !prevSummary || !prevJobs || !prevSkills) { return; }

    function jobInput(n, field) {
      return root.querySelector('#rb-job' + n + '-' + field);
    }

    function collectData() {
      var jobs = [];
      for (var n = 1; n <= 3; n++) {
        jobs.push({
          title: jobInput(n, 'title').value,
          company: jobInput(n, 'company').value,
          years: jobInput(n, 'years').value
        });
      }
      return {
        name: nameInput.value,
        title: titleInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        summary: summaryInput.value,
        jobs: jobs,
        skills: skillsInput.value.split(',')
      };
    }

    function renderVisual(data, built) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      prevName.textContent = clean(built.name) || '';
      prevTitle.textContent = clean(built.title) || '';
      var contact = [];
      if (clean(built.email)) { contact.push(clean(built.email)); }
      if (clean(built.phone)) { contact.push(clean(built.phone)); }
      prevContact.textContent = contact.join(' | ');
      prevSummary.textContent = clean(built.summary) || '';
      while (prevJobs.firstChild) { prevJobs.removeChild(prevJobs.firstChild); }
      built.jobs.forEach(function (job) {
        if (!clean(job.title) && !clean(job.company) && !clean(job.years)) { return; }
        var item = document.createElement('li');
        var line = clean(job.title);
        if (clean(job.company)) { line += line ? ', ' + clean(job.company) : clean(job.company); }
        if (clean(job.years)) { line += ' (' + clean(job.years) + ')'; }
        item.textContent = line;
        prevJobs.appendChild(item);
      });
      var skillList = [];
      (built.skills || []).forEach(function (skill) {
        if (clean(skill) !== '') { skillList.push(clean(skill)); }
      });
      prevSkills.textContent = skillList.length > 0 ? 'Skills: ' + skillList.join(', ') : '';
    }

    function build() {
      error.textContent = '';
      status.textContent = '';
      var data = collectData();
      var built = buildResume(data);
      if (built.sections === 0) {
        error.textContent = 'Fill in at least one field first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = built.text;
      renderVisual(resumeVisual(data), data);
    }
    root.querySelector('#rb-build').addEventListener('click', build);

    function clearAll() {
      nameInput.value = '';
      titleInput.value = '';
      emailInput.value = '';
      phoneInput.value = '';
      summaryInput.value = '';
      skillsInput.value = '';
      for (var n = 1; n <= 3; n++) {
        jobInput(n, 'title').value = '';
        jobInput(n, 'company').value = '';
        jobInput(n, 'years').value = '';
      }
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      nameInput.focus();
    }
    root.querySelector('#rb-clear').addEventListener('click', clearAll);

    var textInputs = [nameInput, titleInput, emailInput, phoneInput, jobInput(1, 'title'), jobInput(1, 'company'), jobInput(1, 'years'), jobInput(2, 'title'), jobInput(2, 'company'), jobInput(2, 'years'), jobInput(3, 'title'), jobInput(3, 'company'), jobInput(3, 'years')];
    textInputs.forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); build(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#rb-example').addEventListener('click', function () {
      nameInput.value = 'Ayesha Khan';
      titleInput.value = 'Marketing Manager';
      emailInput.value = 'ayesha@example.com';
      phoneInput.value = '0300 1234567';
      summaryInput.value = 'Marketing manager with five years of experience in digital campaigns, content and social media.';
      jobInput(1, 'title').value = 'Marketing Manager';
      jobInput(1, 'company').value = 'Bright Media';
      jobInput(1, 'years').value = '2021 to 2024';
      jobInput(2, 'title').value = 'Content Writer';
      jobInput(2, 'company').value = 'Bright Media';
      jobInput(2, 'years').value = '2019 to 2021';
      skillsInput.value = 'Content writing, SEO, Social media, Email marketing';
      build();
    });
    root.querySelector('#rb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#rb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'resume.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
