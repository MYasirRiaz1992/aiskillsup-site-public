(function () {
  'use strict';

  var MAX_LENGTH = 20;

  var BLOCK = {
    'A': [' ### ', '#   #', '#####', '#   #', '#   #'],
    'B': ['#### ', '#   #', '#### ', '#   #', '#### '],
    'C': [' ### ', '#   #', '#    ', '#   #', ' ### '],
    'D': ['#### ', '#   #', '#   #', '#   #', '#### '],
    'E': ['#####', '#    ', '#### ', '#    ', '#####'],
    'F': ['#####', '#    ', '#### ', '#    ', '#    '],
    'G': [' ### ', '#   #', '#  ##', '#   #', ' ### '],
    'H': ['#   #', '#   #', '#####', '#   #', '#   #'],
    'I': ['#####', '  #  ', '  #  ', '  #  ', '#####'],
    'J': ['  ###', '    #', '    #', '#   #', ' ### '],
    'K': ['#   #', '#  # ', '###  ', '#  # ', '#   #'],
    'L': ['#    ', '#    ', '#    ', '#    ', '#####'],
    'M': ['#   #', '## ##', '# # #', '#   #', '#   #'],
    'N': ['#   #', '##  #', '# # #', '#  ##', '#   #'],
    'O': [' ### ', '#   #', '#   #', '#   #', ' ### '],
    'P': ['#### ', '#   #', '#### ', '#    ', '#    '],
    'Q': [' ### ', '#   #', '#   #', '#  # ', ' ## #'],
    'R': ['#### ', '#   #', '#### ', '#  # ', '#   #'],
    'S': [' ####', '#    ', ' ### ', '    #', '#### '],
    'T': ['#####', '  #  ', '  #  ', '  #  ', '  #  '],
    'U': ['#   #', '#   #', '#   #', '#   #', ' ### '],
    'V': ['#   #', '#   #', '#   #', ' # # ', '  #  '],
    'W': ['#   #', '#   #', '# # #', '## ##', '#   #'],
    'X': ['#   #', ' # # ', '  #  ', ' # # ', '#   #'],
    'Y': ['#   #', '#   #', ' # # ', '  #  ', '  #  '],
    'Z': ['#####', '   # ', '  #  ', ' #   ', '#####'],
    '0': [' ### ', '#  ##', '# # #', '##  #', ' ### '],
    '1': ['  #  ', ' ##  ', '  #  ', '  #  ', '#####'],
    '2': [' ### ', '#   #', '   # ', '  #  ', '#####'],
    '3': ['#### ', '    #', ' ### ', '    #', '#### '],
    '4': ['   # ', '  ## ', ' # # ', '#####', '   # '],
    '5': ['#####', '#    ', '#### ', '    #', '#### '],
    '6': [' ### ', '#    ', '#### ', '#   #', ' ### '],
    '7': ['#####', '    #', '   # ', '  #  ', '  #  '],
    '8': [' ### ', '#   #', ' ### ', '#   #', ' ### '],
    '9': [' ### ', '#   #', ' ####', '    #', ' ### '],
    ' ': ['     ', '     ', '     ', '     ', '     ']
  };

  var BANNER = {
    'A': [' * ', '* *', '***', '* *', '* *'],
    'B': ['** ', '* *', '** ', '* *', '** '],
    'C': [' **', '*  ', '*  ', '*  ', ' **'],
    'D': ['** ', '* *', '* *', '* *', '** '],
    'E': ['***', '*  ', '** ', '*  ', '***'],
    'F': ['***', '*  ', '** ', '*  ', '*  '],
    'G': [' **', '*  ', '* *', '* *', ' **'],
    'H': ['* *', '* *', '***', '* *', '* *'],
    'I': ['***', ' * ', ' * ', ' * ', '***'],
    'J': [' **', '  *', '  *', '* *', ' * '],
    'K': ['* *', '* *', '** ', '* *', '* *'],
    'L': ['*  ', '*  ', '*  ', '*  ', '***'],
    'M': ['* *', '***', '* *', '* *', '* *'],
    'N': ['* *', '***', '***', '* *', '* *'],
    'O': [' * ', '* *', '* *', '* *', ' * '],
    'P': ['** ', '* *', '** ', '*  ', '*  '],
    'Q': [' * ', '* *', '* *', '** ', ' **'],
    'R': ['** ', '* *', '** ', '* *', '* *'],
    'S': [' **', '*  ', ' * ', '  *', '** '],
    'T': ['***', ' * ', ' * ', ' * ', ' * '],
    'U': ['* *', '* *', '* *', '* *', ' * '],
    'V': ['* *', '* *', '* *', '* *', ' * '],
    'W': ['* *', '* *', '***', '***', '* *'],
    'X': ['* *', '* *', ' * ', '* *', '* *'],
    'Y': ['* *', '* *', ' * ', ' * ', ' * '],
    'Z': ['***', '  *', ' * ', '*  ', '***'],
    '0': [' * ', '* *', '* *', '* *', ' * '],
    '1': [' * ', '** ', ' * ', ' * ', '***'],
    '2': ['** ', '  *', ' * ', '*  ', '***'],
    '3': ['** ', '  *', ' * ', '  *', '** '],
    '4': ['* *', '* *', '***', '  *', '  *'],
    '5': ['***', '*  ', '** ', '  *', '** '],
    '6': [' * ', '*  ', '** ', '* *', ' * '],
    '7': ['***', '  *', ' * ', ' * ', ' * '],
    '8': [' * ', '* *', ' * ', '* *', ' * '],
    '9': [' * ', '* *', ' **', '  *', ' * '],
    ' ': ['   ', '   ', '   ', '   ', '   ']
  };

  function trimRight(line) {
    return line.replace(/\s+$/, '');
  }

  function asciiArt(text, style) {
    if (typeof text !== 'string') { return null; }
    if (text.length === 0 || text.length > MAX_LENGTH) { return null; }
    var upper = text.toUpperCase();
    var font = style === 'banner' ? BANNER : BLOCK;
    var chars = [];
    var i;
    for (i = 0; i < upper.length; i++) {
      if (font[upper[i]]) { chars.push(upper[i]); }
    }
    if (chars.length === 0) { return null; }
    var hasVisibleChar = false;
    for (i = 0; i < chars.length; i++) {
      if (chars[i] !== ' ') { hasVisibleChar = true; }
    }
    if (!hasVisibleChar) { return null; }
    var rows = ['', '', '', '', ''];
    var c;
    var r;
    for (c = 0; c < chars.length; c++) {
      var glyph = font[chars[c]];
      for (r = 0; r < 5; r++) {
        if (c > 0) { rows[r] += ' '; }
        rows[r] += glyph[r];
      }
    }
    for (r = 0; r < 5; r++) {
      rows[r] = trimRight(rows[r]);
    }
    var art = rows.join('\n');
    var width = 0;
    for (r = 0; r < 5; r++) {
      if (rows[r].length > width) { width = rows[r].length; }
    }
    return { art: art, width: width, height: 5, style: style === 'banner' ? 'banner' : 'block' };
  }

  function asciiVisual(art) {
    if (!art || typeof art.art !== 'string' || art.art === '') { return null; }
    return {
      art: art.art,
      text: art.width + ' characters wide, ' + art.height + ' lines tall'
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { asciiArt: asciiArt, asciiVisual: asciiVisual };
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
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="ascii-art-generator"]');
    if (!root) { return; }
    var textInput = root.querySelector('#aa-text');
    var styleSelect = root.querySelector('#aa-style');
    var result = root.querySelector('#aa-result');
    var error = root.querySelector('#aa-error');
    var status = root.querySelector('#aa-status');
    var visualEmpty = root.querySelector('#aa-visual-empty');
    var visualContent = root.querySelector('#aa-visual-content');
    var visualText = root.querySelector('#aa-visual-text');
    var visualArt = root.querySelector('#aa-visual-art');
    if (!textInput || !styleSelect || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualArt) { return; }
    var lastArt = null;

    function renderVisual(art) {
      if (!art) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        visualText.textContent = '';
        visualArt.textContent = '';
        return;
      }
      var visual = asciiVisual(art);
      if (!visual) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = visual.text;
      visualArt.textContent = visual.art;
    }

    function generate() {
      error.textContent = '';
      status.textContent = '';
      if (textInput.value.trim() === '') {
        error.textContent = 'Enter a word first. Letters and numbers only, up to 20 characters.';
        result.textContent = '';
        lastArt = null;
        renderVisual(null);
        return;
      }
      var art = asciiArt(textInput.value, styleSelect.value);
      if (!art) {
        error.textContent = 'Enter a word with letters and numbers only, up to 20 characters.';
        result.textContent = '';
        lastArt = null;
        renderVisual(null);
        return;
      }
      lastArt = art;
      result.textContent = 'Your ASCII art is ready. It is ' + art.width + ' characters wide and ' + art.height + ' lines tall.';
      renderVisual(art);
    }
    root.querySelector('#aa-generate').addEventListener('click', generate);

    function clearAll() {
      textInput.value = '';
      styleSelect.value = 'block';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      lastArt = null;
      renderVisual(null);
      textInput.focus();
    }
    root.querySelector('#aa-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); generate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    textInput.addEventListener('keydown', onKey);
    styleSelect.addEventListener('keydown', onKey);

    root.querySelector('#aa-example').addEventListener('click', function () {
      textInput.value = 'HI';
      styleSelect.value = 'block';
      generate();
    });
    root.querySelector('#aa-copy').addEventListener('click', function () {
      if (!lastArt) { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(lastArt.art, status, 'Art copied.');
    });
    root.querySelector('#aa-download').addEventListener('click', function () {
      if (!lastArt) { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(lastArt.art + '\n', 'ascii-art.txt');
      status.textContent = 'Art downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
