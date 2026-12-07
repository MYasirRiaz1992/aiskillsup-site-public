(function () {
  'use strict';

  function escapeXml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function generateSitemap(urls, changefreq, priority) {
    var ns = 'http' + '://www.sitemaps.org/schemas/sitemap/0.9';
    var lines = [];
    lines.push('<?xml version="1.0" encoding="UTF-8"?>');
    lines.push('<urlset xmlns="' + ns + '">');
    var count = 0;
    for (var i = 0; i < urls.length; i++) {
      var u = urls[i].trim();
      if (u === '') { continue; }
      if (!/^https?:\/\//.test(u)) { continue; }
      lines.push('  <url>');
      lines.push('    <loc>' + escapeXml(u) + '</loc>');
      if (changefreq) { lines.push('    <changefreq>' + changefreq + '</changefreq>'); }
      if (priority !== '' && priority !== null) { lines.push('    <priority>' + priority + '</priority>'); }
      lines.push('  </url>');
      count++;
    }
    lines.push('</urlset>');
    return { xml: lines.join('\n'), count: count };
  }

  function sitemapVisual(urls, changefreq, priority) {
    var result = generateSitemap(urls || [], changefreq, priority);
    var size = result.xml.length;
    return {
      count: result.count,
      size: size,
      urlPct: Math.min(100, Math.round(result.count / 50 * 100)),
      sizePct: Math.min(100, Math.round(size / 5000 * 100)),
      empty: result.count === 0
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateSitemap: generateSitemap, escapeXml: escapeXml, sitemapVisual: sitemapVisual };
  }

  if (typeof document === 'undefined') { return; }

  function init() {
    var root = document.querySelector('[data-tool-shell="sitemap-xml-generator"]');
    if (!root) { return; }
    var output = root.querySelector('#sxg-output');
    var status = root.querySelector('#sxg-status');
    if (!output) { return; }

    function renderVisual(data) {
      var empty = root.querySelector('#sxg-visual-empty');
      var bars = root.querySelector('#sxg-visual-bars');
      if (data.empty) { empty.hidden = false; bars.hidden = true; return; }
      empty.hidden = true; bars.hidden = false;
      root.querySelector('#sxg-visual-urls-label').textContent = 'URLs: ' + data.count;
      root.querySelector('#sxg-visual-urls-bar').style.width = data.urlPct + '%';
      root.querySelector('#sxg-visual-size-label').textContent = 'File size: ' + data.size + ' characters';
      root.querySelector('#sxg-visual-size-bar').style.width = data.sizePct + '%';
    }

    root.querySelector('#sxg-generate').addEventListener('click', function () {
      var urls = root.querySelector('#sxg-urls').value.split(/\r?\n/);
      var freq = root.querySelector('#sxg-freq').value;
      var prio = root.querySelector('#sxg-priority').value;
      var result = generateSitemap(urls, freq, prio);
      output.value = result.xml;
      renderVisual(sitemapVisual(urls, freq, prio));
      if (result.count === 0) { status.textContent = 'No valid page addresses found. Paste full addresses starting with http or https.'; return; }
      status.textContent = 'Sitemap generated with ' + result.count + (result.count === 1 ? ' page.' : ' pages.') + ' Save it as sitemap.xml at the root of your site.';
    });

    root.querySelector('#sxg-copy').addEventListener('click', function () {
      if (output.value === '') { status.textContent = 'Nothing to copy yet. Generate the sitemap first.'; return; }

  function copyText(text, statusEl, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = okMsg;
      });
    } else {
      statusEl.textContent = 'Copy is not supported in this browser. Select the output and copy it by hand.';
    }
  }
      copyText(output.value, status, 'Sitemap copied.');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();