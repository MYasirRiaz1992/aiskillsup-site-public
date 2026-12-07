(function () {
  'use strict';

  function parseRoles(text) {
    var roles = [];
    var lines = String(text || '').split('\n');
    var i;
    var line;
    var pos;
    var roleName;
    var managerName;
    for (i = 0; i < lines.length; i++) {
      line = lines[i].trim();
      if (line === '') { continue; }
      pos = line.indexOf('=');
      if (pos <= 0) {
        throw new Error('Each role line needs the form role=manager, for example Designer=CTO.');
      }
      roleName = line.slice(0, pos).trim();
      managerName = line.slice(pos + 1).trim();
      if (roleName === '') {
        throw new Error('Each role line needs a role name before the equals sign.');
      }
      roles.push({ name: roleName, manager: managerName });
    }
    return roles;
  }

  function buildOrgChart(rolesText) {
    var roles = parseRoles(rolesText);
    if (roles.length === 0) {
      throw new Error('Type at least one role, for example CEO=.');
    }
    var byName = {};
    var i;
    var role;
    var node;
    for (i = 0; i < roles.length; i++) {
      role = roles[i];
      if (byName[role.name]) {
        throw new Error('The role ' + role.name + ' appears more than once. Use each role name once.');
      }
      byName[role.name] = { name: role.name, manager: role.manager, children: [] };
    }
    var roots = [];
    for (i = 0; i < roles.length; i++) {
      node = byName[roles[i].name];
      if (node.manager === '' || !byName[node.manager]) {
        roots.push(node);
      } else {
        byName[node.manager].children.push(node);
      }
    }
    if (roots.length === 0) {
      throw new Error('No top role found. Give the top role an empty manager, for example CEO=.');
    }
    var levelCounts = [];
    var treeLines = [];
    function walk(nodes, level) {
      var j;
      var item;
      var indent = '';
      var k;
      for (k = 0; k < level; k++) { indent += '  '; }
      if (levelCounts[level] === undefined) { levelCounts[level] = 0; }
      for (j = 0; j < nodes.length; j++) {
        item = nodes[j];
        levelCounts[level] += 1;
        treeLines.push(indent + item.name);
        if (item.children.length > 0) { walk(item.children, level + 1); }
      }
    }
    walk(roots, 0);
    return { roles: roles, roots: roots, treeLines: treeLines, levelCounts: levelCounts, total: roles.length };
  }

  function orgChartText(outcome) {
    var lines = [];
    var i;
    lines.push('Organisation Chart');
    for (i = 0; i < outcome.treeLines.length; i++) {
      lines.push(outcome.treeLines[i]);
    }
    lines.push('Total roles: ' + outcome.total);
    for (i = 0; i < outcome.levelCounts.length; i++) {
      lines.push('Level ' + (i + 1) + ': ' + outcome.levelCounts[i] + ' role' + (outcome.levelCounts[i] === 1 ? '' : 's'));
    }
    return lines.join('\n');
  }

  function chartRows(outcome) {
    var rows = [];
    var i;
    for (i = 0; i < outcome.levelCounts.length; i++) {
      rows.push({ label: 'Level ' + (i + 1), num: outcome.levelCounts[i] });
    }
    return rows;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildOrgChart: buildOrgChart, orgChartText: orgChartText, chartRows: chartRows, parseRoles: parseRoles };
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
      row.setAttribute('class', 'oc-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label + ': ' + rows[i].num;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'oc-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'oc-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="org-chart-maker"]');
    if (!root) { return; }
    var roles = root.querySelector('#oc-roles');
    var result = root.querySelector('#oc-result');
    var error = root.querySelector('#oc-error');
    var status = root.querySelector('#oc-status');
    var chart = root.querySelector('#oc-chart');
    if (!result || !error || !status || !chart) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var outcome;
      try {
        outcome = buildOrgChart(roles.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      result.textContent = orgChartText(outcome);
      renderChart(chart, outcome);
      status.textContent = 'Organisation chart built.';
    }

    function clearAll() {
      roles.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      roles.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#oc-calc').addEventListener('click', calcNow);
    root.querySelector('#oc-clear').addEventListener('click', clearAll);
    root.querySelector('#oc-example').addEventListener('click', function () {
      roles.value = 'CEO=\nCTO=CEO\nDesigner=CTO\nDeveloper=CTO\nMarketing Manager=CEO';
      calcNow();
    });
    root.querySelector('#oc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#oc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'org-chart-maker-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
