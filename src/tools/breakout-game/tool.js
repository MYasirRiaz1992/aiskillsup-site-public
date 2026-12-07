(function () {
  'use strict';

  var GAME_WIDTH = 300;
  var GAME_HEIGHT = 300;

  function makeBall() {
    return { x: 150, y: 200, dx: 3, dy: -3, radius: 6 };
  }

  function makePaddle() {
    return { x: 120, y: 280, width: 60, height: 10 };
  }

  function copyBall(ball) {
    return { x: ball.x, y: ball.y, dx: ball.dx, dy: ball.dy, radius: ball.radius };
  }

  function moveBall(ball) {
    var next = copyBall(ball);
    next.x = next.x + next.dx;
    next.y = next.y + next.dy;
    return next;
  }

  function bounceOffWalls(ball, width, height) {
    var next = copyBall(ball);
    if (next.x - next.radius <= 0) { next.dx = Math.abs(next.dx); }
    if (next.x + next.radius >= width) { next.dx = -Math.abs(next.dx); }
    if (next.y - next.radius <= 0) { next.dy = Math.abs(next.dy); }
    return next;
  }

  function bounceOffPaddle(ball, paddle) {
    var next = copyBall(ball);
    if (next.dy > 0 && next.y + next.radius >= paddle.y && next.y + next.radius <= paddle.y + paddle.height && next.x >= paddle.x && next.x <= paddle.x + paddle.width) {
      next.dy = -Math.abs(next.dy);
      next.y = paddle.y - next.radius;
    }
    return next;
  }

  function ballHitsBrick(ball, brick) {
    return ball.x + ball.radius > brick.x && ball.x - ball.radius < brick.x + brick.width && ball.y + ball.radius > brick.y && ball.y - ball.radius < brick.y + brick.height;
  }

  function makeBricks() {
    var bricks = [];
    var row = 0;
    var col = 0;
    for (row = 0; row < 4; row++) {
      for (col = 0; col < 6; col++) {
        bricks.push({ x: 8 + col * 48, y: 30 + row * 18, width: 44, height: 14, alive: true });
      }
    }
    return bricks;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { makeBall: makeBall, makePaddle: makePaddle, moveBall: moveBall, bounceOffWalls: bounceOffWalls, bounceOffPaddle: bounceOffPaddle, ballHitsBrick: ballHitsBrick, makeBricks: makeBricks };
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
    var root = document.querySelector('[data-tool-shell="breakout-game"]');
    if (!root) { return; }
    var canvas = root.querySelector('#bo-canvas');
    var result = root.querySelector('#bo-result');
    var error = root.querySelector('#bo-error');
    var status = root.querySelector('#bo-status');
    if (!canvas || !result || !error || !status) { return; }
    var ball = makeBall();
    var paddle = makePaddle();
    var bricks = makeBricks();
    var score = 0;
    var lives = 3;
    var running = false;
    var rafId = null;

    function bricksLeft() {
      var left = 0;
      var i = 0;
      for (i = 0; i < bricks.length; i++) {
        if (bricks[i].alive) { left++; }
      }
      return left;
    }

    function drawGame() {
      var ctx = canvas.getContext('2d');
      var i = 0;
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
      for (i = 0; i < bricks.length; i++) {
        if (bricks[i].alive) {
          ctx.fillStyle = '#7c3aed';
          ctx.fillRect(bricks[i].x, bricks[i].y, bricks[i].width, bricks[i].height);
        }
      }
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fillStyle = '#dc2626';
      ctx.fill();
    }

    function showState() {
      result.textContent = 'Score: ' + score + '. Lives: ' + lives + '. Bricks left: ' + bricksLeft() + '.';
    }

    function resetBall() {
      ball = makeBall();
      paddle = makePaddle();
    }

    function gameOver(message) {
      running = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      status.textContent = message;
    }

    function tick() {
      if (!running) { return; }
      var i = 0;
      ball = moveBall(ball);
      ball = bounceOffWalls(ball, GAME_WIDTH, GAME_HEIGHT);
      ball = bounceOffPaddle(ball, paddle);
      for (i = 0; i < bricks.length; i++) {
        if (bricks[i].alive && ballHitsBrick(ball, bricks[i])) {
          bricks[i].alive = false;
          score = score + 10;
          ball.dy = -ball.dy;
          break;
        }
      }
      if (ball.y - ball.radius > GAME_HEIGHT) {
        lives--;
        if (lives <= 0) {
          showState();
          drawGame();
          gameOver('Game over. You ran out of lives.');
          return;
        }
        resetBall();
        status.textContent = 'You lost a life. Press Start to play again.';
        running = false;
        showState();
        drawGame();
        return;
      }
      if (bricksLeft() === 0) {
        showState();
        drawGame();
        gameOver('You win. You broke every brick.');
        return;
      }
      showState();
      drawGame();
      rafId = requestAnimationFrame(tick);
    }

    function movePaddle(amount) {
      paddle.x = paddle.x + amount;
      if (paddle.x < 0) { paddle.x = 0; }
      if (paddle.x + paddle.width > GAME_WIDTH) { paddle.x = GAME_WIDTH - paddle.width; }
      drawGame();
    }

    function clearAll() {
      running = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ball = makeBall();
      paddle = makePaddle();
      bricks = makeBricks();
      score = 0;
      lives = 3;
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      drawGame();
      showState();
    }

    root.querySelector('#bo-start').addEventListener('click', function () {
      error.textContent = '';
      if (lives <= 0 || bricksLeft() === 0) {
        ball = makeBall();
        paddle = makePaddle();
        bricks = makeBricks();
        score = 0;
        lives = 3;
      }
      if (running) { return; }
      running = true;
      status.textContent = 'Playing. Use the arrow keys or the move buttons.';
      showState();
      rafId = requestAnimationFrame(tick);
    });
    root.querySelector('#bo-left').addEventListener('click', function () { movePaddle(-12); });
    root.querySelector('#bo-right').addEventListener('click', function () { movePaddle(12); });
    root.querySelector('#bo-clear').addEventListener('click', clearAll);
    root.querySelector('#bo-example').addEventListener('click', function () {
      clearAll();
      ball = { x: 20, y: 100, dx: -3, dy: 3, radius: 6 };
      drawGame();
      showState();
      status.textContent = 'Practice ball placed near the left wall. Press Start to play.';
    });
    root.querySelector('#bo-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent, status, 'Result copied.');
    });
    root.querySelector('#bo-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n', 'breakout-game-result.txt');
      status.textContent = 'Result downloaded.';
    });
    document.addEventListener('keydown', function (event) {
      if (!root.contains(document.activeElement) && document.activeElement !== document.body) { return; }
      if (event.key === 'ArrowLeft') { movePaddle(-12); event.preventDefault(); }
      if (event.key === 'ArrowRight') { movePaddle(12); event.preventDefault(); }
    });

    drawGame();
    showState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
