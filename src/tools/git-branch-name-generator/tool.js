(function () {
  'use strict';

  function slugifyTitle(title) {
    if (typeof title !== 'string') { return ''; }
    var text = title.toLowerCase().trim();
    text = text.replace(/[^a-z0-9]+/g, '-');
    text = text.replace(/^-+/, '').replace(/-+$/, '');
    text = text.replace(/-{2,}/g, '-');
    return text;
  }

  function buildBranchName(type, title, issueText) {
    var cleanType = (typeof type === 'string' ? type.trim().toLowerCase() : '');
    if (cleanType === '') { cleanType = 'feature'; }
    var slug = slugifyTitle(title);
    if (slug === '') { throw new Error('Type a branch title first.'); }
    var name = cleanType + '/' + slug;
    var digits = '';
    if (typeof issueText === 'string') {
      digits = issueText.replace(/[^0-9]/g, '');
    }
    if (digits !== '') { name = cleanType + '/' + digits + '-' + slug; }
    return name;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { slugifyTitle: slugifyTitle, buildBranchName: buildBranchName };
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
    var root = document.querySelector('[data-tool-shell="git-branch-name-generator"]');
    if (!root) { return; }
    var typeInput = root.querySelector('#gb-type');
    var titleInput = root.querySelector('#gb-title');
    var issueInput = root.querySelector('#gb-issue');
    var result = root.querySelector('#gb-result');
    var error = root.querySelector('#gb-error');
    var status = root.querySelector('#gb-status');
    if (!typeInput || !titleInput || !issueInput || !result || !error || !status) { return; }

    function generateNow() {
      error.textContent = '';
      status.textContent = '';
      try {
        result.textContent = buildBranchName(typeInput.value, titleInput.value, issueInput.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
      }
    }

    function clearAll() {
      typeInput.value = 'feature';
      titleInput.value = '';
      issueInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      titleInput.focus();
    }

    [typeInput, titleInput, issueInput].forEach(function (input) {
      input.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { clearAll(); }
      });
    });

    root.querySelector('#gb-generate').addEventListener('click', generateNow);
    root.querySelector('#gb-clear').addEventListener('click', clearAll);
    root.querySelector('#gb-example').addEventListener('click', function () {
      typeInput.value = 'feature';
      titleInput.value = 'Add login page';
      issueInput.value = '';
      generateNow();
    });
    root.querySelector('#gb-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#gb-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'git-branch-name-generator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
