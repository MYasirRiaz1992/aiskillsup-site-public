(function () {
  'use strict';

  function formatNumber(value, decimals) {
    var rounded = Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
    return String(rounded);
  }

  function calculateCGPA(semesters, scale) {
    if (typeof scale !== 'number' || isNaN(scale) || (scale !== 4 && scale !== 10)) {
      throw new Error('Choose a GPA scale of 4.0 or 10.0.');
    }
    var totalPoints = 0;
    var totalCredits = 0;
    var used = 0;
    var i;
    for (i = 0; i < semesters.length; i++) {
      var semester = semesters[i];
      if (!semester) { continue; }
      var credits = semester.credits;
      if (typeof credits !== 'number' || isNaN(credits) || credits <= 0) { continue; }
      if (credits > 40) { throw new Error('Credit hours must be 40 or less for each semester.'); }
      var gpa = semester.gpa;
      if (typeof gpa !== 'number' || isNaN(gpa) || gpa < 0 || gpa > scale) {
        throw new Error('Each semester GPA must be from 0 to ' + formatNumber(scale, 1) + '.');
      }
      totalPoints += gpa * credits;
      totalCredits += credits;
      used++;
    }
    if (totalCredits === 0 || used === 0) {
      throw new Error('Enter at least one semester with a GPA and credit hours above zero.');
    }
    var cgpa = totalPoints / totalCredits;
    return { cgpa: cgpa, totalCredits: totalCredits, totalPoints: totalPoints, scale: scale, semesters: used };
  }

  function cgpaResultText(data) {
    return 'CGPA ' + formatNumber(data.cgpa, 2);
  }

  function cgpaVisual(cgpa, scale) {
    if (typeof cgpa !== 'number' || isNaN(cgpa) || cgpa < 0) { return null; }
    if (typeof scale !== 'number' || isNaN(scale) || scale <= 0) { return null; }
    var percent = cgpa / scale * 100;
    if (percent > 100) { percent = 100; }
    return { percent: percent, text: 'CGPA ' + formatNumber(cgpa, 2), note: 'Bar scaled to a ' + formatNumber(scale, 1) + ' scale' };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateCGPA: calculateCGPA, cgpaVisual: cgpaVisual, cgpaResultText: cgpaResultText, formatNumber: formatNumber };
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
    var root = document.querySelector('[data-tool-shell="cgpa-calculator"]');
    if (!root) { return; }
    var scaleInput = root.querySelector('#cgpa-scale');
    var result = root.querySelector('#cgpa-result');
    var error = root.querySelector('#cgpa-error');
    var status = root.querySelector('#cgpa-status');
    var visualEmpty = root.querySelector('#cgpa-visual-empty');
    var visualContent = root.querySelector('#cgpa-visual-content');
    var visualText = root.querySelector('#cgpa-visual-text');
    var visualFill = root.querySelector('#cgpa-visual-fill');
    var visualNote = root.querySelector('#cgpa-visual-note');
    if (!scaleInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualFill || !visualNote) { return; }
    var gpaInputs = [];
    var creditInputs = [];
    var i;
    for (i = 1; i <= 5; i++) {
      gpaInputs.push(root.querySelector('#cgpa-gpa-' + i));
      creditInputs.push(root.querySelector('#cgpa-credits-' + i));
    }
    for (i = 0; i < 5; i++) {
      if (!gpaInputs[i] || !creditInputs[i]) { return; }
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
      visualFill.style.width = data.percent + '%';
      visualNote.textContent = data.note;
    }

    function readSemesters() {
      var semesters = [];
      var k;
      for (k = 0; k < 5; k++) {
        var gpa = gpaInputs[k].value.trim() === '' ? 0 : Number(gpaInputs[k].value);
        var credits = creditInputs[k].value.trim() === '' ? 0 : Number(creditInputs[k].value);
        semesters.push({ gpa: gpa, credits: credits });
      }
      return semesters;
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      var data;
      try {
        data = calculateCGPA(readSemesters(), Number(scaleInput.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = cgpaResultText(data);
      renderVisual(cgpaVisual(data.cgpa, data.scale));
    }
    root.querySelector('#cgpa-calculate').addEventListener('click', calculate);

    function clearAll() {
      var k;
      for (k = 0; k < 5; k++) {
        gpaInputs[k].value = '';
        creditInputs[k].value = '';
      }
      scaleInput.value = '4';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      gpaInputs[0].focus();
    }
    root.querySelector('#cgpa-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    var k2;
    for (k2 = 0; k2 < 5; k2++) {
      gpaInputs[k2].addEventListener('keydown', onKey);
      creditInputs[k2].addEventListener('keydown', onKey);
    }
    scaleInput.addEventListener('keydown', onKey);

    root.querySelector('#cgpa-example').addEventListener('click', function () {
      scaleInput.value = '4';
      gpaInputs[0].value = '3.0';
      creditInputs[0].value = '15';
      gpaInputs[1].value = '4.0';
      creditInputs[1].value = '15';
      gpaInputs[2].value = '';
      creditInputs[2].value = '';
      gpaInputs[3].value = '';
      creditInputs[3].value = '';
      gpaInputs[4].value = '';
      creditInputs[4].value = '';
      calculate();
    });
    root.querySelector('#cgpa-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#cgpa-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'cgpa-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
