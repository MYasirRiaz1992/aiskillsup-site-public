(function () {
  'use strict';

  function round2(num) {
    return Math.round(num * 100) / 100;
  }

  function parseList(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter at least two numbers in each group, separated by commas.');
    }
    var parts = text.split(',');
    var numbers = [];
    for (var i = 0; i < parts.length; i++) {
      var piece = parts[i].trim();
      if (piece === '') { continue; }
      var num = Number(piece);
      if (isNaN(num) || !isFinite(num)) {
        throw new Error('Each group must contain only numbers, separated by commas.');
      }
      numbers.push(num);
    }
    if (numbers.length < 2) {
      throw new Error('Each group needs at least two numbers.');
    }
    return numbers;
  }

  function meanOf(numbers) {
    var total = 0;
    for (var i = 0; i < numbers.length; i++) { total = total + numbers[i]; }
    return total / numbers.length;
  }

  // One-way ANOVA for three or more groups. Returns the group means, the
  // grand mean, the between and within sums of squares, the degrees of
  // freedom, the mean squares and the F value.
  function anova(groups) {
    if (!groups || groups.length < 2) {
      throw new Error('ANOVA needs at least two groups.');
    }
    var all = [];
    var groupMeans = [];
    for (var i = 0; i < groups.length; i++) {
      if (!groups[i] || groups[i].length < 2) {
        throw new Error('Each group needs at least two numbers.');
      }
      groupMeans.push(meanOf(groups[i]));
      for (var j = 0; j < groups[i].length; j++) { all.push(groups[i][j]); }
    }
    var totalN = all.length;
    var grandMean = meanOf(all);
    var ssBetween = 0;
    var ssWithin = 0;
    for (var g = 0; g < groups.length; g++) {
      var diff = groupMeans[g] - grandMean;
      ssBetween = ssBetween + groups[g].length * diff * diff;
      for (var k = 0; k < groups[g].length; k++) {
        var within = groups[g][k] - groupMeans[g];
        ssWithin = ssWithin + within * within;
      }
    }
    var dfBetween = groups.length - 1;
    var dfWithin = totalN - groups.length;
    var msBetween = ssBetween / dfBetween;
    var msWithin = dfWithin === 0 ? 0 : ssWithin / dfWithin;
    var fValue = null;
    if (msWithin > 0) { fValue = msBetween / msWithin; }
    return {
      groupMeans: groupMeans,
      grandMean: grandMean,
      ssBetween: ssBetween,
      ssWithin: ssWithin,
      dfBetween: dfBetween,
      dfWithin: dfWithin,
      msBetween: msBetween,
      msWithin: msWithin,
      fValue: fValue,
      totalN: totalN
    };
  }

  function resultText(groups) {
    var out = anova(groups);
    var meansText = [];
    for (var i = 0; i < out.groupMeans.length; i++) {
      meansText.push('Group ' + (i + 1) + ' mean ' + round2(out.groupMeans[i]));
    }
    var text = meansText.join(', ') + '. Grand mean ' + round2(out.grandMean) + '. ';
    text = text + 'Between groups sum of squares ' + round2(out.ssBetween) + ' with ' + out.dfBetween + ' degrees of freedom. ';
    text = text + 'Within groups sum of squares ' + round2(out.ssWithin) + ' with ' + out.dfWithin + ' degrees of freedom. ';
    if (out.fValue === null) {
      text = text + 'The F value cannot be worked out because there is no variation inside the groups.';
    } else {
      text = text + 'F value ' + round2(out.fValue) + '.';
    }
    return text;
  }

  function anovaVisual(groups) {
    var out;
    try { out = anova(groups); } catch (e) { return null; }
    var bars = [];
    var maxAbs = Math.abs(out.grandMean);
    for (var i = 0; i < out.groupMeans.length; i++) {
      if (Math.abs(out.groupMeans[i]) > maxAbs) { maxAbs = Math.abs(out.groupMeans[i]); }
    }
    for (var g = 0; g < out.groupMeans.length; g++) {
      bars.push({
        label: 'Group ' + (g + 1) + ' mean: ' + round2(out.groupMeans[g]),
        value: out.groupMeans[g],
        width: maxAbs === 0 ? 0 : Math.abs(out.groupMeans[g]) / maxAbs * 100
      });
    }
    bars.push({
      label: 'Grand mean: ' + round2(out.grandMean),
      value: out.grandMean,
      width: maxAbs === 0 ? 0 : Math.abs(out.grandMean) / maxAbs * 100
    });
    var text = out.fValue === null
      ? 'Group means compared with the grand mean. No F value, because there is no variation inside the groups.'
      : 'Group means compared with the grand mean. F value ' + round2(out.fValue) + '.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseList: parseList, meanOf: meanOf, anova: anova, resultText: resultText, anovaVisual: anovaVisual };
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
    var root = document.querySelector('[data-tool-shell="anova-calculator"]');
    if (!root) { return; }
    var group1Input = root.querySelector('#av-group1');
    var group2Input = root.querySelector('#av-group2');
    var group3Input = root.querySelector('#av-group3');
    var result = root.querySelector('#av-result');
    var error = root.querySelector('#av-error');
    var status = root.querySelector('#av-status');
    var visualEmpty = root.querySelector('#av-visual-empty');
    var visualContent = root.querySelector('#av-visual-content');
    var visualText = root.querySelector('#av-visual-text');
    var visualBars = root.querySelector('#av-visual-bars');
    if (!group1Input || !group2Input || !group3Input || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'av-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'av-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function readGroups() {
      return [parseList(group1Input.value), parseList(group2Input.value), parseList(group3Input.value)];
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (group1Input.value.trim() === '' || group2Input.value.trim() === '' || group3Input.value.trim() === '') {
        error.textContent = 'Enter the numbers for all three groups first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var groups;
      try { groups = readGroups(); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var text;
      try { text = resultText(groups); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(anovaVisual(groups));
    }

    function clearAll() {
      group1Input.value = '';
      group2Input.value = '';
      group3Input.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      group1Input.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(group1Input);
    bindKeys(group2Input);
    bindKeys(group3Input);

    root.querySelector('#av-calculate').addEventListener('click', calculateNow);
    root.querySelector('#av-clear').addEventListener('click', clearAll);
    root.querySelector('#av-example').addEventListener('click', function () {
      group1Input.value = '1, 2, 3';
      group2Input.value = '4, 5, 6';
      group3Input.value = '7, 8, 9';
      calculateNow();
    });
    root.querySelector('#av-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#av-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'anova-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
