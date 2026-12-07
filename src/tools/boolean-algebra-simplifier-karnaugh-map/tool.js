(function () {
  'use strict';

  var VAR_NAMES = ['A', 'B', 'C', 'D'];

  function precedence(op) {
    if (op === '~') { return 3; }
    if (op === '&') { return 2; }
    if (op === '|') { return 1; }
    return 0;
  }

  function toPostfix(input) {
    var text = input.replace(/\bAND\b/gi, '&').replace(/\bOR\b/gi, '|').replace(/\bNOT\b/gi, '~');
    text = text.toUpperCase();
    text = text.split('+').join('|').split('.').join('&');
    var guard = 0;
    while (text.indexOf("'") !== -1 && guard < 10) {
      text = text.replace(/([A-D])'/g, '(~$1)').replace(/\(([^()]*)\)'/g, '(~($1))');
      guard = guard + 1;
    }
    if (text.indexOf("'") !== -1) {
      throw new Error('The tick mark for NOT must follow a letter or a bracket group.');
    }
    var output = [];
    var stack = [];
    var i;
    var ch;
    for (i = 0; i < text.length; i = i + 1) {
      ch = text.charAt(i);
      if (ch === ' ' || ch === '\t') { continue; }
      if (ch >= 'A' && ch <= 'D') {
        output.push({ kind: 'letter', name: ch });
      } else if (ch === '~' || ch === '&' || ch === '|') {
        while (stack.length > 0) {
          var top = stack[stack.length - 1];
          if (top === '(') { break; }
          if (ch === '~' && precedence(top) > precedence(ch)) { output.push({ kind: 'op', op: stack.pop() }); }
          else if (ch !== '~' && precedence(top) >= precedence(ch)) { output.push({ kind: 'op', op: stack.pop() }); }
          else { break; }
        }
        stack.push(ch);
      } else if (ch === '(') {
        stack.push(ch);
      } else if (ch === ')') {
        var found = false;
        while (stack.length > 0) {
          var popped = stack.pop();
          if (popped === '(') { found = true; break; }
          output.push({ kind: 'op', op: popped });
        }
        if (!found) { throw new Error('There is an extra closing bracket.'); }
      } else {
        throw new Error('The character "' + ch + '" is not allowed. Use letters A to D with AND, OR and NOT.');
      }
    }
    while (stack.length > 0) {
      var left = stack.pop();
      if (left === '(') { throw new Error('There is an opening bracket with no closing bracket.'); }
      output.push({ kind: 'op', op: left });
    }
    if (output.length === 0) { throw new Error('Enter an expression first.'); }
    return output;
  }

  function runPostfix(postfix, assignment) {
    var stack = [];
    var i;
    for (i = 0; i < postfix.length; i = i + 1) {
      var token = postfix[i];
      if (token.kind === 'letter') {
        stack.push(assignment[token.name] ? 1 : 0);
      } else if (token.op === '~') {
        if (stack.length < 1) { throw new Error('NOT has nothing to work on.'); }
        stack.push(1 - stack.pop());
      } else {
        if (stack.length < 2) { throw new Error('AND or OR is missing a side.'); }
        var b = stack.pop();
        var a = stack.pop();
        if (token.op === '&') { stack.push(a && b ? 1 : 0); }
        else { stack.push(a || b ? 1 : 0); }
      }
    }
    if (stack.length !== 1) { throw new Error('The expression is not complete. Check the AND and OR signs.'); }
    return stack[0];
  }

  function parseExpressionToMinterms(input, varCount) {
    if (typeof varCount !== 'number' || varCount < 2 || varCount > 4 || Math.floor(varCount) !== varCount) {
      throw new Error('Number of variables must be 2, 3 or 4.');
    }
    var trimmed = String(input).trim();
    if (trimmed === '') { throw new Error('Enter an expression first.'); }
    if (trimmed === '0') { return []; }
    if (trimmed === '1') {
      var all = [];
      var t;
      for (t = 0; t < (1 << varCount); t = t + 1) { all.push(t); }
      return all;
    }
    var postfix = toPostfix(trimmed);
    var vars = VAR_NAMES.slice(0, varCount);
    var minterms = [];
    var mask;
    var i;
    for (mask = 0; mask < (1 << varCount); mask = mask + 1) {
      var assignment = {};
      for (i = 0; i < varCount; i = i + 1) {
        assignment[vars[i]] = (mask >> (varCount - 1 - i)) & 1;
      }
      if (runPostfix(postfix, assignment) === 1) { minterms.push(mask); }
    }
    return minterms;
  }

  function parseMintermsToList(input, varCount) {
    if (typeof varCount !== 'number' || varCount < 2 || varCount > 4 || Math.floor(varCount) !== varCount) {
      throw new Error('Number of variables must be 2, 3 or 4.');
    }
    var trimmed = String(input).trim();
    if (trimmed === '') { throw new Error('Enter the minterms first, as numbers separated by commas.'); }
    var top = (1 << varCount) - 1;
    var parts = trimmed.split(',');
    var out = [];
    var i;
    for (i = 0; i < parts.length; i = i + 1) {
      var raw = parts[i].trim();
      if (raw === '') { throw new Error('Each minterm must be a number. Remove the empty entry.'); }
      var num = Number(raw);
      if (isNaN(num) || Math.floor(num) !== num || num < 0 || num > top) {
        throw new Error('Minterm "' + raw + '" is not allowed. Use whole numbers from 0 to ' + top + '.');
      }
      if (out.indexOf(num) === -1) { out.push(num); }
    }
    out.sort(function (a, b) { return a - b; });
    return out;
  }

  function countOnes(bits) {
    var count = 0;
    var i;
    for (i = 0; i < bits.length; i = i + 1) { if (bits.charAt(i) === '1') { count = count + 1; } }
    return count;
  }

  function countLiterals(bits) {
    var count = 0;
    var i;
    for (i = 0; i < bits.length; i = i + 1) { if (bits.charAt(i) !== '-') { count = count + 1; } }
    return count;
  }

  function termToString(bits, varCount) {
    var parts = [];
    var i;
    for (i = 0; i < varCount; i = i + 1) {
      var ch = bits.charAt(i);
      if (ch === '1') { parts.push(VAR_NAMES[i]); }
      else if (ch === '0') { parts.push(VAR_NAMES[i] + "'"); }
    }
    if (parts.length === 0) { return '1'; }
    return parts.join('.');
  }

  function mintermsToExpression(minterms, varCount) {
    if (minterms.length === 0) { return '0'; }
    if (minterms.length === (1 << varCount)) { return '1'; }
    var terms = [];
    var i;
    for (i = 0; i < minterms.length; i = i + 1) {
      var bits = minterms[i].toString(2);
      while (bits.length < varCount) { bits = '0' + bits; }
      terms.push({ bits: bits, covered: [minterms[i]], combined: false });
    }
    var primes = [];
    var changed = true;
    while (changed) {
      changed = false;
      var next = [];
      var used = [];
      var a;
      var b;
      for (a = 0; a < terms.length; a = a + 1) { used.push(false); }
      for (a = 0; a < terms.length; a = a + 1) {
        for (b = a + 1; b < terms.length; b = b + 1) {
          if (countOnes(terms[a].bits) + 1 !== countOnes(terms[b].bits) && countOnes(terms[b].bits) + 1 !== countOnes(terms[a].bits)) { continue; }
          var diffPos = -1;
          var diffCount = 0;
          var k;
          var ok = true;
          for (k = 0; k < varCount; k = k + 1) {
            var ca = terms[a].bits.charAt(k);
            var cb = terms[b].bits.charAt(k);
            if (ca !== cb) {
              if (ca === '-' || cb === '-') { ok = false; break; }
              diffCount = diffCount + 1;
              diffPos = k;
            }
          }
          if (!ok || diffCount !== 1) { continue; }
          var merged = '';
          for (k = 0; k < varCount; k = k + 1) {
            merged = merged + (k === diffPos ? '-' : terms[a].bits.charAt(k));
          }
          var mergedCovered = terms[a].covered.concat(terms[b].covered);
          var seen = false;
          var m;
          for (m = 0; m < next.length; m = m + 1) {
            if (next[m].bits === merged) { seen = true; break; }
          }
          if (!seen) { next.push({ bits: merged, covered: mergedCovered, combined: false }); }
          used[a] = true;
          used[b] = true;
          changed = true;
        }
      }
      for (a = 0; a < terms.length; a = a + 1) {
        if (!used[a]) { primes.push(terms[a]); }
      }
      terms = next;
    }
    var uncovered = minterms.slice();
    var chosen = [];
    var guard = 0;
    while (uncovered.length > 0 && guard < 100) {
      guard = guard + 1;
      var best = null;
      var bestCover = -1;
      var bestLit = 999;
      var pi;
      for (pi = 0; pi < primes.length; pi = pi + 1) {
        if (chosen.indexOf(primes[pi]) !== -1) { continue; }
        var coverCount = 0;
        var c;
        for (c = 0; c < primes[pi].covered.length; c = c + 1) {
          if (uncovered.indexOf(primes[pi].covered[c]) !== -1) { coverCount = coverCount + 1; }
        }
        if (coverCount === 0) { continue; }
        var lit = countLiterals(primes[pi].bits);
        if (coverCount > bestCover || (coverCount === bestCover && lit < bestLit)) {
          best = primes[pi];
          bestCover = coverCount;
          bestLit = lit;
        }
      }
      if (!best) { break; }
      chosen.push(best);
      var nextUncovered = [];
      var u;
      for (u = 0; u < uncovered.length; u = u + 1) {
        if (best.covered.indexOf(uncovered[u]) === -1) { nextUncovered.push(uncovered[u]); }
      }
      uncovered = nextUncovered;
    }
    var parts = [];
    var s;
    for (s = 0; s < chosen.length; s = s + 1) { parts.push(termToString(chosen[s].bits, varCount)); }
    parts.sort();
    return parts.join(' + ');
  }

  function simplifyBoolean(input, mode, varCount) {
    var minterms;
    if (mode === 'minterms') {
      minterms = parseMintermsToList(input, varCount);
    } else if (mode === 'expression') {
      minterms = parseExpressionToMinterms(input, varCount);
    } else {
      throw new Error('Pick expression or minterms as the input type.');
    }
    var rows = [];
    var mask;
    for (mask = 0; mask < (1 << varCount); mask = mask + 1) {
      var bits = mask.toString(2);
      while (bits.length < varCount) { bits = '0' + bits; }
      rows.push({ bits: bits, minterm: mask, out: minterms.indexOf(mask) !== -1 ? 1 : 0 });
    }
    return { minterms: minterms, expression: mintermsToExpression(minterms, varCount), truthTable: rows, varCount: varCount };
  }

  function grayOrder(bitCount) {
    var order = [];
    var i;
    for (i = 0; i < (1 << bitCount); i = i + 1) {
      var g = i ^ (i >> 1);
      var bits = g.toString(2);
      while (bits.length < bitCount) { bits = '0' + bits; }
      order.push({ bits: bits, num: g });
    }
    return order;
  }

  function karnaughMapData(varCount, minterms) {
    var rowBitCount = varCount <= 3 ? 1 : 2;
    var colBitCount = varCount - rowBitCount;
    var rows = grayOrder(rowBitCount);
    var cols = grayOrder(colBitCount);
    var grid = [];
    var r;
    var c;
    for (r = 0; r < rows.length; r = r + 1) {
      var row = [];
      for (c = 0; c < cols.length; c = c + 1) {
        var bits = rows[r].bits + cols[c].bits;
        var minterm = parseInt(bits, 2);
        row.push({ minterm: minterm, out: minterms.indexOf(minterm) !== -1 ? 1 : 0 });
      }
      grid.push(row);
    }
    var rowLabels = [];
    var colLabels = [];
    for (r = 0; r < rows.length; r = r + 1) { rowLabels.push(rows[r].bits); }
    for (c = 0; c < cols.length; c = c + 1) { colLabels.push(cols[c].bits); }
    return { rowLabels: rowLabels, colLabels: colLabels, grid: grid, rowVars: VAR_NAMES.slice(0, rowBitCount).join(''), colVars: VAR_NAMES.slice(rowBitCount, varCount).join('') };
  }

  function resultText(input, mode, varCount) {
    var out = simplifyBoolean(input, mode, varCount);
    return 'The simplified expression is ' + out.expression + '.';
  }

  function booleanVisual(input, mode, varCount) {
    var out;
    try { out = simplifyBoolean(input, mode, varCount); } catch (e) { return null; }
    var map = karnaughMapData(varCount, out.minterms);
    var total = 1 << varCount;
    var bars = [
      { label: 'Minterms that give 1: ' + out.minterms.length + ' of ' + total, width: out.minterms.length / total * 100 },
      { label: 'Minterms that give 0: ' + (total - out.minterms.length) + ' of ' + total, width: (total - out.minterms.length) / total * 100 }
    ];
    return {
      bars: bars,
      text: 'The simplified expression is ' + out.expression + '.',
      truthTable: out.truthTable,
      map: map,
      varCount: varCount
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseExpressionToMinterms: parseExpressionToMinterms, parseMintermsToList: parseMintermsToList, mintermsToExpression: mintermsToExpression, simplifyBoolean: simplifyBoolean, karnaughMapData: karnaughMapData, resultText: resultText, booleanVisual: booleanVisual };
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
    var root = document.querySelector('[data-tool-shell="boolean-algebra-simplifier-karnaugh-map"]');
    if (!root) { return; }
    var varsInput = root.querySelector('#ba-vars');
    var modeInput = root.querySelector('#ba-mode');
    var textInput = root.querySelector('#ba-input');
    var result = root.querySelector('#ba-result');
    var error = root.querySelector('#ba-error');
    var status = root.querySelector('#ba-status');
    var visualEmpty = root.querySelector('#ba-visual-empty');
    var visualContent = root.querySelector('#ba-visual-content');
    var visualText = root.querySelector('#ba-visual-text');
    var visualBars = root.querySelector('#ba-visual-bars');
    var truthBox = root.querySelector('#ba-truth-table');
    var kmapBox = root.querySelector('#ba-kmap');
    if (!varsInput || !modeInput || !textInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars || !truthBox || !kmapBox) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      while (truthBox.firstChild) { truthBox.removeChild(truthBox.firstChild); }
      while (kmapBox.firstChild) { kmapBox.removeChild(kmapBox.firstChild); }
      while (visualBars.firstChild) { visualBars.removeChild(visualBars.firstChild); }
      var table = document.createElement('table');
      var headRow = document.createElement('tr');
      var vi;
      for (vi = 0; vi < data.varCount; vi = vi + 1) {
        var th = document.createElement('th');
        th.textContent = VAR_NAMES[vi];
        headRow.appendChild(th);
      }
      var thOut = document.createElement('th');
      thOut.textContent = 'Out';
      headRow.appendChild(thOut);
      table.appendChild(headRow);
      data.truthTable.forEach(function (row) {
        var tr = document.createElement('tr');
        var bi;
        for (bi = 0; bi < row.bits.length; bi = bi + 1) {
          var td = document.createElement('td');
          td.textContent = row.bits.charAt(bi);
          tr.appendChild(td);
        }
        var tdOut = document.createElement('td');
        tdOut.textContent = String(row.out);
        tr.appendChild(tdOut);
        table.appendChild(tr);
      });
      truthBox.appendChild(table);
      var kmapTitle = document.createElement('p');
      kmapTitle.textContent = 'Karnaugh map, rows ' + data.map.rowVars + ', columns ' + data.map.colVars + ':';
      kmapBox.appendChild(kmapTitle);
      var grid = document.createElement('div');
      grid.setAttribute('class', 'ba-kmap-grid');
      grid.style.gridTemplateColumns = 'repeat(' + (data.map.colLabels.length + 1) + ', 1fr)';
      var corner = document.createElement('div');
      corner.setAttribute('class', 'ba-kmap-cell');
      corner.textContent = data.map.rowVars + ' \\ ' + data.map.colVars;
      grid.appendChild(corner);
      data.map.colLabels.forEach(function (label) {
        var cell = document.createElement('div');
        cell.setAttribute('class', 'ba-kmap-cell');
        cell.textContent = label;
        grid.appendChild(cell);
      });
      data.map.grid.forEach(function (row, ri) {
        var rowCell = document.createElement('div');
        rowCell.setAttribute('class', 'ba-kmap-cell');
        rowCell.textContent = data.map.rowLabels[ri];
        grid.appendChild(rowCell);
        row.forEach(function (cellData) {
          var cell = document.createElement('div');
          cell.setAttribute('class', 'ba-kmap-cell');
          cell.textContent = 'm' + cellData.minterm + ': ' + cellData.out;
          grid.appendChild(cell);
        });
      });
      kmapBox.appendChild(grid);
      data.bars.forEach(function (bar) {
        var row = document.createElement('div');
        var label = document.createElement('p');
        label.textContent = bar.label;
        row.appendChild(label);
        var track = document.createElement('div');
        track.setAttribute('class', 'ba-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'ba-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (textInput.value.trim() === '') {
        error.textContent = 'Enter an expression or a list of minterms first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var varCount = Number(varsInput.value);
      var mode = modeInput.value;
      var text;
      try { text = resultText(textInput.value, mode, varCount); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(booleanVisual(textInput.value, mode, varCount));
    }

    function clearAll() {
      textInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      textInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(textInput);

    root.querySelector('#ba-calculate').addEventListener('click', calculateNow);
    root.querySelector('#ba-clear').addEventListener('click', clearAll);
    root.querySelector('#ba-example').addEventListener('click', function () {
      varsInput.value = '2';
      modeInput.value = 'expression';
      textInput.value = "A.B + A.B'";
      calculateNow();
    });
    root.querySelector('#ba-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#ba-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'boolean-algebra-simplifier-karnaugh-map-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
