// Pure Vanilla JS HTML5 Canvas Engine:
// 1. BG-Removed NITRO Launch Runway (Real car cutout + SPINNING FRONT & REAR TYRES + Blue/Orange Nitro Flame Jet + Tire Burnout Smoke)
// 2. Open-Bonnet Turbocharger Canvas (Spinning Billet Compressor Impeller + Heat Glow + BOV Mist)

import { drawCarWithSpinningWheels } from './carCutout.js';

export class LaunchRunwayFX {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.particles = [];
    this.streaks = [];
    this.roadDashes = [];
    this.sprites = null;
    this.running = false;
    this.rafId = 0;
    this.elapsed = 0;
    this.wheelAngle = 0;
    this.carOffsetX = 0;
    this.phase = 'spool'; // 'spool' | 'blast'
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start(sprites) {
    this.resize();
    this.sprites = sprites;
    this.particles = [];
    this.elapsed = 0;
    this.wheelAngle = 0;
    this.carOffsetX = 0;
    this.phase = 'spool';

    this.streaks = Array.from({ length: 48 }, () => ({
      x: Math.random() * this.width,
      y: this.height * (0.14 + Math.random() * 0.72),
      len: 45 + Math.random() * 170,
      speed: 900 + Math.random() * 1800,
      alpha: 0.14 + Math.random() * 0.34,
      isNitro: Math.random() < 0.42,
    }));

    this.roadDashes = Array.from({ length: 12 }, (_, i) => ({
      x: (i / 12) * (this.width + 240),
      w: 84 + Math.random() * 36,
    }));

    this.running = true;
    let last = performance.now();

    const loop = (now) => {
      if (!this.running) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      this.render(dt);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  setPhase(phase) {
    this.phase = phase;
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.rafId);
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  render(dt) {
    const ctx = this.ctx;
    this.elapsed += dt;
    ctx.clearRect(0, 0, this.width, this.height);

    const w = this.width;
    const h = this.height;
    const isBlast = this.phase === 'blast';

    // Car sizing & centered highway stage geometry
    const drawW = Math.min(760, w * 0.84);
    const aspect = this.sprites ? this.sprites.height / this.sprites.width : 9 / 16;
    const drawH = drawW * aspect;

    // Ground horizon & tarmac runway
    const groundY = h * 0.56 + drawH * 0.33;
    const horizonY = h * 0.52;

    // 1. Dark studio asphalt deck with subtle atmospheric horizon glow
    const tarmacGrad = ctx.createLinearGradient(0, horizonY, 0, h);
    tarmacGrad.addColorStop(0, '#131720');
    tarmacGrad.addColorStop(0.35, '#191d27');
    tarmacGrad.addColorStop(1, '#090b0f');
    ctx.fillStyle = tarmacGrad;
    ctx.fillRect(0, horizonY, w, h - horizonY);

    // Horizon line glow (shifts from warm amber to electric nitro cyan on blast!)
    const horizGrad = ctx.createLinearGradient(0, horizonY - 2, 0, horizonY + 10);
    horizGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    horizGrad.addColorStop(0.5, isBlast ? 'rgba(56, 189, 248, 0.55)' : 'rgba(249, 115, 22, 0.38)');
    horizGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = horizGrad;
    ctx.fillRect(0, horizonY - 2, w, 12);

    // 2. Rushing asphalt lane dashes (accelerate furiously when car launches!)
    const roadSpeed = isBlast ? 2900 : 720 + Math.min(1, this.elapsed / 0.5) * 650;
    ctx.fillStyle = isBlast ? 'rgba(255, 255, 255, 0.28)' : 'rgba(255, 255, 255, 0.16)';
    for (let i = 0; i < this.roadDashes.length; i++) {
      const d = this.roadDashes[i];
      d.x -= roadSpeed * dt;
      if (d.x + d.w < -40) {
        d.x = w + 80 + Math.random() * 140;
      }
      ctx.fillRect(d.x, groundY + 12, d.w * (isBlast ? 1.9 : 1), 3);
      ctx.fillRect((d.x + w * 0.45) % (w + 180) - 90, groundY + 46, d.w * 1.4, 2);
    }

    // 3. Speed streaks across dark sky/background
    const streakMult = isBlast ? 2.8 : 0.65;
    ctx.save();
    for (let i = 0; i < this.streaks.length; i++) {
      const s = this.streaks[i];
      s.x -= s.speed * streakMult * dt;
      if (s.x + s.len < 0) {
        s.x = w + Math.random() * 140;
        s.y = h * (0.14 + Math.random() * 0.72);
      }
      const grad = ctx.createLinearGradient(s.x, s.y, s.x + s.len * streakMult, s.y);
      const col = s.isNitro ? '56, 189, 248' : '249, 115, 22';
      grad.addColorStop(0, `rgba(${col}, ${s.alpha * (isBlast ? 1 : 0.42)})`);
      grad.addColorStop(1, `rgba(${col}, 0)`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = isBlast ? 2.2 : 1.1;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x + s.len * streakMult, s.y);
      ctx.stroke();
    }
    ctx.restore();

    // 4. Car Kinematics: Spool squat & tire-spin burnout -> Explosive Rocket Blast Right!
    let squatDeg = 0;
    let shakeY = 0;
    let wheelSpeed = 0;

    if (!isBlast) {
      const spoolT = Math.min(1, this.elapsed / 0.5);
      // Slight coil-back & rear squat while tyres spin violently in burnout!
      this.carOffsetX = -22 * spoolT;
      squatDeg = -1.6 * spoolT;
      shakeY = Math.sin(this.elapsed * 95) * (1.2 + spoolT * 2.2);
      // Tyres spin aggressively forward (clockwise = positive radians for right-facing car!)
      wheelSpeed = 14 + spoolT * 34;
    } else {
      const blastElapsed = Math.max(0, this.elapsed - 0.52);
      // Accelerating rocket surge across and off the right side of the screen!
      const accel = Math.pow(blastElapsed / 0.62, 2.35);
      this.carOffsetX = -22 + accel * (w * 1.45);
      squatDeg = -2.4 * Math.max(0, 1 - blastElapsed * 1.2);
      shakeY = Math.sin(this.elapsed * 120) * 1.8;
      wheelSpeed = 52 + blastElapsed * 48;
    }

    this.wheelAngle += wheelSpeed * dt;
    const wheelBlur = Math.min(1, wheelSpeed / 42);

    const carBaseX = (w - drawW) * 0.5 + this.carOffsetX;
    const carBaseY = groundY - drawH * (this.sprites ? this.sprites.geom.groundY : 0.84) + shakeY;

    // 5. Emit NITRO Exhaust Jet (electric cyan-blue core + fiery orange flare) & Rear Tyre Burnout Smoke!
    const geom = this.sprites ? this.sprites.geom : {
      exhaust: { x: 0.12, y: 0.66 },
      rearWheel: { x: 0.22, y: 0.72, ry: 0.10 },
    };

    const exhaustX = carBaseX + geom.exhaust.x * drawW;
    const exhaustY = carBaseY + geom.exhaust.y * drawH;
    const rearTyreX = carBaseX + geom.rearWheel.x * drawW;
    const rearTyreBottomY = carBaseY + (geom.rearWheel.y + geom.rearWheel.ry * 0.88) * drawH;

    // Spawn blazing Nitro flames from tailpipe
    const flameCount = isBlast ? 16 : 9;
    for (let i = 0; i < flameCount; i++) {
      const isCyanCore = Math.random() < (isBlast ? 0.68 : 0.45);
      this.particles.push({
        x: exhaustX - Math.random() * 14,
        y: exhaustY + (Math.random() - 0.5) * 12,
        vx: -(360 + Math.random() * (isBlast ? 1200 : 520)),
        vy: (Math.random() - 0.5) * 65,
        radius: isCyanCore ? 10 + Math.random() * 16 : 14 + Math.random() * 24,
        life: 1,
        decay: isBlast ? 4.4 + Math.random() * 1.8 : 3.6 + Math.random() * 1.5,
        type: isCyanCore ? 'nitro' : 'flame',
      });
    }

    // Spawn thick tire burnout smoke right behind spinning rear tyre!
    const smokeCount = isBlast ? 7 : 6;
    for (let i = 0; i < smokeCount; i++) {
      this.particles.push({
        x: rearTyreX - 18 + (Math.random() - 0.5) * 28,
        y: rearTyreBottomY - 8 + (Math.random() - 0.5) * 14,
        vx: -(160 + Math.random() * (isBlast ? 540 : 280)),
        vy: -(18 + Math.random() * 75),
        radius: 16 + Math.random() * 28,
        life: 1,
        decay: 1.5 + Math.random() * 0.8,
        type: 'smoke',
      });
    }

    // Draw grounded radial contact shadow right underneath the BG-removed car
    ctx.save();
    const shadowCx = carBaseX + drawW * 0.5;
    const shadowGrad = ctx.createRadialGradient(
      shadowCx,
      groundY + 2,
      drawW * 0.08,
      shadowCx,
      groundY + 2,
      drawW * 0.44
    );
    shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.88)');
    shadowGrad.addColorStop(0.65, 'rgba(0, 0, 0, 0.52)');
    shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(shadowCx, groundY + 4, drawW * 0.44, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    // Nitro blue-cyan underglow reflection on dark wet asphalt!
    const nitroGlow = ctx.createRadialGradient(
      exhaustX - 40,
      groundY + 4,
      10,
      exhaustX - 40,
      groundY + 4,
      isBlast ? 280 : 160
    );
    nitroGlow.addColorStop(0, isBlast ? 'rgba(56, 189, 248, 0.55)' : 'rgba(249, 115, 22, 0.35)');
    nitroGlow.addColorStop(0.55, 'rgba(56, 189, 248, 0.16)');
    nitroGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = nitroGlow;
    ctx.beginPath();
    ctx.ellipse(exhaustX - 40, groundY + 4, isBlast ? 280 : 160, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Draw smoke behind car first
    this.renderParticles(ctx, dt, 'smoke');

    // 6. Draw Continuous Directed NITRO Cone Jet right behind the tailpipe!
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const jetLen = (isBlast ? 290 : 135) + Math.sin(this.elapsed * 90) * 34;
    const jetGrad = ctx.createLinearGradient(exhaustX, exhaustY, exhaustX - jetLen, exhaustY);
    jetGrad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
    jetGrad.addColorStop(0.22, 'rgba(56, 189, 248, 0.92)');
    jetGrad.addColorStop(0.6, 'rgba(37, 99, 235, 0.52)');
    jetGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
    ctx.fillStyle = jetGrad;
    ctx.beginPath();
    ctx.moveTo(exhaustX + 6, exhaustY - 7);
    ctx.lineTo(exhaustX - jetLen, exhaustY - (isBlast ? 28 : 16));
    ctx.lineTo(exhaustX - jetLen * 1.15, exhaustY);
    ctx.lineTo(exhaustX - jetLen, exhaustY + (isBlast ? 28 : 16));
    ctx.lineTo(exhaustX + 6, exhaustY + 7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 7. Draw the BG-REMOVED REAL CAR with BOTH REAL TYRES PHYSICALLY SPINNING!
    if (this.sprites) {
      ctx.save();
      const pivotX = carBaseX + drawW * 0.5;
      const pivotY = groundY;
      ctx.translate(pivotX, pivotY);
      ctx.rotate((squatDeg * Math.PI) / 180);
      if (isBlast) {
        ctx.transform(1, 0, -0.055, 1, 0, 0); // subtle forward speed-stretch
      }
      ctx.translate(-pivotX, -pivotY);
      drawCarWithSpinningWheels(
        ctx,
        this.sprites,
        carBaseX,
        carBaseY,
        drawW,
        drawH,
        this.wheelAngle,
        wheelBlur
      );
      ctx.restore();
    }

    // Draw foreground flames & nitro sparks
    this.renderParticles(ctx, dt, 'fire');
  }

  renderParticles(ctx, dt, pass) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      const isFire = p.type !== 'smoke';
      if ((pass === 'smoke' && isFire) || (pass === 'fire' && !isFire)) continue;

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.radius += dt * (isFire ? 20 : 54);
      p.life -= dt * p.decay;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      ctx.save();
      if (p.type === 'nitro') {
        ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.radius);
        g.addColorStop(0, `rgba(240, 249, 255, ${p.life * 0.95})`);
        g.addColorStop(0.35, `rgba(56, 189, 248, ${p.life * 0.85})`);
        g.addColorStop(0.75, `rgba(37, 99, 235, ${p.life * 0.35})`);
        g.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = g;
      } else if (p.type === 'flame') {
        ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.radius);
        g.addColorStop(0, `rgba(255, 251, 235, ${p.life * 0.9})`);
        g.addColorStop(0.4, `rgba(249, 115, 22, ${p.life * 0.8})`);
        g.addColorStop(0.8, `rgba(220, 38, 38, ${p.life * 0.3})`);
        g.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = g;
      } else {
        const g = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.radius);
        g.addColorStop(0, `rgba(203, 213, 225, ${p.life * 0.34})`);
        g.addColorStop(1, 'rgba(203, 213, 225, 0)');
        ctx.fillStyle = g;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

// ==========================================================================
// OPEN-BONNET REAL ENGINE BAY: SPINNING BILLET TURBO IMPELLER & BOV MIST
// Calibrated to exact turbo snail mouth in real_open_bonnet_engine_1797244385418.jpg
// ==========================================================================
export class TurboBayCanvasFX {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.angle = 0;
    this.mist = [];
    this.turboSpec = {
      x: 0.514,
      y: 0.545,
      r: 0.019,
      hotSpots: [
        [0.495, 0.515],
        [0.580, 0.575],
      ],
    };
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  setTurboConfig(spec) {
    if (spec) {
      this.turboSpec = spec;
    }
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Computes exact displayed pixel position of a normalized image coordinate inside object-fit: cover
  mapCoverCoord(nx, ny, imgAspect = 16 / 9) {
    const viewAspect = this.width / this.height;
    let drawW, drawH, offsetX, offsetY;
    if (viewAspect > imgAspect) {
      drawW = this.width;
      drawH = this.width / imgAspect;
      offsetX = 0;
      offsetY = (this.height - drawH) * 0.5;
    } else {
      drawH = this.height;
      drawW = this.height * imgAspect;
      offsetX = (this.width - drawW) * 0.5;
      offsetY = 0;
    }
    return {
      x: offsetX + nx * drawW,
      y: offsetY + ny * drawH,
      scaleW: drawW,
    };
  }

  emitBovMist() {
    this.resize();
    const snail = this.mapCoverCoord(this.turboSpec.x, this.turboSpec.y);
    for (let i = 0; i < 18; i++) {
      const ang = -Math.PI * 0.9 + Math.random() * Math.PI * 0.95;
      const spd = 65 + Math.random() * 140;
      this.mist.push({
        x: snail.x,
        y: snail.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 10 + Math.random() * 16,
        life: 1,
      });
    }
  }

  render(dt, boostNorm) {
    if (!this.width || !this.height) {
      this.resize();
      if (!this.width) return;
    }
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    this.angle += dt * (10 + boostNorm * 82);

    const snail = this.mapCoverCoord(this.turboSpec.x, this.turboSpec.y);
    const r = snail.scaleW * (this.turboSpec.r || 0.019);

    // 1. Spinning CNC Billet Compressor Impeller Blades inside THIS car's real turbo snail!
    ctx.save();
    ctx.translate(snail.x, snail.y);
    ctx.rotate(this.angle);
    const alpha = 0.36 + boostNorm * 0.56;
    for (let i = 0; i < 10; i++) {
      ctx.rotate((Math.PI * 2) / 10);
      ctx.beginPath();
      ctx.moveTo(r * 0.22, 0);
      ctx.quadraticCurveTo(r * 0.58, r * 0.22, r * 0.94, r * 0.06);
      ctx.strokeStyle =
        i % 2 === 0
          ? `rgba(241, 245, 249, ${alpha})`
          : `rgba(56, 189, 248, ${alpha * 0.65 * (0.3 + boostNorm)})`;
      ctx.lineWidth = Math.max(1.5, r * 0.09);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Glowing hot exhaust housing & charge pipes under high boost
    if (boostNorm > 0.06 && this.turboSpec.hotSpots) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      this.turboSpec.hotSpots.forEach(([hx, hy], idx) => {
        const pos = this.mapCoverCoord(hx, hy);
        const rad = snail.scaleW * (idx === 0 ? 0.055 : 0.068);
        const col = idx === 0 ? '255, 78, 18' : '249, 115, 22';
        const g = ctx.createRadialGradient(pos.x, pos.y, 2, pos.x, pos.y, rad);
        g.addColorStop(0, `rgba(${col}, ${boostNorm * 0.68})`);
        g.addColorStop(1, `rgba(${col}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, rad, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    // 3. BOV compressed mist puffs
    for (let i = this.mist.length - 1; i >= 0; i--) {
      const m = this.mist[i];
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.r += dt * 36;
      m.life -= dt * 1.65;
      if (m.life <= 0) {
        this.mist.splice(i, 1);
        continue;
      }
      const g = ctx.createRadialGradient(m.x, m.y, 1, m.x, m.y, m.r);
      g.addColorStop(0, `rgba(224, 242, 254, ${m.life * 0.55})`);
      g.addColorStop(1, 'rgba(224, 242, 254, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
