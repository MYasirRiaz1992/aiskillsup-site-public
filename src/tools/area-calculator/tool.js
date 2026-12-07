(function () {
  'use strict';

  function formatNum(n) {
    if (!isFinite(n)) { return String(n); }
    var r = Math.round(n * 10000) / 10000;
    return String(r);
  }

  function parseNum(text) {
    if (typeof text !== 'string') { return null; }
    if (text.trim() === '') { return null; }
    var n = Number(text);
    if (!isFinite(n)) { return null; }
    return n;
  }

  function positive(n) {
    if (typeof n !== 'number') { return false; }
    if (!isFinite(n)) { return false; }
    if (n <= 0) { return false; }
    return true;
  }

  function rectangleArea(length, width) {
    if (!positive(length) || !positive(width)) { return null; }
    return length * width;
  }

  function squareArea(side) {
    if (!positive(side)) { return null; }
    return side * side;
  }

  function triangleArea(base, height) {
    if (!positive(base) || !positive(height)) { return null; }
    return 0.5 * base * height;
  }

  function circleArea(radius) {
    if (!positive(radius)) { return null; }
    return Math.PI * radius * radius;
  }

  function shapeArea(shape, values) {
    if (shape === 'rectangle') { return rectangleArea(values.length, values.width); }
    if (shape === 'square') { return squareArea(values.side); }
    if (shape === 'triangle') { return triangleArea(values.base, values.height); }
    if (shape === 'circle') { return circleArea(values.radius); }
    return null;
  }

  function shapeName(shape) {
    if (shape === 'rectangle') { return 'rectangle'; }
    if (shape === 'square') { return 'square'; }
    if (shape === 'triangle') { return 'triangle'; }
    if (shape === 'circle') { return 'circle'; }
    return 'shape';
  }

  function areaSummary(shape, values) {
    var area = shapeArea(shape, values);
    if (area === null) { return ''; }
    if (shape === 'rectangle') {
      return 'A rectangle ' + formatNum(values.length) + ' by ' + formatNum(values.width) + ' has area ' + formatNum(area) + '.';
    }
    if (shape === 'square') {
      return 'A square with side ' + formatNum(values.side) + ' has area ' + formatNum(area) + '.';
    }
    if (shape === 'triangle') {
      return 'A triangle with base ' + formatNum(values.base) + ' and height ' + formatNum(values.height) + ' has area ' + formatNum(area) + '.';
    }
    if (shape === 'circle') {
      return 'A circle with radius ' + formatNum(values.radius) + ' has area ' + formatNum(area) + '.';
    }
    return '';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatNum: formatNum, parseNum: parseNum, rectangleArea: rectangleArea, squareArea: squareArea, triangleArea: triangleArea, circleArea: circleArea, shapeArea: shapeArea, shapeName: shapeName, areaSummary: areaSummary };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="area-calculator"]');
    if (!root) { return; }
    var shapeField = root.querySelector('#area-calculator-shape');
    var lengthField = root.querySelector('#area-calculator-length');
    var widthField = root.querySelector('#area-calculator-width');
    var sideField = root.querySelector('#area-calculator-side');
    var baseField = root.querySelector('#area-calculator-base');
    var heightField = root.querySelector('#area-calculator-height');
    var radiusField = root.querySelector('#area-calculator-radius');
    var result = root.querySelector('#area-calculator-result');
    var status = root.querySelector('#area-calculator-status');
    var visual = root.querySelector('#area-calculator-visual');
    if (!shapeField || !lengthField || !widthField || !sideField || !baseField || !heightField || !radiusField || !result) { return; }

    var lastSummary = '';

    function showFields() {
      var shape = shapeField.value;
      root.querySelector('#area-calculator-rectangle-fields').style.display = shape === 'rectangle' ? '' : 'none';
      root.querySelector('#area-calculator-square-fields').style.display = shape === 'square' ? '' : 'none';
      root.querySelector('#area-calculator-triangle-fields').style.display = shape === 'triangle' ? '' : 'none';
      root.querySelector('#area-calculator-circle-fields').style.display = shape === 'circle' ? '' : 'none';
    }

    function readValues() {
      var shape = shapeField.value;
      if (shape === 'rectangle') { return { length: parseNum(lengthField.value), width: parseNum(widthField.value) }; }
      if (shape === 'square') { return { side: parseNum(sideField.value) }; }
      if (shape === 'triangle') { return { base: parseNum(baseField.value), height: parseNum(heightField.value) }; }
      if (shape === 'circle') { return { radius: parseNum(radiusField.value) }; }
      return {};
    }

    function renderBars(items) {
      while (visual.firstChild) { visual.removeChild(visual.firstChild); }
      if (!items || items.length === 0) {
        var emptyLine = document.createElement('p');
        emptyLine.textContent = 'Pick a shape to see the bars.';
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
        row.className = 'area-calculator-bar-row';
        var label = document.createElement('p');
        label.className = 'area-calculator-bar-label';
        label.textContent = items[j].label + ': ' + formatNum(items[j].value);
        row.appendChild(label);
        var bar = document.createElement('div');
        bar.className = 'area-calculator-bar';
        bar.style.width = (Math.abs(items[j].value) / maxAbs * 100) + '%';
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', items[j].label + ' ' + formatNum(items[j].value));
        row.appendChild(bar);
        visual.appendChild(row);
      }
    }

    function compute() {
      showFields();
      var shape = shapeField.value;
      var values = readValues();
      var area = shapeArea(shape, values);
      if (area === null) {
        result.textContent = 'Type sizes that are above 0 for the ' + shapeName(shape) + ', for example a rectangle 4 by 5. Empty input or words that are not numbers cannot be used.';
        lastSummary = '';
        renderBars([]);
        return;
      }
      lastSummary = areaSummary(shape, values);
      result.textContent = lastSummary;
      var items = [];
      if (shape === 'rectangle') {
        items.push({ label: 'Length', value: values.length });
        items.push({ label: 'Width', value: values.width });
      } else if (shape === 'square') {
        items.push({ label: 'Side', value: values.side });
      } else if (shape === 'triangle') {
        items.push({ label: 'Base', value: values.base });
        items.push({ label: 'Height', value: values.height });
      } else if (shape === 'circle') {
        items.push({ label: 'Radius', value: values.radius });
      }
      items.push({ label: 'Area', value: area });
      renderBars(items);
    }

    function loadExample() {
      shapeField.value = 'rectangle';
      lengthField.value = '4';
      widthField.value = '5';
      compute();
      if (status) { status.textContent = 'Example loaded. A rectangle 4 by 5 has area 20.'; }
    }

    function clearAll() {
      lengthField.value = '';
      widthField.value = '';
      sideField.value = '';
      baseField.value = '';
      heightField.value = '';
      radiusField.value = '';
      lastSummary = '';
      result.textContent = 'Pick a shape and type its sizes to find the area.';
      if (status) { status.textContent = ''; }
      renderBars([]);
    }

    shapeField.addEventListener('change', compute);
    lengthField.addEventListener('input', compute);
    widthField.addEventListener('input', compute);
    sideField.addEventListener('input', compute);
    baseField.addEventListener('input', compute);
    heightField.addEventListener('input', compute);
    radiusField.addEventListener('input', compute);

    root.querySelector('#area-calculator-example').addEventListener('click', loadExample);

    root.querySelector('#area-calculator-copy').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(line).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = line;
      }
    });

    root.querySelector('#area-calculator-download').addEventListener('click', function () {
      var line = lastSummary || result.textContent;
      var blob = new Blob([line + '\n'], { type: 'text/plain' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'area-calculator-result.txt');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (status) { status.textContent = 'Result downloaded.'; }
    });

    root.querySelector('#area-calculator-clear').addEventListener('click', clearAll);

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
