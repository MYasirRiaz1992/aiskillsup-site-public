(function () {
  'use strict';

  function strokeCount(strokes) {
    if (!Array.isArray(strokes)) {
      throw new Error('Strokes must be a list.');
    }
    return strokes.length;
  }

  function countPoints(strokes) {
    if (!Array.isArray(strokes)) {
      throw new Error('Strokes must be a list.');
    }
    var total = 0;
    var i;
    for (i = 0; i < strokes.length; i++) {
      if (Array.isArray(strokes[i])) { total += strokes[i].length; }
    }
    return total;
  }

  function clearStrokes() {
    return [];
  }

  function whiteboardText(outcome) {
    var lines = [];
    lines.push('Whiteboard');
    lines.push('Strokes: ' + outcome.strokeTotal);
    lines.push('Points: ' + outcome.pointTotal);
    return lines.join('\n');
  }

  function chartRows(outcome) {
    return [
      { label: 'Strokes', num: outcome.strokeTotal },
      { label: 'Points', num: outcome.pointTotal }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { strokeCount: strokeCount, countPoints: countPoints, clearStrokes: clearStrokes, whiteboardText: whiteboardText, chartRows: chartRows };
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

  function downloadImage(canvas) {
    var dataUrl = canvas.toDataURL('image/png');
    var link = document.createElement('a');
    link.setAttribute('href', dataUrl);
    link.setAttribute('download', 'online-whiteboard.png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function renderChart(chartEl, outcome) {
    var rows = chartRows(outcome);
    var maxAmount = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxAmount) { maxAmount = rows[i].num; }
    }
    if (maxAmount <= 0) { maxAmount = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'ow-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'ow-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'ow-chart-bar');
      pct = Math.round(rows[i].num / maxAmount * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = String(rows[i].num);
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="online-whiteboard"]');
    if (!root) { return; }
    var board = root.querySelector('#ow-board');
    var result = root.querySelector('#ow-result');
    var error = root.querySelector('#ow-error');
    var status = root.querySelector('#ow-status');
    var chart = root.querySelector('#ow-chart');
    if (!board || !result || !error || !status || !chart) { return; }
    var ctx = board.getContext('2d');
    var strokes = [];
    var currentStroke = null;
    var drawing = false;

    function pointFromEvent(event) {
      var rect = board.getBoundingClientRect();
      var scaleX = board.width / rect.width;
      var scaleY = board.height / rect.height;
      return { x: (event.clientX - rect.left) * scaleX, y: (event.clientY - rect.top) * scaleY };
    }

    function redraw() {
      var i;
      var j;
      var stroke;
      ctx.clearRect(0, 0, board.width, board.height);
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      for (i = 0; i < strokes.length; i++) {
        stroke = strokes[i];
        if (stroke.length < 1) { continue; }
        ctx.beginPath();
        ctx.moveTo(stroke[0].x, stroke[0].y);
        for (j = 1; j < stroke.length; j++) {
          ctx.lineTo(stroke[j].x, stroke[j].y);
        }
        ctx.stroke();
      }
    }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = { strokeTotal: strokeCount(strokes), pointTotal: countPoints(strokes) };
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = whiteboardText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Whiteboard counted.';
    }

    function clearAll() {
      strokes = [];
      currentStroke = null;
      drawing = false;
      redraw();
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      board.focus();
    }

    board.addEventListener('pointerdown', function (event) {
      drawing = true;
      currentStroke = [pointFromEvent(event)];
      strokes.push(currentStroke);
      board.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    board.addEventListener('pointermove', function (event) {
      if (!drawing || !currentStroke) { return; }
      currentStroke.push(pointFromEvent(event));
      redraw();
      event.preventDefault();
    });

    function endStroke() {
      drawing = false;
      currentStroke = null;
    }

    board.addEventListener('pointerup', endStroke);
    board.addEventListener('pointercancel', endStroke);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#ow-calc').addEventListener('click', calcNow);
    root.querySelector('#ow-clear').addEventListener('click', clearAll);
    root.querySelector('#ow-example').addEventListener('click', function () {
      strokes = [[
        { x: 50, y: 350 },
        { x: 150, y: 100 },
        { x: 250, y: 300 },
        { x: 350, y: 100 },
        { x: 450, y: 300 },
        { x: 550, y: 150 }
      ]];
      redraw();
      calcNow();
    });
    root.querySelector('#ow-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ow-download').addEventListener('click', function () {
      downloadImage(board);
      status.textContent = 'Drawing downloaded as a PNG image.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
