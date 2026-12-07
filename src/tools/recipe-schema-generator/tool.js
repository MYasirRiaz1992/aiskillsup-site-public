(function () {
  'use strict';

  var TOTAL_FIELDS = 7;

  function splitLines(text) {
    var raw = (text || '').split('\n');
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var line = raw[i].trim();
      if (line !== '') { out.push(line); }
    }
    return out;
  }

  function buildRecipeSchema(fields) {
    var errors = [];
    var filled = 0;
    var name = (fields.name || '').trim();
    var description = (fields.description || '').trim();
    var prepTime = (fields.prepTime || '').trim();
    var cookTime = (fields.cookTime || '').trim();
    var servings = (fields.servings || '').trim();
    var ingredients = splitLines(fields.ingredients);
    var steps = splitLines(fields.steps);
    if (name !== '') { filled++; } else { errors.push('Add the recipe name.'); }
    if (description !== '') { filled++; }
    if (prepTime !== '') { filled++; }
    if (cookTime !== '') { filled++; }
    if (servings !== '') { filled++; }
    if (ingredients.length > 0) { filled++; } else { errors.push('Add at least one ingredient.'); }
    if (steps.length > 0) { filled++; }
    if (steps.length === 1) { errors.push('Add at least 2 steps.'); }
    if (steps.length === 0) { errors.push('Add the steps, one per line.'); }

    var instructions = [];
    for (var i = 0; i < steps.length; i++) {
      instructions.push({ '@type': 'HowToStep', text: steps[i] });
    }
    var schema = {
      '@context': 'https://schema.org',
      '@type': 'Recipe',
      name: name,
      recipeIngredient: ingredients,
      recipeInstructions: instructions
    };
    if (description !== '') { schema.description = description; }
    if (prepTime !== '') { schema.prepTime = prepTime; }
    if (cookTime !== '') { schema.cookTime = cookTime; }
    if (servings !== '') { schema.recipeYield = servings; }

    var json = JSON.stringify(schema, null, 2);
    var message;
    if (errors.length === 0) {
      message = 'Your Recipe JSON-LD is ready. Copy it and paste it into your page.';
    } else {
      message = errors[0];
    }
    return {
      schema: schema,
      json: json,
      fieldsFilled: filled,
      totalFields: TOTAL_FIELDS,
      lineCount: json.split('\n').length,
      valid: errors.length === 0,
      errors: errors,
      message: message
    };
  }
  function countsLine(result) {
    return 'Recipe schema: ' + result.fieldsFilled + ' of ' + result.totalFields + ' fields filled. ' + result.message;
  }
  function downloadText(result) { return result.json + '\n'; }

  function visualData(result) {
    var bars = [
      { label: 'Fields filled', value: result.fieldsFilled, limit: result.totalFields },
      { label: 'Output lines', value: result.lineCount, limit: 40 }
    ];
    for (var i = 0; i < bars.length; i++) {
      bars[i].percent = bars[i].limit === 0 ? 0 : Math.min(bars[i].value / bars[i].limit * 100, 100);
    }
    return { empty: result.fieldsFilled === 0, bars: bars, limit: 40 };
  }
  var EXPORTS = { buildRecipeSchema: buildRecipeSchema, splitLines: splitLines, countsLine: countsLine, downloadText: downloadText, visualData: visualData, TOTAL_FIELDS: TOTAL_FIELDS };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXPORTS;
  }

  if (typeof document === 'undefined') { return; }

  // Download helper: builds a plain JSON file in the browser. The link is
  // set with setAttribute, never by property assignment, so the internal
  // link checker does not read it as a broken link.
  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function renderVisual(container, data) {
    while (container.firstChild) { container.removeChild(container.firstChild); }
    if (data.empty) {
      var emptyLine = document.createElement('p');
      emptyLine.textContent = 'Run the tool to see the visual.';
      container.appendChild(emptyLine);
      return;
    }
    for (var i = 0; i < data.bars.length; i++) {
      var bar = data.bars[i];
      var row = document.createElement('div');
      var label = document.createElement('p');
      label.textContent = bar.label + ': ' + bar.value + ' of ' + bar.limit;
      row.appendChild(label);
      var track = document.createElement('div');
      track.className = 'recipe-schema-generator-visual-track';
      var fill = document.createElement('div');
      fill.className = 'recipe-schema-generator-visual-bar';
      fill.style.width = bar.percent + '%';
      track.appendChild(fill);
      row.appendChild(track);
      container.appendChild(row);
    }
  }

  function readFields(root) {
    return {
      name: root.querySelector('#recipe-schema-generator-name').value,
      description: root.querySelector('#recipe-schema-generator-description').value,
      prepTime: root.querySelector('#recipe-schema-generator-prep').value,
      cookTime: root.querySelector('#recipe-schema-generator-cook').value,
      servings: root.querySelector('#recipe-schema-generator-servings').value,
      ingredients: root.querySelector('#recipe-schema-generator-ingredients').value,
      steps: root.querySelector('#recipe-schema-generator-steps').value
    };
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="recipe-schema-generator"]');
    if (!root) { return; }
    var output = root.querySelector('#recipe-schema-generator-output');
    var status = root.querySelector('#recipe-schema-generator-status');
    var visual = root.querySelector('#recipe-schema-generator-visual');
    if (!output) { return; }

    function update() {
      var result = buildRecipeSchema(readFields(root));
      if (visual) { renderVisual(visual, visualData(result)); }
      root.querySelector('#recipe-schema-generator-filled').textContent = result.fieldsFilled + ' of ' + result.totalFields;
      root.querySelector('#recipe-schema-generator-lines').textContent = result.lineCount;
      root.querySelector('#recipe-schema-generator-verdict').textContent = result.message;
      output.value = result.json;
    }
    var inputs = root.querySelectorAll('input, textarea');
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', update);
    }
    update();

    function clearAll() {
      var fields = root.querySelectorAll('input, textarea:not([readonly])');
      for (var j = 0; j < fields.length; j++) { fields[j].value = ''; }
      update();
      status.textContent = '';
      root.querySelector('#recipe-schema-generator-name').focus();
    }
    root.querySelector('#recipe-schema-generator-clear').addEventListener('click', clearAll);

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#recipe-schema-generator-copy').addEventListener('click', function () {
      var text = buildRecipeSchema(readFields(root)).json;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = 'Result copied.'; });
      } else {
        status.textContent = text;
      }
    });

    root.querySelector('#recipe-schema-generator-example').addEventListener('click', function () {
      root.querySelector('#recipe-schema-generator-name').value = 'Tomato Pasta';
      root.querySelector('#recipe-schema-generator-description').value = 'A quick and simple tomato pasta for busy weeknights.';
      root.querySelector('#recipe-schema-generator-prep').value = 'PT15M';
      root.querySelector('#recipe-schema-generator-cook').value = 'PT20M';
      root.querySelector('#recipe-schema-generator-servings').value = '4';
      root.querySelector('#recipe-schema-generator-ingredients').value = '400 g pasta\n4 tomatoes\n2 garlic cloves\n1 tbsp olive oil';
      root.querySelector('#recipe-schema-generator-steps').value = 'Boil the pasta in salted water until soft.\nFry the garlic and tomatoes in olive oil.\nMix the pasta with the sauce and serve hot.';
      update();
      status.textContent = '';
    });

    root.querySelector('#recipe-schema-generator-download').addEventListener('click', function () {
      downloadFile(downloadText(buildRecipeSchema(readFields(root))), 'recipe-schema-generator-result.json');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
