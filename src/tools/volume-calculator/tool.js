(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseNum(text) {
    if (text === '' || text === null || typeof text === 'undefined') { return null; }
    var n = Number(text);
    if (!isFinite(n) || n <= 0) { return null; }
    return n;
  }

  function calcVolume(shape, dims) {
    if (!dims) { return null; }
    if (shape === 'box') {
      if (dims.length == null || dims.width == null || dims.height == null) { return null; }
      return dims.length * dims.width * dims.height;
    }
    if (shape === 'cube') {
      if (dims.side == null) { return null; }
      return dims.side * dims.side * dims.side;
    }
    if (shape === 'cylinder') {
      if (dims.radius == null || dims.height == null) { return null; }
      return Math.PI * dims.radius * dims.radius * dims.height;
    }
    if (shape === 'sphere') {
      if (dims.radius == null) { return null; }
      return (4 / 3) * Math.PI * dims.radius * dims.radius * dims.radius;
    }
    return null;
  }

  function volumeSummary(shape, dims) {
    var v = calcVolume(shape, dims);
    if (v == null) { return ''; }
    if (shape === 'box') {
      return 'The volume of a box ' + formatNum(dims.length) + ' by ' + formatNum(dims.width) + ' by ' + formatNum(dims.height) + ' is ' + formatNum(v) + '.';
    }
    if (shape === 'cube') {
      return 'The volume of a cube with side ' + formatNum(dims.side) + ' is ' + formatNum(v) + '.';
    }
    if (shape === 'cylinder') {
      return 'The volume of a cylinder with radius ' + formatNum(dims.radius) + ' and height ' + formatNum(dims.height) + ' is ' + formatNum(v) + '.';
    }
    if (shape === 'sphere') {
      return 'The volume of a sphere with radius ' + formatNum(dims.radius) + ' is ' + formatNum(v) + '.';
    }
    return '';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, calcVolume: calcVolume, volumeSummary: volumeSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="volume-calculator"]');
    if (!root) { return; }
    var shapeField = root.querySelector('#volume-calculator-shape');
    var result = root.querySelector('#volume-calculator-result');
    var status = root.querySelector('#volume-calculator-status');
    var visual = root.querySelector('#volume-calculator-visual');
    if (!shapeField || !result) { return; }

    var lastSummary = '';

    function fieldValue(id) {
      var el = root.querySelector('#' + id);
      if (!el) { return null; }
      return parseNum(el.value);
    }

    function showFields() {
      var shape = shapeField.value;
      var boxFields = root.querySelector('#volume-calculator-box-fields');
      var cubeFields = root.querySelector('#volume-calculator-cube-fields');
      var cylinderFields = root.querySelector('#volume-calculator-cylinder-fields');
      var sphereFields = root.querySelector('#volume-calculator-sphere-fields');
      if (boxFields) { boxFields.style.display = shape === 'box' ? 'block' : 'none'; }
      if (cubeFields) { cubeFields.style.display = shape === 'cube' ? 'block' : 'none'; }
      if (cylinderFields) { cylinderFields.style.display = shape === 'cylinder' ? 'block' : 'none'; }
      if (sphereFields) { sphereFields.style.display = shape === 'sphere' ? 'block' : 'none'; }
    }

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a shape and type its sizes to see the bars.';
        visual.appendChild(emptyLine);
        return;
      }
      var maxAbs = 0;
      for (var i = 0; i < items.length; i++) {
        var v = Math.abs(items[i].value);
        if (v > maxAbs) { maxAbs = v; }
      }
      if (maxAbs === 0) { maxAbs = 1; }
      for (var j = 0; j < items.length; j++) {
        var row = document.createElement('div');
        row.className = 'volume-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'volume-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'volume-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function readDims(shape) {
      if (shape === 'box') {
        return { length: fieldValue('volume-calculator-length'), width: fieldValue('volume-calculator-width'), height: fieldValue('volume-calculator-height') };
      }
      if (shape === 'cube') {
        return { side: fieldValue('volume-calculator-side') };
      }
      if (shape === 'cylinder') {
        return { radius: fieldValue('volume-calculator-cylinder-radius'), height: fieldValue('volume-calculator-cylinder-height') };
      }
      if (shape === 'sphere') {
        return { radius: fieldValue('volume-calculator-sphere-radius') };
      }
      return null;
    }

    function compute() {
      showFields();
      var shape = shapeField.value;
      var dims = readDims(shape);
      var v = calcVolume(shape, dims);
      if (v == null) {
        result.textContent = 'Type a number above zero for each size of the shape you picked. Empty boxes or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = volumeSummary(shape, dims);
      result.textContent = lastSummary;
      var items = [];
      if (shape === 'box') {
        items.push({ label: 'Length', value: dims.length });
        items.push({ label: 'Width', value: dims.width });
        items.push({ label: 'Height', value: dims.height });
      } else if (shape === 'cube') {
        items.push({ label: 'Side', value: dims.side });
      } else if (shape === 'cylinder') {
        items.push({ label: 'Radius', value: dims.radius });
        items.push({ label: 'Height', value: dims.height });
      } else if (shape === 'sphere') {
        items.push({ label: 'Radius', value: dims.radius });
      }
      items.push({ label: 'Volume', value: v });
      renderBars(items);
    }

    function loadExample() {
      shapeField.value = 'box';
      root.querySelector('#volume-calculator-length').value = '2';
      root.querySelector('#volume-calculator-width').value = '3';
      root.querySelector('#volume-calculator-height').value = '4';
      compute();
      if (status) { status.textContent = 'Example loaded. A box 2 by 3 by 4 has volume 24.'; }
    }

    function clearAll() {
      var inputs = root.querySelectorAll('input');
      for (var i = 0; i < inputs.length; i++) { inputs[i].value = ''; }
      shapeField.value = 'box';
      lastSummary = '';
      result.textContent = 'Pick a shape and type its sizes to find the volume.';
      if (status) { status.textContent = ''; }
      showFields();
      renderBars([]);
    }

    shapeField.addEventListener('change', compute);
    var allInputs = root.querySelectorAll('input');
    for (var k = 0; k < allInputs.length; k++) {
      allInputs[k].addEventListener('input', compute);
    }

    root.querySelector('#volume-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#volume-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#volume-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'volume-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#volume-calculator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    compute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
