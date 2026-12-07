(function () {
  'use strict';

  function textbookTotal(books, pricePerBook, delivery) {
    var b = Number(books);
    var p = Number(pricePerBook);
    var d = delivery === '' || delivery === null || delivery === undefined ? 0 : Number(delivery);
    if (!isFinite(b) || !isFinite(p) || !isFinite(d)) { throw new Error('Enter numbers only.'); }
    if (b < 0 || p < 0 || d < 0) { throw new Error('Enter zero or a positive number. Costs cannot be negative.'); }
    if (Math.floor(b) !== b) { throw new Error('Enter a whole number of books.'); }
    return b * p + d;
  }

  function formatTotal(total) {
    var t = Number(total);
    return t.toFixed(2);
  }

  function totalText(books, pricePerBook, delivery) {
    var total = textbookTotal(books, pricePerBook, delivery);
    var d = delivery === '' || delivery === null || delivery === undefined ? 0 : Number(delivery);
    return books + ' books at ' + pricePerBook + ' each cost ' + (Number(books) * Number(pricePerBook)).toFixed(2) + '. Delivery is ' + d.toFixed(2) + '. Total cost is ' + formatTotal(total) + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { textbookTotal: textbookTotal, formatTotal: formatTotal, totalText: totalText };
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
    var root = document.querySelector('[data-tool-shell="student-textbook-cost-calculator"]');
    if (!root) { return; }
    var books = root.querySelector('#stc-books');
    var price = root.querySelector('#stc-price');
    var delivery = root.querySelector('#stc-delivery');
    var result = root.querySelector('#stc-result');
    var error = root.querySelector('#stc-error');
    var status = root.querySelector('#stc-status');
    if (!books || !price || !delivery || !result || !error || !status) { return; }

    function calcNow() {
      error.textContent = '';
      status.textContent = '';
      var text;
      try {
        if (books.value.trim() === '' || price.value.trim() === '') {
          throw new Error('Enter the number of books and the price of each book first.');
        }
        text = totalText(books.value, price.value, delivery.value);
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        return;
      }
      result.textContent = text;
      status.textContent = 'Total cost worked out.';
    }

    function clearAll() {
      books.value = '';
      price.value = '';
      delivery.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      books.focus();
    }

    root.querySelector('#stc-calc').addEventListener('click', calcNow);
    root.querySelector('#stc-clear').addEventListener('click', clearAll);
    root.querySelector('#stc-example').addEventListener('click', function () {
      books.value = '4';
      price.value = '80';
      delivery.value = '0';
      calcNow();
    });
    root.querySelector('#stc-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#stc-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'student-textbook-cost-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
