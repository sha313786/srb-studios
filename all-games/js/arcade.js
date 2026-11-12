/* ==========================================================================
   GAMEVAULT - IN-BROWSER PLAYABLE MINI-GAMES (HTML5 CANVAS)
   ========================================================================== */

// 1. CYBER HORIZON: STAR DEFENDER (Space Shooter)
class CyberShooterGame {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.animationId = null;
    this.isRunning = false;

    this.score = 0;
    this.highScore = parseInt(localStorage.getItem('gv_shooter_highscore') || '0', 10);
    this.lives = 3;
    this.wave = 1;

    this.player = {
      x: 0,
      y: 0,
      width: 32,
      height: 32,
      speed: 7,
      vx: 0,
      vy: 0
    };

    this.keys = {};
    this.lasers = [];
    this.enemies = [];
    this.particles = [];
    this.lastShotTime = 0;
    this.shootInterval = 180; // ms

    this.initCanvasSize();
    this.bindEvents();
  }

  initCanvasSize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = Math.min(rect.width, 700);
    this.canvas.height = 420;
    this.player.x = this.canvas.width / 2 - 16;
    this.player.y = this.canvas.height - 60;
  }

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        if (this.isRunning) e.preventDefault();
      }
      this.keys[e.code] = true;
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    // Touch / Mouse dragging support
    let isDragging = false;
    this.canvas.addEventListener('mousedown', (e) => {
      isDragging = true;
      this.handlePointer(e);
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
    this.canvas.addEventListener('mousemove', (e) => {
      if (isDragging) this.handlePointer(e);
    });

    this.canvas.addEventListener('touchmove', (e) => {
      if (this.isRunning) e.preventDefault();
      const touch = e.touches[0];
      this.handlePointer(touch);
    }, { passive: false });
  }

  handlePointer(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    this.player.x = Math.max(0, Math.min(this.canvas.width - this.player.width, x - this.player.width / 2));
    this.tryShoot();
  }

  start() {
    this.initCanvasSize();
    this.score = 0;
    this.lives = 3;
    this.wave = 1;
    this.lasers = [];
    this.enemies = [];
    this.particles = [];
    this.isRunning = true;
    this.updateUI();

    if (this.animationId) cancelAnimationFrame(this.animationId);
    this.loop();
  }

  stop() {
    this.isRunning = false;
    if (this.animationId) cancelAnimationFrame(this.animationId);
  }

  tryShoot() {
    const now = Date.now();
    if (now - this.lastShotTime > this.shootInterval) {
      this.lastShotTime = now;
      this.lasers.push({
        x: this.player.x + this.player.width / 2 - 2,
        y: this.player.y,
        width: 4,
        height: 14,
        vy: -9
      });
    }
  }

  spawnEnemy() {
    if (Math.random() < 0.035 + this.wave * 0.005) {
      const size = 26;
      this.enemies.push({
        x: Math.random() * (this.canvas.width - size),
        y: -size,
        width: size,
        height: size,
        vy: 2 + Math.random() * 2 + this.wave * 0.3,
        hp: 1,
        color: Math.random() > 0.4 ? '#ff0055' : '#a855f7'
      });
    }
  }

  createExplosion(x, y, color) {
    for (let i = 0; i < 12; i++) {
      this.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        radius: Math.random() * 3 + 1,
        alpha: 1,
        color
      });
    }
  }

  update() {
    if (!this.isRunning) return;

    // Movement
    if (this.keys['ArrowLeft'] || this.keys['KeyA']) this.player.x -= this.player.speed;
    if (this.keys['ArrowRight'] || this.keys['KeyD']) this.player.x += this.player.speed;
    if (this.keys['Space']) this.tryShoot();

    // Clamp player
    this.player.x = Math.max(0, Math.min(this.canvas.width - this.player.width, this.player.x));

    // Update Lasers
    for (let i = this.lasers.length - 1; i >= 0; i--) {
      const l = this.lasers[i];
      l.y += l.vy;
      if (l.y < -20) this.lasers.splice(i, 1);
    }

    // Spawn & Update Enemies
    this.spawnEnemy();
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.y += e.vy;

      // Check collision with player
      if (
        e.x < this.player.x + this.player.width &&
        e.x + e.width > this.player.x &&
        e.y < this.player.y + this.player.height &&
        e.y + e.height > this.player.y
      ) {
        this.createExplosion(e.x + e.width / 2, e.y + e.height / 2, '#ff0055');
        this.enemies.splice(i, 1);
        this.lives--;
        this.updateUI();

        if (this.lives <= 0) {
          this.gameOver();
          return;
        }
        continue;
      }

      // Check collision with lasers
      for (let j = this.lasers.length - 1; j >= 0; j--) {
        const l = this.lasers[j];
        if (
          l.x < e.x + e.width &&
          l.x + l.width > e.x &&
          l.y < e.y + e.height &&
          l.y + l.height > e.y
        ) {
          this.createExplosion(e.x + e.width / 2, e.y + e.height / 2, e.color);
          this.enemies.splice(i, 1);
          this.lasers.splice(j, 1);
          this.score += 100;

          if (this.score % 1000 === 0) {
            this.wave++;
          }
          this.updateUI();
          break;
        }
      }

      // Off-screen enemy
      if (e.y > this.canvas.height + 20) {
        this.enemies.splice(i, 1);
      }
    }

    // Update Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.035;
      if (p.alpha <= 0) this.particles.splice(i, 1);
    }
  }

  draw() {
    this.ctx.fillStyle = '#070a14';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Starfield grid lines
    this.ctx.strokeStyle = 'rgba(0, 242, 254, 0.05)';
    this.ctx.lineWidth = 1;
    for (let x = 0; x < this.canvas.width; x += 30) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.canvas.height);
      this.ctx.stroke();
    }

    // Draw Player Ship
    const p = this.player;
    this.ctx.fillStyle = '#00f2fe';
    this.ctx.shadowColor = '#00f2fe';
    this.ctx.shadowBlur = 12;

    this.ctx.beginPath();
    this.ctx.moveTo(p.x + p.width / 2, p.y);
    this.ctx.lineTo(p.x + p.width, p.y + p.height);
    this.ctx.lineTo(p.x + p.width / 2, p.y + p.height - 8);
    this.ctx.lineTo(p.x, p.y + p.height);
    this.ctx.closePath();
    this.ctx.fill();

    // Thruster flame
    this.ctx.fillStyle = '#ff9900';
    this.ctx.beginPath();
    this.ctx.moveTo(p.x + p.width / 2 - 4, p.y + p.height - 6);
    this.ctx.lineTo(p.x + p.width / 2, p.y + p.height + Math.random() * 8 + 4);
    this.ctx.lineTo(p.x + p.width / 2 + 4, p.y + p.height - 6);
    this.ctx.fill();

    // Draw Lasers
    this.ctx.shadowColor = '#00f2fe';
    this.ctx.shadowBlur = 10;
    this.ctx.fillStyle = '#00f2fe';
    this.lasers.forEach(l => {
      this.ctx.fillRect(l.x, l.y, l.width, l.height);
    });

    // Draw Enemies
    this.enemies.forEach(e => {
      this.ctx.shadowColor = e.color;
      this.ctx.shadowBlur = 10;
      this.ctx.fillStyle = e.color;

      this.ctx.beginPath();
      this.ctx.moveTo(e.x + e.width / 2, e.y + e.height);
      this.ctx.lineTo(e.x + e.width, e.y);
      this.ctx.lineTo(e.x + e.width / 2, e.y + 6);
      this.ctx.lineTo(e.x, e.y);
      this.ctx.closePath();
      this.ctx.fill();
    });

    // Draw Particles
    this.particles.forEach(pt => {
      this.ctx.shadowColor = pt.color;
      this.ctx.shadowBlur = 6;
      this.ctx.fillStyle = pt.color;
      this.ctx.globalAlpha = Math.max(0, pt.alpha);
      this.ctx.beginPath();
      this.ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
      this.ctx.fill();
    });
    this.ctx.globalAlpha = 1;
    this.ctx.shadowBlur = 0;

    // Overlay if Game Over
    if (!this.isRunning && this.lives <= 0) {
      this.ctx.fillStyle = 'rgba(5, 8, 16, 0.85)';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      this.ctx.fillStyle = '#ff0055';
      this.ctx.font = '900 28px Orbitron, sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('CRITICAL CORE FAILURE', this.canvas.width / 2, this.canvas.height / 2 - 20);

      this.ctx.fillStyle = '#fff';
      this.ctx.font = '700 16px Chakra Petch, sans-serif';
      this.ctx.fillText(`Final Score: ${this.score} • High Score: ${this.highScore}`, this.canvas.width / 2, this.canvas.height / 2 + 15);

      this.ctx.fillStyle = '#00f2fe';
      this.ctx.font = '700 14px Chakra Petch, sans-serif';
      this.ctx.fillText('Press "START REBOOT" below to play again', this.canvas.width / 2, this.canvas.height / 2 + 45);
    }
  }

  gameOver() {
    this.isRunning = false;
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem('gv_shooter_highscore', this.highScore);
    }
    this.updateUI();
  }

  updateUI() {
    const scoreEl = document.getElementById('shooter-score');
    const livesEl = document.getElementById('shooter-lives');
    const waveEl = document.getElementById('shooter-wave');
    const highEl = document.getElementById('shooter-high');

    if (scoreEl) scoreEl.textContent = this.score;
    if (livesEl) livesEl.textContent = '❤️ '.repeat(Math.max(0, this.lives));
    if (waveEl) waveEl.textContent = `WAVE ${this.wave}`;
    if (highEl) highEl.textContent = this.highScore;
  }

  loop() {
    this.update();
    this.draw();
    if (this.isRunning) {
      this.animationId = requestAnimationFrame(() => this.loop());
    }
  }
}

// 2. PRO AIM & REFLEX TRAINER
class AimTrainerGame {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.targetsHit = 0;
    this.totalClicks = 0;
    this.startTime = null;
    this.timer = 30; // seconds
    this.timerInterval = null;
    this.reactionTimes = [];
    this.targetSpawnTime = null;
    this.currentTarget = null;
    this.isRunning = false;

    this.bindEvents();
  }

  bindEvents() {
    this.container.addEventListener('click', (e) => {
      if (!this.isRunning) return;
      this.totalClicks++;

      if (e.target.classList.contains('aim-target')) {
        const hitDuration = Date.now() - this.targetSpawnTime;
        this.reactionTimes.push(hitDuration);
        this.targetsHit++;
        this.spawnTarget();
      }
      this.updateStats();
    });
  }

  start() {
    this.targetsHit = 0;
    this.totalClicks = 0;
    this.timer = 30;
    this.reactionTimes = [];
    this.isRunning = true;
    this.startTime = Date.now();

    document.getElementById('aim-results-box').style.display = 'none';
    this.container.innerHTML = '';
    this.spawnTarget();
    this.updateStats();

    clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.timer--;
      const timeEl = document.getElementById('aim-time-left');
      if (timeEl) timeEl.textContent = `${this.timer}s`;

      if (this.timer <= 0) {
        this.endGame();
      }
    }, 1000);
  }

  spawnTarget() {
    this.container.innerHTML = '';
    const target = document.createElement('div');
    target.className = 'aim-target';

    const rect = this.container.getBoundingClientRect();
    const size = 52;
    const maxX = rect.width - size - 20;
    const maxY = rect.height - size - 20;

    const x = Math.max(10, Math.floor(Math.random() * maxX));
    const y = Math.max(10, Math.floor(Math.random() * maxY));

    target.style.left = `${x}px`;
    target.style.top = `${y}px`;
    target.style.width = `${size}px`;
    target.style.height = `${size}px`;

    this.container.appendChild(target);
    this.targetSpawnTime = Date.now();
  }

  updateStats() {
    const hitEl = document.getElementById('aim-hits');
    const accEl = document.getElementById('aim-accuracy');
    const avgEl = document.getElementById('aim-avg-time');

    const accuracy = this.totalClicks > 0 ? Math.round((this.targetsHit / this.totalClicks) * 100) : 100;
    const avgMs = this.reactionTimes.length > 0 
      ? Math.round(this.reactionTimes.reduce((a, b) => a + b, 0) / this.reactionTimes.length) 
      : 0;

    if (hitEl) hitEl.textContent = this.targetsHit;
    if (accEl) accEl.textContent = `${accuracy}%`;
    if (avgEl) avgEl.textContent = `${avgMs} ms`;
  }

  endGame() {
    this.isRunning = false;
    clearInterval(this.timerInterval);
    this.container.innerHTML = '';

    const accuracy = this.totalClicks > 0 ? Math.round((this.targetsHit / this.totalClicks) * 100) : 100;
    const avgMs = this.reactionTimes.length > 0 
      ? Math.round(this.reactionTimes.reduce((a, b) => a + b, 0) / this.reactionTimes.length) 
      : 0;
    const kps = (this.targetsHit / 30).toFixed(2);

    let tier = 'C-Tier (Casual)';
    let color = '#94a3b8';
    if (this.targetsHit >= 45 && accuracy >= 85) {
      tier = '👑 S-TIER (PRO RADIANT / ESPORTS READY)';
      color = '#ffb800';
    } else if (this.targetsHit >= 30 && accuracy >= 75) {
      tier = '⚡ A-TIER (HIGH DIAMOND)';
      color = '#00f2fe';
    } else if (this.targetsHit >= 20) {
      tier = '🎯 B-TIER (SOLID COMPETITIVE)';
      color = '#a855f7';
    }

    const resBox = document.getElementById('aim-results-box');
    if (resBox) {
      resBox.style.display = 'block';
      document.getElementById('res-aim-tier').innerHTML = `<span style="color:${color}; font-weight:900;">${tier}</span>`;
      document.getElementById('res-aim-hits').textContent = this.targetsHit;
      document.getElementById('res-aim-acc').textContent = `${accuracy}%`;
      document.getElementById('res-aim-avg').textContent = `${avgMs} ms`;
      document.getElementById('res-aim-kps').textContent = `${kps} hits/sec`;
    }
  }
}

// 3. NEON GRID RUNNER (CYBER SNAKE)
class NeonSnakeGame {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.gridSize = 20;
    this.snake = [{ x: 10, y: 10 }];
    this.food = { x: 15, y: 15 };
    this.dx = 1;
    this.dy = 0;
    this.score = 0;
    this.highScore = parseInt(localStorage.getItem('gv_snake_highscore') || '0', 10);
    this.intervalId = null;
    this.isRunning = false;

    this.bindEvents();
  }

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (!this.isRunning) return;
      if (e.key === 'ArrowUp' && this.dy === 0) { this.dx = 0; this.dy = -1; e.preventDefault(); }
      if (e.key === 'ArrowDown' && this.dy === 0) { this.dx = 0; this.dy = 1; e.preventDefault(); }
      if (e.key === 'ArrowLeft' && this.dx === 0) { this.dx = -1; this.dy = 0; e.preventDefault(); }
      if (e.key === 'ArrowRight' && this.dx === 0) { this.dx = 1; this.dy = 0; e.preventDefault(); }
    });
  }

  start() {
    this.snake = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }];
    this.dx = 1;
    this.dy = 0;
    this.score = 0;
    this.spawnFood();
    this.isRunning = true;
    this.updateUI();

    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = setInterval(() => this.step(), 100);
  }

  spawnFood() {
    const cols = this.canvas.width / this.gridSize;
    const rows = this.canvas.height / this.gridSize;
    this.food = {
      x: Math.floor(Math.random() * (cols - 2)) + 1,
      y: Math.floor(Math.random() * (rows - 2)) + 1
    };
  }

  step() {
    const head = { x: this.snake[0].x + this.dx, y: this.snake[0].y + this.dy };
    const cols = this.canvas.width / this.gridSize;
    const rows = this.canvas.height / this.gridSize;

    // Wall collision
    if (head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows) {
      return this.gameOver();
    }

    // Body collision
    for (let i = 0; i < this.snake.length; i++) {
      if (this.snake[i].x === head.x && this.snake[i].y === head.y) {
        return this.gameOver();
      }
    }

    this.snake.unshift(head);

    // Food check
    if (head.x === this.food.x && head.y === this.food.y) {
      this.score += 50;
      if (this.score > this.highScore) {
        this.highScore = this.score;
        localStorage.setItem('gv_snake_highscore', this.highScore);
      }
      this.spawnFood();
      this.updateUI();
    } else {
      this.snake.pop();
    }

    this.draw();
  }

  draw() {
    this.ctx.fillStyle = '#060912';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Food orb with intense pulse
    this.ctx.shadowColor = '#ffb800';
    this.ctx.shadowBlur = 14;
    this.ctx.fillStyle = '#ffb800';
    this.ctx.beginPath();
    this.ctx.arc(
      this.food.x * this.gridSize + this.gridSize / 2,
      this.food.y * this.gridSize + this.gridSize / 2,
      this.gridSize / 2 - 2,
      0,
      Math.PI * 2
    );
    this.ctx.fill();

    // Snake with neon cyan trail
    this.snake.forEach((segment, index) => {
      this.ctx.shadowColor = index === 0 ? '#00f2fe' : '#00a3fe';
      this.ctx.shadowBlur = index === 0 ? 12 : 6;
      this.ctx.fillStyle = index === 0 ? '#ffffff' : '#00f2fe';
      this.ctx.fillRect(
        segment.x * this.gridSize + 1,
        segment.y * this.gridSize + 1,
        this.gridSize - 2,
        this.gridSize - 2
      );
    });

    this.ctx.shadowBlur = 0;
  }

  gameOver() {
    this.isRunning = false;
    clearInterval(this.intervalId);

    this.ctx.fillStyle = 'rgba(7, 10, 20, 0.85)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.fillStyle = '#ff0055';
    this.ctx.font = '900 24px Orbitron, sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('GRID COLLISION DETECTED', this.canvas.width / 2, this.canvas.height / 2 - 15);

    this.ctx.fillStyle = '#fff';
    this.ctx.font = '700 14px Chakra Petch, sans-serif';
    this.ctx.fillText(`Score: ${this.score} • High Score: ${this.highScore}`, this.canvas.width / 2, this.canvas.height / 2 + 15);
  }

  updateUI() {
    const scoreEl = document.getElementById('snake-score');
    const highEl = document.getElementById('snake-high');
    if (scoreEl) scoreEl.textContent = this.score;
    if (highEl) highEl.textContent = this.highScore;
  }
}
