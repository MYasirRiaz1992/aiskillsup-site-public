(function () {
  'use strict';

  function round2(num) {
    return Math.round(num * 100) / 100;
  }

  // Parse an edge list. Each line looks like A-B 1, with a weight after the
  // pair of nodes. Edges are treated as undirected. At most 6 nodes are
  // allowed, and every weight must be a positive number.
  function parseEdges(text) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Enter at least one edge, one per line, for example A-B 1.');
    }
    var lines = text.split('\n');
    var edges = [];
    var nodes = {};
    var nodeCount = 0;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line === '') { continue; }
      var parts = line.split(/\s+/);
      if (parts.length !== 2) {
        throw new Error('Each line must be one edge and one weight, for example A-B 1.');
      }
      var pair = parts[0].split('-');
      if (pair.length !== 2 || pair[0] === '' || pair[1] === '') {
        throw new Error('Each edge must join two nodes with a hyphen, for example A-B.');
      }
      var from = pair[0];
      var to = pair[1];
      var weight = Number(parts[1]);
      if (isNaN(weight) || !isFinite(weight) || weight <= 0) {
        throw new Error('Each edge weight must be a positive number.');
      }
      if (!nodes[from]) { nodes[from] = true; nodeCount = nodeCount + 1; }
      if (!nodes[to]) { nodes[to] = true; nodeCount = nodeCount + 1; }
      if (nodeCount > 6) {
        throw new Error('The graph can have at most 6 nodes.');
      }
      edges.push({ from: from, to: to, weight: weight });
    }
    if (edges.length === 0) {
      throw new Error('Enter at least one edge, one per line, for example A-B 1.');
    }
    return edges;
  }

  function neighboursOf(edges, node) {
    var out = [];
    for (var i = 0; i < edges.length; i++) {
      if (edges[i].from === node) { out.push({ node: edges[i].to, weight: edges[i].weight }); }
      if (edges[i].to === node) { out.push({ node: edges[i].from, weight: edges[i].weight }); }
    }
    return out;
  }

  // Dijkstra's method. Returns the shortest path, its length, and the
  // order in which nodes were visited, or null when no path exists.
  function dijkstra(edges, start, end) {
    if (!start || !end) {
      throw new Error('Enter a start node and an end node.');
    }
    var dist = {};
    var prev = {};
    var visited = {};
    var visitedOrder = [];
    var allNodes = {};
    for (var i = 0; i < edges.length; i++) {
      allNodes[edges[i].from] = true;
      allNodes[edges[i].to] = true;
    }
    if (!allNodes[start]) {
      throw new Error('The start node does not appear in the edge list.');
    }
    if (!allNodes[end]) {
      throw new Error('The end node does not appear in the edge list.');
    }
    for (var name in allNodes) { dist[name] = Infinity; }
    dist[start] = 0;
    while (true) {
      var current = null;
      var best = Infinity;
      for (var candidate in allNodes) {
        if (!visited[candidate] && dist[candidate] < best) {
          best = dist[candidate];
          current = candidate;
        }
      }
      if (current === null) { break; }
      visited[current] = true;
      visitedOrder.push(current);
      if (current === end) { break; }
      var neighbours = neighboursOf(edges, current);
      for (var j = 0; j < neighbours.length; j++) {
        var next = neighbours[j].node;
        var newDist = dist[current] + neighbours[j].weight;
        if (newDist < dist[next]) {
          dist[next] = newDist;
          prev[next] = current;
        }
      }
    }
    if (dist[end] === Infinity) { return null; }
    var path = [end];
    var step = end;
    while (step !== start) {
      step = prev[step];
      path.unshift(step);
    }
    return { path: path, length: dist[end], visitedOrder: visitedOrder };
  }

  function resultText(edges, start, end) {
    var out = dijkstra(edges, start, end);
    if (out === null) {
      return 'There is no path from ' + start + ' to ' + end + ' in this graph.';
    }
    return 'Shortest path from ' + start + ' to ' + end + ': ' + out.path.join(' - ') + '. Length ' + round2(out.length) + '. Visited order: ' + out.visitedOrder.join(', ') + '.';
  }

  function graphVisual(edges, start, end) {
    var out;
    try { out = dijkstra(edges, start, end); } catch (e) { return null; }
    if (out === null) {
      return { bars: [], text: 'There is no path from ' + start + ' to ' + end + ' in this graph.' };
    }
    var bars = [];
    var maxLen = out.length === 0 ? 1 : out.length;
    for (var i = 0; i < out.path.length; i++) {
      bars.push({
        label: 'Step ' + (i + 1) + ': node ' + out.path[i],
        value: i + 1,
        width: (i + 1) / out.path.length * 100
      });
    }
    var text = 'Shortest path ' + out.path.join(' - ') + ' with length ' + round2(out.length) + '. Visited order: ' + out.visitedOrder.join(', ') + '.';
    return { bars: bars, text: text };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseEdges: parseEdges, neighboursOf: neighboursOf, dijkstra: dijkstra, resultText: resultText, graphVisual: graphVisual };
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
    var root = document.querySelector('[data-tool-shell="graph-theory-path-finder"]');
    if (!root) { return; }
    var edgesInput = root.querySelector('#gt-edges');
    var startInput = root.querySelector('#gt-start');
    var endInput = root.querySelector('#gt-end');
    var result = root.querySelector('#gt-result');
    var error = root.querySelector('#gt-error');
    var status = root.querySelector('#gt-status');
    var visualEmpty = root.querySelector('#gt-visual-empty');
    var visualContent = root.querySelector('#gt-visual-content');
    var visualText = root.querySelector('#gt-visual-text');
    var visualBars = root.querySelector('#gt-visual-bars');
    if (!edgesInput || !startInput || !endInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !visualBars) { return; }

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
        track.setAttribute('class', 'gt-visual-track');
        var fill = document.createElement('div');
        fill.setAttribute('class', 'gt-visual-fill');
        fill.style.width = bar.width + '%';
        track.appendChild(fill);
        row.appendChild(track);
        visualBars.appendChild(row);
      });
    }

    function calculateNow() {
      error.textContent = '';
      status.textContent = '';
      if (edgesInput.value.trim() === '' || startInput.value.trim() === '' || endInput.value.trim() === '') {
        error.textContent = 'Enter the edge list, the start node and the end node first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var edges;
      try { edges = parseEdges(edgesInput.value); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var start = startInput.value.trim();
      var end = endInput.value.trim();
      var text;
      try { text = resultText(edges, start, end); } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = text;
      renderVisual(graphVisual(edges, start, end));
    }

    function clearAll() {
      edgesInput.value = '';
      startInput.value = '';
      endInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      edgesInput.focus();
    }

    function bindKeys(el) {
      el.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') { event.preventDefault(); calculateNow(); }
        if (event.key === 'Escape') { clearAll(); }
      });
    }
    bindKeys(startInput);
    bindKeys(endInput);

    root.querySelector('#gt-calculate').addEventListener('click', calculateNow);
    root.querySelector('#gt-clear').addEventListener('click', clearAll);
    root.querySelector('#gt-example').addEventListener('click', function () {
      edgesInput.value = 'A-B 1\nB-C 2\nA-C 5';
      startInput.value = 'A';
      endInput.value = 'C';
      calculateNow();
    });
    root.querySelector('#gt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'graph-theory-path-finder-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
