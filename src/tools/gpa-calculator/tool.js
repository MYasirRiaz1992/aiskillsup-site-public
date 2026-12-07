(function () {
  'use strict';

  var GRADE_POINTS = { A: 4, B: 3, C: 2, D: 1, F: 0 };

  function formatNumber(value, decimals) {
    var rounded = Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
    return String(rounded);
  }

  function calculateGPA(subjects) {
    var totalPoints = 0;
    var totalCredits = 0;
    var used = [];
    var i;
    for (i = 0; i < subjects.length; i++) {
      var subject = subjects[i];
      if (!subject) { continue; }
      var credits = subject.credits;
      if (typeof credits !== 'number' || isNaN(credits) || credits <= 0) { continue; }
      if (credits > 20) { throw new Error('Credit hours must be 20 or less for each subject.'); }
      var points = GRADE_POINTS[subject.grade];
      if (typeof points !== 'number') { continue; }
      totalPoints += points * credits;
      totalCredits += credits;
      used.push({ label: 'Subject ' + (i + 1), grade: subject.grade, points: points, credits: credits });
    }
    if (totalCredits === 0) {
      throw new Error('Enter at least one subject with a grade and credit hours above zero.');
    }
    var gpa = totalPoints / totalCredits;
    return { gpa: gpa, totalCredits: totalCredits, totalPoints: totalPoints, subjects: used };
  }

  function gpaResultText(data) {
    return 'GPA ' + formatNumber(data.gpa, 2) + ' out of 4.0';
  }

  function gpaVisual(data) {
    if (!data || !data.subjects || data.subjects.length === 0) { return null; }
    var bars = [];
    var i;
    for (i = 0; i < data.subjects.length; i++) {
      var subject = data.subjects[i];
      bars.push({
        label: subject.label + ': grade ' + subject.grade + ', ' + formatNumber(subject.points, 1) + ' points',
        points: subject.points,
        percent: subject.points / 4 * 100
      });
    }
    return { bars: bars, text: gpaResultText(data) };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateGPA: calculateGPA, gpaVisual: gpaVisual, gpaResultText: gpaResultText, formatNumber: formatNumber };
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
    var root = document.querySelector('[data-tool-shell="gpa-calculator"]');
    if (!root) { return; }
    var result = root.querySelector('#gpa-result');
    var error = root.querySelector('#gpa-error');
    var status = root.querySelector('#gpa-status');
    var visualEmpty = root.querySelector('#gpa-visual-empty');
    var visualContent = root.querySelector('#gpa-visual-content');
    var visualText = root.querySelector('#gpa-visual-text');
    var visualBars = root.querySelector('#gpa-visual-bars');
    if (!result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }
    var gradeInputs = [];
    var creditInputs = [];
    var i;
    for (i = 1; i <= 5; i++) {
      gradeInputs.push(root.querySelector('#gpa-grade-' + i));
      creditInputs.push(root.querySelector('#gpa-credits-' + i));
    }
    for (i = 0; i < 5; i++) {
      if (!gradeInputs[i] || !creditInputs[i]) { return; }
    }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      var j;
      for (j = 0; j < data.bars.length; j++) {
        var bar = data.bars[j];
        var row = document.createElement('div');
        row.setAttribute('class', 'gpa-visual-row');
        var label = document.createElement('p');
        label.textContent = bar.label;
        var track = document.createElement('div');
        track.setAttribute('class', 'gpa-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'gpa-visual-fill');
        fill.style.width = bar.percent + '%';
        track.appendChild(fill);
        row.appendChild(label);
        row.appendChild(track);
        visualBars.appendChild(row);
      }
    }

    function readSubjects() {
      var subjects = [];
      var k;
      for (k = 0; k < 5; k++) {
        var credits = creditInputs[k].value.trim() === '' ? 0 : Number(creditInputs[k].value);
        subjects.push({ grade: gradeInputs[k].value, credits: credits });
      }
      return subjects;
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var data;
      try {
        data = calculateGPA(readSubjects());
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = gpaResultText(data);
      renderVisual(gpaVisual(data));
    }
    root.querySelector('#gpa-calculate').addEventListener('click', calculate);

    function clearAll() {
      var k;
      for (k = 0; k < 5; k++) {
        gradeInputs[k].value = '';
        creditInputs[k].value = '';
      }
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      gradeInputs[0].focus();
    }
    root.querySelector('#gpa-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    var k2;
    for (k2 = 0; k2 < 5; k2++) {
      gradeInputs[k2].addEventListener('keydown', onKey);
      creditInputs[k2].addEventListener('keydown', onKey);
    }

    root.querySelector('#gpa-example').addEventListener('click', function () {
      gradeInputs[0].value = 'A';
      creditInputs[0].value = '3';
      gradeInputs[1].value = 'B';
      creditInputs[1].value = '3';
      gradeInputs[2].value = '';
      creditInputs[2].value = '';
      gradeInputs[3].value = '';
      creditInputs[3].value = '';
      gradeInputs[4].value = '';
      creditInputs[4].value = '';
      calculate();
    });
    root.querySelector('#gpa-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gpa-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'gpa-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
