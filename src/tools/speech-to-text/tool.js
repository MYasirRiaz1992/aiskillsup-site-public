(function () {
  'use strict';

  function cleanTranscript(text) {
    if (typeof text !== 'string') {
      throw new Error('Recognised text must be text.');
    }
    return text.replace(/\s+/g, ' ').trim();
  }

  function formatTranscript(parts) {
    if (!parts || typeof parts.length !== 'number') {
      throw new Error('Provide a list of recognised parts.');
    }
    var finalParts = [];
    var interimParts = [];
    var i;
    var part;
    var cleanText;
    for (i = 0; i < parts.length; i++) {
      part = parts[i];
      if (!part || typeof part.text !== 'string') {
        throw new Error('Each recognised part needs text.');
      }
      cleanText = cleanTranscript(part.text);
      if (cleanText === '') { continue; }
      if (part.isFinal) { finalParts.push(cleanText); } else { interimParts.push(cleanText); }
    }
    var fullText = finalParts.concat(interimParts).join(' ');
    return { fullText: fullText, finalText: finalParts.join(' '), interimText: interimParts.join(' ') };
  }

  function countWords(text) {
    var cleanText = cleanTranscript(text);
    if (cleanText === '') { return 0; }
    return cleanText.split(' ').length;
  }

  function transcriptSummary(parts) {
    var formatted = formatTranscript(parts);
    if (formatted.fullText === '') {
      return 'No words were recognised yet.';
    }
    return 'Recognised text: ' + formatted.fullText;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { cleanTranscript: cleanTranscript, formatTranscript: formatTranscript, countWords: countWords, transcriptSummary: transcriptSummary };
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
      row.setAttribute('class', 'stt-chart-row');
      label = document.createElement('span');
      label.textContent = rows[i].label;
      barWrap = document.createElement('div');
      barWrap.setAttribute('class', 'stt-chart-track');
      bar = document.createElement('div');
      bar.setAttribute('class', 'stt-chart-bar');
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
    var root = document.querySelector('[data-tool-shell="speech-to-text"]');
    if (!root) { return; }
    var langSelect = root.querySelector('#stt-lang');
    var result = root.querySelector('#stt-result');
    var error = root.querySelector('#stt-error');
    var status = root.querySelector('#stt-status');
    var chart = root.querySelector('#stt-chart');
    var startBtn = root.querySelector('#stt-run');
    var stopBtn = root.querySelector('#stt-stop');
    var recogniser = null;
    var finalParts = [];
    var interimText = '';
    if (!langSelect || !result || !error || !status || !chart || !startBtn || !stopBtn) { return; }

    function showOutcome() {
      var formatted = formatTranscript(finalParts.concat(interimText === '' ? [] : [{ text: interimText, isFinal: false }]));
      var lines = [];
      lines.push('Recognised text: ' + (formatted.fullText === '' ? 'Nothing recognised yet.' : formatted.fullText));
      lines.push('Words: ' + countWords(formatted.fullText) + '.');
      lines.push('Characters: ' + formatted.fullText.length + '.');
      result.textContent = lines.join('\n');
      renderChart(chart, [
        { label: 'Words', num: countWords(formatted.fullText), text: String(countWords(formatted.fullText)) },
        { label: 'Characters', num: formatted.fullText.length, text: String(formatted.fullText.length) }
      ]);
    }

    function startListening() {
      error.textContent = '';
      status.textContent = '';
      var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        error.textContent = 'Your browser does not support speech recognition. This tool works best in Chrome, so try opening it there.';
        return;
      }
      if (recogniser) {
        try { recogniser.stop(); } catch (e) { /* already stopped */ }
      }
      finalParts = [];
      interimText = '';
      recogniser = new SpeechRec();
      recogniser.lang = langSelect.value;
      recogniser.interimResults = true;
      recogniser.continuous = true;
      recogniser.onresult = function (event) {
        var i;
        var j;
        var outcome;
        for (i = event.resultIndex; i < event.results.length; i++) {
          outcome = event.results[i];
          if (outcome.isFinal) {
            for (j = 0; j < outcome.length; j++) {
              finalParts.push({ text: outcome[j].transcript, isFinal: true });
            }
            interimText = '';
          } else {
            interimText = outcome[0].transcript;
          }
        }
        showOutcome();
        status.textContent = 'Listening. Speak clearly into your microphone.';
      };
      recogniser.onerror = function (event) {
        if (event.error === 'not-allowed') {
          error.textContent = 'Microphone access was not allowed. Allow microphone access in your browser and try again.';
        } else if (event.error === 'no-speech') {
          status.textContent = 'No speech was heard. Speak into your microphone and try again.';
        } else {
          error.textContent = 'Speech recognition stopped with an error. Try again, or open this tool in Chrome.';
        }
      };
      recogniser.onend = function () {
        status.textContent = 'Stopped listening.';
      };
      try {
        recogniser.start();
        status.textContent = 'Listening. Speak clearly into your microphone.';
      } catch (e) {
        error.textContent = 'Speech recognition could not start. Try again, or open this tool in Chrome.';
      }
    }

    function stopListening() {
      if (recogniser) {
        try { recogniser.stop(); } catch (e) { /* already stopped */ }
        status.textContent = 'Stopped listening.';
      } else {
        status.textContent = 'Nothing is listening right now. Press Start listening first.';
      }
    }

    function clearAll() {
      if (recogniser) {
        try { recogniser.stop(); } catch (e) { /* already stopped */ }
      }
      recogniser = null;
      finalParts = [];
      interimText = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      chart.textContent = '';
      startBtn.focus();
    }

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { clearAll(); }
    });

    startBtn.addEventListener('click', startListening);
    stopBtn.addEventListener('click', stopListening);
    root.querySelector('#stt-clear').addEventListener('click', clearAll);
    root.querySelector('#stt-example').addEventListener('click', function () {
      error.textContent = '';
      finalParts = [{ text: 'hello world', isFinal: true }];
      interimText = '';
      showOutcome();
      status.textContent = 'Example ready. The recognised text is shown in the result area as plain text. Press Start listening to speak your own words.';
    });
    root.querySelector('#stt-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#stt-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadText(result.textContent + '\n', 'speech-to-text-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
