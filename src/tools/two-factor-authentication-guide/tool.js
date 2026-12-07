(function () {
  'use strict';

  var STEPS = [
    'Turn on 2FA on your email account',
    'Turn on 2FA on your bank account',
    'Save your backup codes in a safe place',
    'Use an authenticator app on your phone',
    'Turn on 2FA on your social media accounts',
    'Turn on 2FA on your cloud storage account',
    'Remove old phone numbers from your accounts',
    'Check your 2FA settings once every few months'
  ];

  function progressData(doneCount, totalCount) {
    var total = totalCount || STEPS.length;
    var done = doneCount || 0;
    if (done < 0) { done = 0; }
    if (done > total) { done = total; }
    return {
      done: done,
      total: total,
      percent: total === 0 ? 0 : done / total * 100,
      text: done + ' of ' + total + ' steps done.'
    };
  }

  function resultText(doneCount) {
    var data = progressData(doneCount, STEPS.length);
    var lines = ['Two-Factor Authentication Checklist', ''];
    lines.push(data.text);
    lines.push('');
    for (var i = 0; i < STEPS.length; i++) {
      var mark = i < doneCount ? '[done] ' : '[not done] ';
      lines.push(mark + STEPS[i]);
    }
    return lines.join('\n');
  }

  function downloadText(doneCount) {
    return resultText(doneCount) + '\n';
  }

  function visualData(doneCount) {
    var data = progressData(doneCount, STEPS.length);
    return {
      bars: [
        { label: 'Steps done', value: data.done, percent: data.percent }
      ],
      done: data.done,
      total: data.total,
      percent: data.percent
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { STEPS: STEPS, progressData: progressData, resultText: resultText, downloadText: downloadText, visualData: visualData };
  }

  if (typeof document === 'undefined') { return; }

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

  function renderVisual(container, doneCount) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    var data = visualData(doneCount);
    var row = document.createElement('div');
    var label = document.createElement('p');
    label.textContent = data.done + ' of ' + data.total + ' steps done.';
    row.appendChild(label);
    var track = document.createElement('div');
    track.className = 'two-factor-authentication-guide-visual-track';
    var fill = document.createElement('div');
    fill.className = 'two-factor-authentication-guide-visual-bar';
    fill.style.width = data.percent + '%';
    track.appendChild(fill);
    row.appendChild(track);
    container.appendChild(row);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="two-factor-authentication-guide"]');
    if (!root) { return; }
    var result = root.querySelector('#two-factor-authentication-guide-result');
    var status = root.querySelector('#two-factor-authentication-guide-status');
    var visual = root.querySelector('#two-factor-authentication-guide-visual');
    if (!result) { return; }

    function boxes() {
      return root.querySelectorAll('.two-factor-authentication-guide-step');
    }

    function countDone() {
      var list = boxes();
      var done = 0;
      for (var i = 0; i < list.length; i++) {
        if (list[i].checked) { done += 1; }
      }
      return done;
    }

    function show() {
      var done = countDone();
      var data = progressData(done, STEPS.length);
      result.textContent = data.text;
      if (visual) { renderVisual(visual, done); }
      return done;
    }

    function clearAll() {
      var list = boxes();
      for (var i = 0; i < list.length; i++) {
        list[i].checked = false;
      }
      show();
      if (status) { status.textContent = ''; }
    }

    var list = boxes();
    for (var i = 0; i < list.length; i++) {
      list[i].addEventListener('change', show);
    }

    root.querySelector('#two-factor-authentication-guide-example').addEventListener('click', function () {
      var items = boxes();
      for (var i = 0; i < items.length; i++) {
        items[i].checked = i < 3;
      }
      show();
      if (status) { status.textContent = ''; }
    });

    root.querySelector('#two-factor-authentication-guide-copy').addEventListener('click', function () {
      var line = resultText(show());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#two-factor-authentication-guide-download').addEventListener('click', function () {
      downloadFile(downloadText(show()), 'two-factor-authentication-guide-result.txt');
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#two-factor-authentication-guide-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    show();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
