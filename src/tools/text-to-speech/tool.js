(function () {
  'use strict';

  function clampNumber(num, low, high) {
    if (typeof num !== 'number' || isNaN(num)) {
      throw new Error('Rate and pitch must be numbers.');
    }
    if (num < low) { return low; }
    if (num > high) { return high; }
    return num;
  }

  function buildUtterance(text, rate, pitch) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Type some text to speak.');
    }
    var cleanText = text.trim();
    return { text: cleanText, rate: clampNumber(rate, 0.5, 2), pitch: clampNumber(pitch, 0, 2) };
  }

  function estimateSeconds(text, rate) {
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error('Type some text to speak.');
    }
    var words = text.trim().split(/\s+/).length;
    var safeRate = clampNumber(rate, 0.5, 2);
    var seconds = words / (150 * safeRate) * 60;
    return Math.round(seconds * 10) / 10;
  }

  function utteranceSummary(text, rate, pitch) {
    var settings = buildUtterance(text, rate, pitch);
    return 'Speaking "' + settings.text + '" at rate ' + settings.rate + ' and pitch ' + settings.pitch + '.';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { clampNumber: clampNumber, buildUtterance: buildUtterance, estimateSeconds: estimateSeconds, utteranceSummary: utteranceSummary };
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

  function downloadText(text, filename) {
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

  function renderChart(chartEl, rows) {
    var maxNum = 0;
    var i;
    var row;
    var label;
    var barWrap;
    var bar;
    var num;
    var pct;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].num > maxNum) { maxNum = rows[i].num; }
    }
    if (maxNum <= 0) { maxNum = 1; }
    chartEl.textContent = '';
    for (i = 0; i < rows.length; i++) {
      row = document.createElement('div');
      row.setAttribute('class', 'tts-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'tts-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'tts-chart-bar');
      pct = Math.round(rows[i].num / maxNum * 100);
      if (pct < 0) { pct = 0; }
      if (pct < 4 && rows[i].num > 0) { pct = 4; }
      if (pct > 100) { pct = 100; }
      bar.style.width = pct + '%';
      num = document.createElement('span');
      num.textContent = rows[i].text;
      barWrap.appendChild(bar);
      row.appendChild(label);
      row.appendChild(barWrap);
      row.appendChild(num);
      chartEl.appendChild(row);
    }
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="text-to-speech"]');
    if (!root) { return; }
    var textInput = root.querySelector('#tts-text');
    var voiceSelect = root.querySelector('#tts-voice');
    var rateInput = root.querySelector('#tts-rate');
    var pitchInput = root.querySelector('#tts-pitch');
    var result = root.querySelector('#tts-result');
    var error = root.querySelector('#tts-error');
    var status = root.querySelector('#tts-status');
    var chart = root.querySelector('#tts-chart');
    if (!textInput || !voiceSelect || !rateInput || !pitchInput || !result || !error || !status || !chart) { return; }

    function loadVoices() {
      if (!window.speechSynthesis) { return; }
      var voices = window.speechSynthesis.getVoices();
      var i;
      var option;
      voiceSelect.textContent = '';
      if (voices.length === 0) {
        option = document.createElement('option');
        option.textContent = 'Default voice';
        option.setAttribute('value', '');
        voiceSelect.appendChild(option);
        return;
      }
      for (i = 0; i < voices.length; i++) {
        option = document.createElement('option');
        option.textContent = voices[i].name + ' (' + voices[i].lang + ')';
        option.setAttribute('value', voices[i].name);
        voiceSelect.appendChild(option);
      }
    }

    function showOutcome(settings, seconds) {
      var lines = [];
      lines.push('Text: ' + settings.text);
      lines.push('Rate: ' + settings.rate + '.');
      lines.push('Pitch: ' + settings.pitch + '.');
      lines.push('Estimated speaking time: about ' + seconds + ' seconds.');
      result.textContent = lines.join('\n');
      renderChart(chart, [
        { label: 'Rate', num: settings.rate, text: String(settings.rate) },
        { label: 'Pitch', num: settings.pitch, text: String(settings.pitch) }
      ]);
    }

    function speakNow() {
      error.textContent = '';
      status.textContent = '';
      var settings;
      try {
        settings = buildUtterance(textInput.value, Number(rateInput.value), Number(pitchInput.value));
      } catch (e) {
        error.textContent = e.message;
        result.textContent = '';
        chart.textContent = '';
        return;
      }
      if (!window.speechSynthesis) {
        error.textContent = 'Your browser does not support speech synthesis, so this tool cannot run here.';
        return;
      }
      var seconds = estimateSeconds(settings.text, settings.rate);
      var utter = new SpeechSynthesisUtterance(settings.text);
      utter.rate = settings.rate;
      utter.pitch = settings.pitch;
      var voices = window.speechSynthesis.getVoices();
      var chosen = voiceSelect.value;
      var i;
      for (i = 0; i < voices.length; i++) {
        if (voices[i].name === chosen) { utter.voice = voices[i]; }
      }
      utter.onend = function () {
        status.textContent = 'Finished speaking.';
      };
      utter.onerror = function () {
        error.textContent = 'Speaking did not work in this browser. Try a different voice or a different browser.';
        status.textContent = '';
      };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
      showOutcome(settings, seconds);
      status.textContent = 'Speaking now.';
    }

    function clearAll() {
      if (window.speechSynthesis) { window.speechSynthesis.cancel(); }
      textInput.value = '';
      rateInput.value = '1';
      pitchInput.value = '1';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      textInput.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    root.querySelector('#tts-run').addEventListener('click', speakNow);
    root.querySelector('#tts-stop').addEventListener('click', function () {
      if (window.speechSynthesis) { window.speechSynthesis.cancel(); }
      status.textContent = 'Speaking stopped.';
    });
    root.querySelector('#tts-clear').addEventListener('click', clearAll);
    root.querySelector('#tts-example').addEventListener('click', function () {
      error.textContent = '';
      textInput.value = 'Hello';
      rateInput.value = '1';
      pitchInput.value = '1';
      speakNow();
    });
    root.querySelector('#tts-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#tts-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadText(result.textContent + '\n', 'text-to-speech-result.txt');
      status.textContent = 'Result downloaded.';
    });

    loadVoices();
    if (window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
