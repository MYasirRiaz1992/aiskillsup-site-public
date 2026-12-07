(function () {
  'use strict';

  var RING_CIRCUMFERENCE = 339.292;

  function formatTime(totalSeconds) {
    if (typeof totalSeconds !== 'number' || isNaN(totalSeconds) || totalSeconds < 0) {
      totalSeconds = 0;
    }
    var seconds = Math.floor(totalSeconds);
    var minutes = Math.floor(seconds / 60);
    var rest = seconds % 60;
    var minuteText = minutes < 10 ? '0' + minutes : String(minutes);
    var secondText = rest < 10 ? '0' + rest : String(rest);
    return minuteText + ':' + secondText;
  }

  function ringFraction(remaining, total) {
    if (typeof remaining !== 'number' || isNaN(remaining)) { return 0; }
    if (typeof total !== 'number' || isNaN(total) || total <= 0) { return 0; }
    var fraction = remaining / total;
    if (fraction < 0) { fraction = 0; }
    if (fraction > 1) { fraction = 1; }
    return fraction;
  }

  function pomodoroText(focusMinutes, breakMinutes, sessions) {
    return 'Focus ' + focusMinutes + ' minutes, break ' + breakMinutes + ' minutes, ' + sessions + ' sessions done';
  }

  function createPomodoroState(focusMinutes, breakMinutes) {
    if (typeof focusMinutes !== 'number' || isNaN(focusMinutes) || Math.floor(focusMinutes) !== focusMinutes || focusMinutes < 1 || focusMinutes > 180) {
      throw new Error('Focus minutes must be a whole number from 1 to 180.');
    }
    if (typeof breakMinutes !== 'number' || isNaN(breakMinutes) || Math.floor(breakMinutes) !== breakMinutes || breakMinutes < 1 || breakMinutes > 60) {
      throw new Error('Break minutes must be a whole number from 1 to 60.');
    }
    return {
      mode: 'focus',
      remaining: focusMinutes * 60,
      focusSeconds: focusMinutes * 60,
      breakSeconds: breakMinutes * 60,
      focusMinutes: focusMinutes,
      breakMinutes: breakMinutes,
      sessions: 0
    };
  }

  function tickPomodoro(state) {
    if (!state) { return null; }
    var next = {
      mode: state.mode,
      remaining: state.remaining,
      focusSeconds: state.focusSeconds,
      breakSeconds: state.breakSeconds,
      focusMinutes: state.focusMinutes,
      breakMinutes: state.breakMinutes,
      sessions: state.sessions
    };
    if (next.remaining > 1) {
      next.remaining = next.remaining - 1;
      return next;
    }
    if (next.mode === 'focus') {
      next.sessions = next.sessions + 1;
      next.mode = 'break';
      next.remaining = next.breakSeconds;
    } else {
      next.mode = 'focus';
      next.remaining = next.focusSeconds;
    }
    return next;
  }

  function pomodoroVisual(state) {
    if (!state) { return null; }
    var total = state.mode === 'focus' ? state.focusSeconds : state.breakSeconds;
    var fraction = ringFraction(state.remaining, total);
    return {
      fraction: fraction,
      text: pomodoroText(state.focusMinutes, state.breakMinutes, state.sessions),
      time: formatTime(state.remaining),
      mode: state.mode
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatTime: formatTime, ringFraction: ringFraction, pomodoroText: pomodoroText, createPomodoroState: createPomodoroState, tickPomodoro: tickPomodoro, pomodoroVisual: pomodoroVisual, RING_CIRCUMFERENCE: RING_CIRCUMFERENCE };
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
    var root = document.querySelector('[data-tool-shell="pomodoro-study-timer"]');
    if (!root) { return; }
    var focusInput = root.querySelector('#pom-focus');
    var breakInput = root.querySelector('#pom-break');
    var result = root.querySelector('#pom-result');
    var modeEl = root.querySelector('#pom-mode');
    var timeEl = root.querySelector('#pom-time');
    var error = root.querySelector('#pom-error');
    var status = root.querySelector('#pom-status');
    var visualEmpty = root.querySelector('#pom-visual-empty');
    var visualContent = root.querySelector('#pom-visual-content');
    var visualText = root.querySelector('#pom-visual-text');
    var ringFill = root.querySelector('#pom-ring-fill');
    if (!focusInput || !breakInput || !result || !modeEl || !timeEl || !error || !status || !visualEmpty || !visualContent || !visualText || !ringFill) { return; }

    var state = null;
    var timerId = null;

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      modeEl.textContent = data.mode === 'focus' ? 'Focus time' : 'Break time';
      timeEl.textContent = data.time;
      result.textContent = data.text;
      ringFill.setAttribute('stroke-dasharray', String(RING_CIRCUMFERENCE));
      ringFill.setAttribute('stroke-dashoffset', String(RING_CIRCUMFERENCE * (1 - data.fraction)));
    }

    function stopTimer() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function readState() {
      if (focusInput.value.trim() === '' || breakInput.value.trim() === '') {
        error.textContent = 'Enter focus minutes and break minutes.';
        return null;
      }
      var next;
      try {
        next = createPomodoroState(Number(focusInput.value), Number(breakInput.value));
      } catch (e) {
        error.textContent = e.message;
        return null;
      }
      error.textContent = '';
      return next;
    }

    function start() {
      error.textContent = '';
      status.textContent = '';
      if (timerId !== null) { return; }
      if (!state) {
        state = readState();
        if (!state) { renderVisual(null); return; }
      }
      renderVisual(pomodoroVisual(state));
      status.textContent = state.mode === 'focus' ? 'Focus timer running.' : 'Break timer running.';
      timerId = setInterval(function () {
        state = tickPomodoro(state);
        renderVisual(pomodoroVisual(state));
        if (state.mode === 'break' && state.remaining === state.breakSeconds) {
          status.textContent = 'Focus session done. Break time now.';
        }
        if (state.mode === 'focus' && state.remaining === state.focusSeconds && state.sessions > 0) {
          status.textContent = 'Break done. Focus time now.';
        }
      }, 1000);
    }

    function pause() {
      stopTimer();
      if (state) {
        status.textContent = 'Timer paused at ' + formatTime(state.remaining) + '.';
      } else {
        status.textContent = 'Nothing to pause yet.';
      }
    }

    function reset() {
      stopTimer();
      if (focusInput.value.trim() === '' || breakInput.value.trim() === '') {
        state = null;
        result.textContent = '';
        modeEl.textContent = '';
        timeEl.textContent = '';
        status.textContent = '';
        renderVisual(null);
        return;
      }
      var next = readState();
      if (!next) {
        state = null;
        result.textContent = '';
        modeEl.textContent = '';
        timeEl.textContent = '';
        renderVisual(null);
        return;
      }
      state = next;
      status.textContent = 'Timer reset.';
      renderVisual(pomodoroVisual(state));
    }

    root.querySelector('#pom-start').addEventListener('click', start);
    root.querySelector('#pom-pause').addEventListener('click', pause);
    root.querySelector('#pom-reset').addEventListener('click', reset);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); start(); }
      if (event.key === 'Escape') { reset(); }
    }
    focusInput.addEventListener('keydown', onKey);
    breakInput.addEventListener('keydown', onKey);

    root.querySelector('#pom-example').addEventListener('click', function () {
      stopTimer();
      focusInput.value = '25';
      breakInput.value = '5';
      state = createPomodoroState(25, 5);
      error.textContent = '';
      status.textContent = 'Example ready. Press Start when you are ready.';
      renderVisual(pomodoroVisual(state));
    });
    root.querySelector('#pom-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#pom-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'pomodoro-study-timer-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
