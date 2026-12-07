(function () {
  'use strict';

  function normalizeHex(input) {
    if (typeof input !== 'string') { return ''; }
    var s = input.replace(/^\s+|\s+$/g, '').toLowerCase();
    if (s.charAt(0) === '#') { s = s.slice(1); }
    if (/^[0-9a-f]{3}$/.test(s)) {
      s = s.charAt(0) + s.charAt(0) + s.charAt(1) + s.charAt(1) + s.charAt(2) + s.charAt(2);
    }
    if (/^[0-9a-f]{6}$/.test(s)) { return '#' + s; }
    return '';
  }

  function trimText(input) {
    if (typeof input !== 'string') { return ''; }
    return input.replace(/^\s+|\s+$/g, '');
  }

  function cleanColors(colors) {
    var out = [];
    for (var i = 0; i < colors.length && out.length < 6; i++) {
      var clean = normalizeHex(colors[i]);
      if (clean) { out.push(clean); }
    }
    return out;
  }

  function cleanNotes(notesText) {
    var out = [];
    var parts = String(notesText || '').split('\n');
    for (var i = 0; i < parts.length; i++) {
      var line = trimText(parts[i]);
      if (line) { out.push(line); }
    }
    return out;
  }

  // Works out where each colour block and each note goes on a 900 by 600 board.
  function boardLayout(colors, notes) {
    var good = cleanColors(colors);
    var cleanNoteLines = cleanNotes(notes);
    var blocks = [];
    var cols = 3;
    var blockW = 280;
    var blockH = 180;
    var gapX = 20;
    var gapY = 20;
    var startX = 10;
    var startY = 10;
    for (var i = 0; i < good.length; i++) {
      var col = i % cols;
      var row = Math.floor(i / cols);
      blocks.push({
        color: good[i],
        x: startX + col * (blockW + gapX),
        y: startY + row * (blockH + gapY),
        w: blockW,
        h: blockH
      });
    }
    var notesY = startY + 2 * (blockH + gapY) + 10;
    var noteLines = [];
    for (var j = 0; j < cleanNoteLines.length; j++) {
      noteLines.push({ text: cleanNoteLines[j], x: 20, y: notesY + j * 28 });
    }
    return { width: 900, height: 600, blocks: blocks, noteLines: noteLines };
  }

  // Checks the board inputs. Returns an error message, or '' when all is fine.
  function validateMoodBoard(colors, notes) {
    if (cleanColors(colors).length === 0) { return 'Pick at least one valid colour.'; }
    if (cleanNotes(notes).length === 0) { return 'Add at least one short note.'; }
    return '';
  }

  function boardSummary(colors, notes) {
    var good = cleanColors(colors);
    var lines = cleanNotes(notes);
    return 'Mood board with ' + good.length + ' colour' + (good.length === 1 ? '' : 's') + ' and ' + lines.length + ' note' + (lines.length === 1 ? '' : 's') + '. Colours: ' + good.join(', ') + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { normalizeHex: normalizeHex, trimText: trimText, cleanColors: cleanColors, cleanNotes: cleanNotes, boardLayout: boardLayout, validateMoodBoard: validateMoodBoard, boardSummary: boardSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="mood-board-maker"]');
    if (!root) { return; }
    var notesField = root.querySelector('#mood-board-maker-notes');
    var result = root.querySelector('#mood-board-maker-result');
    var status = root.querySelector('#mood-board-maker-status');
    var canvas = root.querySelector('#mood-board-maker-canvas');
    if (!notesField || !result || !canvas) { return; }

    var colorFields = [];
    var hexFields = [];
    for (var i = 1; i <= 6; i++) {
      colorFields.push(root.querySelector('#mood-board-maker-color' + i));
      hexFields.push(root.querySelector('#mood-board-maker-hex' + i));
    }

    var lastSummary = '';

    function readColors() {
      var out = [];
      for (var i = 0; i < 6; i++) { out.push(hexFields[i].value); }
      return out;
    }

    function drawBoard() {
      var ctx = canvas.getContext('2d');
      if (!ctx) { return; }
      var layout = boardLayout(readColors(), notesField.value);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, layout.width, layout.height);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      for (var i = 0; i < layout.blocks.length; i++) {
        var b = layout.blocks[i];
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeRect(b.x, b.y, b.w, b.h);
        ctx.fillStyle = '#111827';
        ctx.font = '16px Arial, sans-serif';
        ctx.fillText(b.color, b.x + 8, b.y + b.h - 10);
      }
      ctx.fillStyle = '#111827';
      ctx.font = '18px Arial, sans-serif';
      for (var j = 0; j < layout.noteLines.length; j++) {
        ctx.fillText(layout.noteLines[j].text, layout.noteLines[j].x, layout.noteLines[j].y);
      }
    }

    function build() {
      var error = validateMoodBoard(readColors(), notesField.value);
      drawBoard();
      if (error) {
        result.textContent = error;
        lastSummary = '';
        return;
      }
      lastSummary = boardSummary(readColors(), notesField.value);
      result.textContent = lastSummary + ' The board is made in your browser. Nothing was sent anywhere.';
    }

    function syncHex(index) {
      var clean = normalizeHex(hexFields[index].value);
      if (clean) { colorFields[index].value = clean; }
    }

    for (var k = 0; k < 6; k++) {
      (function (index) {
        hexFields[index].addEventListener('input', function () {
          syncHex(index);
          build();
        });
        colorFields[index].addEventListener('input', function () {
          hexFields[index].value = colorFields[index].value;
          build();
        });
      })(k);
    }

    notesField.addEventListener('input', build);

    root.querySelector('#mood-board-maker-example').addEventListener('click', function () {
      var exampleColors = ['#2563eb', '#7c3aed', '#facc15', '#ffffff', '#ffffff', '#ffffff'];
      for (var i = 0; i < 6; i++) {
        hexFields[i].value = exampleColors[i];
        colorFields[i].value = exampleColors[i];
      }
      notesField.value = 'Calm blue for trust\nWarm purple for ideas\nSunny yellow for energy';
      build();
      if (status) { status.textContent = 'Example loaded. A board with 3 colours and 3 notes is ready.'; }
    });

    root.querySelector('#mood-board-maker-copy').addEventListener('click', function () {
      if (!lastSummary) { if (status) { status.textContent = 'Nothing to copy yet. Pick a colour and add a note first.'; } return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastSummary).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = lastSummary;
      }
    });

    root.querySelector('#mood-board-maker-download').addEventListener('click', function () {
      var error = validateMoodBoard(readColors(), notesField.value);
      if (error) { if (status) { status.textContent = error; } return; }
      drawBoard();
      var pngDataUrl = canvas.toDataURL('image/png');
      var link = document.createElement('a');
      link.setAttribute('href', pngDataUrl);
      link.setAttribute('download', 'mood-board-maker-result.png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (status) { status.textContent = 'Mood board downloaded as PNG.'; }
    });

    function clearAll() {
      var defaults = ['#2563eb', '#7c3aed', '#facc15', '#ffffff', '#ffffff', '#ffffff'];
      for (var i = 0; i < 6; i++) {
        hexFields[i].value = defaults[i];
        colorFields[i].value = defaults[i];
      }
      notesField.value = '';
      lastSummary = '';
      result.textContent = 'Pick up to 6 colours and add short notes to build your mood board.';
      if (status) { status.textContent = ''; }
      drawBoard();
    }

    root.querySelector('#mood-board-maker-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    build();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
