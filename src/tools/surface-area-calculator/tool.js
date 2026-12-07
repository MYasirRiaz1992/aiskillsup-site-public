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

  function calcSurfaceArea(shape, dims) {
    if (!dims) { return null; }
    if (shape === 'cube') {
      if (dims.side == null) { return null; }
      return 6 * dims.side * dims.side;
    }
    if (shape === 'box') {
      if (dims.length == null || dims.width == null || dims.height == null) { return null; }
      return 2 * (dims.length * dims.width + dims.length * dims.height + dims.width * dims.height);
    }
    if (shape === 'cylinder') {
      if (dims.radius == null || dims.height == null) { return null; }
      return 2 * Math.PI * dims.radius * (dims.radius + dims.height);
    }
    if (shape === 'sphere') {
      if (dims.radius == null) { return null; }
      return 4 * Math.PI * dims.radius * dims.radius;
    }
    return null;
  }

  function surfaceAreaSummary(shape, dims) {
    var a = calcSurfaceArea(shape, dims);
    if (a == null) { return ''; }
    if (shape === 'cube') {
      return 'The surface area of a cube with side ' + formatNum(dims.side) + ' is ' + formatNum(a) + '.';
    }
    if (shape === 'box') {
      return 'The surface area of a box ' + formatNum(dims.length) + ' by ' + formatNum(dims.width) + ' by ' + formatNum(dims.height) + ' is ' + formatNum(a) + '.';
    }
    if (shape === 'cylinder') {
      return 'The surface area of a cylinder with radius ' + formatNum(dims.radius) + ' and height ' + formatNum(dims.height) + ' is ' + formatNum(a) + '.';
    }
    if (shape === 'sphere') {
      return 'The surface area of a sphere with radius ' + formatNum(dims.radius) + ' is ' + formatNum(a) + '.';
    }
    return '';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, calcSurfaceArea: calcSurfaceArea, surfaceAreaSummary: surfaceAreaSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="surface-area-calculator"]');
    if (!root) { return; }
    var shapeField = root.querySelector('#surface-area-calculator-shape');
    var result = root.querySelector('#surface-area-calculator-result');
    var status = root.querySelector('#surface-area-calculator-status');
    var visual = root.querySelector('#surface-area-calculator-visual');
    if (!shapeField || !result) { return; }

    var lastSummary = '';

    function fieldValue(id) {
      var el = root.querySelector('#' + id);
      if (!el) { return null; }
      return parseNum(el.value);
    }

    function showFields() {
      var shape = shapeField.value;
      var cubeFields = root.querySelector('#surface-area-calculator-cube-fields');
      var boxFields = root.querySelector('#surface-area-calculator-box-fields');
      var cylinderFields = root.querySelector('#surface-area-calculator-cylinder-fields');
      var sphereFields = root.querySelector('#surface-area-calculator-sphere-fields');
      if (cubeFields) { cubeFields.style.display = shape === 'cube' ? 'block' : 'none'; }
      if (boxFields) { boxFields.style.display = shape === 'box' ? 'block' : 'none'; }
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
        row.className = 'surface-area-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'surface-area-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'surface-area-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function readDims(shape) {
      if (shape === 'cube') {
        return { side: fieldValue('surface-area-calculator-side') };
      }
      if (shape === 'box') {
        return { length: fieldValue('surface-area-calculator-length'), width: fieldValue('surface-area-calculator-width'), height: fieldValue('surface-area-calculator-height') };
      }
      if (shape === 'cylinder') {
        return { radius: fieldValue('surface-area-calculator-cylinder-radius'), height: fieldValue('surface-area-calculator-cylinder-height') };
      }
      if (shape === 'sphere') {
        return { radius: fieldValue('surface-area-calculator-sphere-radius') };
      }
      return null;
    }

    function compute() {
      showFields();
      var shape = shapeField.value;
      var dims = readDims(shape);
      var a = calcSurfaceArea(shape, dims);
      if (a == null) {
        result.textContent = 'Type a number above zero for each size of the shape you picked. Empty boxes or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = surfaceAreaSummary(shape, dims);
      result.textContent = lastSummary;
      var items = [];
      if (shape === 'cube') {
        items.push({ label: 'Side', value: dims.side });
      } else if (shape === 'box') {
        items.push({ label: 'Length', value: dims.length });
        items.push({ label: 'Width', value: dims.width });
        items.push({ label: 'Height', value: dims.height });
      } else if (shape === 'cylinder') {
        items.push({ label: 'Radius', value: dims.radius });
        items.push({ label: 'Height', value: dims.height });
      } else if (shape === 'sphere') {
        items.push({ label: 'Radius', value: dims.radius });
      }
      items.push({ label: 'Surface area', value: a });
      renderBars(items);
    }

    function loadExample() {
      shapeField.value = 'cube';
      root.querySelector('#surface-area-calculator-side').value = '3';
      compute();
      if (status) { status.textContent = 'Example loaded. A cube with side 3 has surface area 54.'; }
    }

    function clearAll() {
      var inputs = root.querySelectorAll('input');
      for (var i = 0; i < inputs.length; i++) { inputs[i].value = ''; }
      shapeField.value = 'cube';
      lastSummary = '';
      result.textContent = 'Pick a shape and type its sizes to find the surface area.';
      if (status) { status.textContent = ''; }
      showFields();
      renderBars([]);
    }

    shapeField.addEventListener('change', compute);
    var allInputs = root.querySelectorAll('input');
    for (var k = 0; k < allInputs.length; k++) {
      allInputs[k].addEventListener('input', compute);
    }

    root.querySelector('#surface-area-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#surface-area-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#surface-area-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'surface-area-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#surface-area-calculator-clear').addEventListener('click', clearAll);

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
