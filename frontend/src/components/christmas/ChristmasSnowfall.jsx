import React, { useEffect, useRef } from 'react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

/**
 * Pre-renders lightweight snowflake sprite textures onto offscreen canvases
 * so per-frame snowfall stays silky smooth at 60fps across desktop and mobile.
 */
const createSnowSprites = () => {
  const sprites = [];

  // 0: Soft glowing far-plane flake
  const softCanvas = document.createElement('canvas');
  softCanvas.width = 24;
  softCanvas.height = 24;
  const softCtx = softCanvas.getContext('2d');
  if (softCtx) {
    const grad = softCtx.createRadialGradient(12, 12, 1, 12, 12, 11);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
    grad.addColorStop(0.45, 'rgba(235, 244, 255, 0.65)');
    grad.addColorStop(1, 'rgba(220, 235, 247, 0)');
    softCtx.fillStyle = grad;
    softCtx.beginPath();
    softCtx.arc(12, 12, 11, 0, Math.PI * 2);
    softCtx.fill();
  }
  sprites.push(softCanvas);

  // 1: Crisp bright mid-plane snow droplet
  const crispCanvas = document.createElement('canvas');
  crispCanvas.width = 24;
  crispCanvas.height = 24;
  const crispCtx = crispCanvas.getContext('2d');
  if (crispCtx) {
    const grad = crispCtx.createRadialGradient(12, 12, 0.5, 12, 12, 10);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(248, 252, 255, 0.9)');
    grad.addColorStop(0.75, 'rgba(214, 233, 250, 0.25)');
    grad.addColorStop(1, 'rgba(214, 233, 250, 0)');
    crispCtx.fillStyle = grad;
    crispCtx.beginPath();
    crispCtx.arc(12, 12, 10, 0, Math.PI * 2);
    crispCtx.fill();
  }
  sprites.push(crispCanvas);

  // 2: Delicate 6-arm crystalline snowflake
  const crystalCanvas = document.createElement('canvas');
  crystalCanvas.width = 36;
  crystalCanvas.height = 36;
  const crystalCtx = crystalCanvas.getContext('2d');
  if (crystalCtx) {
    crystalCtx.translate(18, 18);
    crystalCtx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
    crystalCtx.lineCap = 'round';
    crystalCtx.lineWidth = 1.4;
    crystalCtx.shadowColor = 'rgba(210, 232, 252, 0.85)';
    crystalCtx.shadowBlur = 4;

    for (let i = 0; i < 6; i++) {
      crystalCtx.save();
      crystalCtx.rotate((i * Math.PI) / 3);
      crystalCtx.beginPath();
      crystalCtx.moveTo(0, 0);
      crystalCtx.lineTo(0, -13);
      // Small side branches
      crystalCtx.moveTo(0, -6.5);
      crystalCtx.lineTo(-3.2, -9.5);
      crystalCtx.moveTo(0, -6.5);
      crystalCtx.lineTo(3.2, -9.5);
      crystalCtx.moveTo(0, -10);
      crystalCtx.lineTo(-2.1, -12);
      crystalCtx.moveTo(0, -10);
      crystalCtx.lineTo(2.1, -12);
      crystalCtx.stroke();
      crystalCtx.restore();
    }

    crystalCtx.fillStyle = '#ffffff';
    crystalCtx.beginPath();
    crystalCtx.arc(0, 0, 1.8, 0, Math.PI * 2);
    crystalCtx.fill();
  }
  sprites.push(crystalCanvas);

  // 3: Soft warm-frost star crystal
  const starCanvas = document.createElement('canvas');
  starCanvas.width = 32;
  starCanvas.height = 32;
  const starCtx = starCanvas.getContext('2d');
  if (starCtx) {
    starCtx.translate(16, 16);
    const glow = starCtx.createRadialGradient(0, 0, 0, 0, 0, 14);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    glow.addColorStop(0.35, 'rgba(235, 246, 255, 0.4)');
    glow.addColorStop(1, 'rgba(235, 246, 255, 0)');
    starCtx.fillStyle = glow;
    starCtx.beginPath();
    starCtx.arc(0, 0, 14, 0, Math.PI * 2);
    starCtx.fill();

    starCtx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    starCtx.lineWidth = 1.25;
    starCtx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      starCtx.save();
      starCtx.rotate((i * Math.PI) / 3);
      starCtx.beginPath();
      starCtx.moveTo(0, 0);
      starCtx.lineTo(0, -10);
      starCtx.stroke();
      starCtx.restore();
    }
  }
  sprites.push(starCanvas);

  return sprites;
};

const getParticleBudget = (width) => {
  if (width >= 1200) return 72;
  if (width >= 768) return 46;
  return 30;
};

const createFlake = (width, height, randomY = false) => {
  const roll = Math.random();
  let layer = 0;
  if (roll > 0.84) {
    layer = 2; // Near crystal snowflakes (~16%)
  } else if (roll > 0.44) {
    layer = 1; // Mid flakes (~40%)
  }

  let size;
  let vy;
  let opacity;
  let spriteIdx;
  let swayAmp;

  if (layer === 0) {
    size = 4.5 + Math.random() * 4.5;
    vy = 22 + Math.random() * 18;
    opacity = 0.28 + Math.random() * 0.28;
    spriteIdx = 0;
    swayAmp = 10 + Math.random() * 14;
  } else if (layer === 1) {
    size = 7 + Math.random() * 6;
    vy = 36 + Math.random() * 24;
    opacity = 0.48 + Math.random() * 0.34;
    spriteIdx = Math.random() < 0.72 ? 1 : 0;
    swayAmp = 16 + Math.random() * 20;
  } else {
    size = 13 + Math.random() * 9;
    vy = 48 + Math.random() * 26;
    opacity = 0.56 + Math.random() * 0.32;
    spriteIdx = Math.random() < 0.6 ? 2 : 3;
    swayAmp = 22 + Math.random() * 24;
  }

  return {
    layer,
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -20 - Math.random() * 60,
    size,
    vy,
    vxDrift: (Math.random() - 0.45) * 10,
    swayAmp,
    swayFreq: 0.45 + Math.random() * 0.75,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * (layer === 2 ? 0.85 : 0.35),
    opacity,
    spriteIdx,
    breezeVx: 0,
  };
};

/**
 * ChristmasSnowfall Component
 * Continuous, performance-optimized viewport snowfall with multi-depth flakes,
 * natural wind sway, subtle pointer breeze, and gentle collision with the corner snowman.
 */
const ChristmasSnowfall = () => {
  const canvasRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const sprites = createSnowSprites();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const flakes = [];
    const settledSparkles = [];

    const syncSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getParticleBudget(width);
      while (flakes.length < targetCount) {
        flakes.push(createFlake(width, height, true));
      }
      if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    syncSize();
    window.addEventListener('resize', syncSize, { passive: true });

    // Subtle cursor breeze on hover-capable devices
    const pointer = { x: -9999, y: -9999, vx: 0, lastX: 0, activeUntil: 0 };
    const handlePointerMove = (e) => {
      const now = performance.now();
      const dx = e.clientX - pointer.lastX;
      pointer.vx = Math.max(-18, Math.min(18, dx * 0.45));
      pointer.lastX = e.clientX;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.activeUntil = now + 260;
    };
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    // Cache snowman rect periodically to avoid forcing layout every single frame
    let snowmanRect = null;
    let frameCounter = 0;
    const refreshSnowmanRect = () => {
      const el = document.querySelector('[data-christmas-snowman="true"]');
      if (el) {
        const r = el.getBoundingClientRect();
        snowmanRect = r.width > 0 && r.height > 0 ? r : null;
      } else {
        snowmanRect = null;
      }
    };
    refreshSnowmanRect();

    let animId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let isHidden = document.hidden;

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const tick = (now) => {
      animId = requestAnimationFrame(tick);
      if (isHidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.045);
      lastTime = now;
      elapsed += dt;

      frameCounter += 1;
      if (frameCounter % 24 === 0) {
        refreshSnowmanRect();
      }

      ctx.clearRect(0, 0, width, height);

      const globalWind = Math.sin(elapsed * 0.28) * 14 + Math.cos(elapsed * 0.13) * 6;
      const pointerActive = now < pointer.activeUntil;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];

        const sway = Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp;
        const speedFactor = 0.65 + f.layer * 0.22;

        // Subtle pointer breeze deflection
        if (pointerActive) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 8100) {
            const strength = (1 - Math.sqrt(distSq) / 90) * 18;
            f.breezeVx += (dx >= 0 ? 1 : -1) * strength * dt * 8 + pointer.vx * dt * 2.5;
          }
        }
        f.breezeVx *= 0.94;

        f.x += (f.vxDrift + globalWind * speedFactor + sway * 0.35 + f.breezeVx) * dt;
        f.y += f.vy * dt;
        f.rotation += f.rotSpeed * dt;

        // Subtle interaction with corner snowman silhouette
        if (snowmanRect) {
          const hatLeft = snowmanRect.left + snowmanRect.width * 0.16;
          const hatRight = snowmanRect.right - snowmanRect.width * 0.16;
          const hatTop = snowmanRect.top + snowmanRect.height * 0.08;
          const shoulderBottom = snowmanRect.top + snowmanRect.height * 0.52;

          if (f.x >= hatLeft - 6 && f.x <= hatRight + 6 && f.y >= hatTop && f.y <= shoulderBottom) {
            // Gently deflect outward around snowman or settle as brief sparkle on hat brim
            const centerX = (hatLeft + hatRight) * 0.5;
            if (f.y < hatTop + 14 && settledSparkles.length < 10 && Math.random() < 0.08) {
              settledSparkles.push({
                x: Math.max(hatLeft, Math.min(hatRight, f.x)),
                y: hatTop + 4 + Math.random() * 6,
                life: 1,
                size: 2.2 + Math.random() * 2,
              });
              Object.assign(f, createFlake(width, height, false));
              continue;
            } else {
              f.breezeVx += (f.x < centerX ? -1 : 1) * 42 * dt;
            }
          }
        }

        // Wrap horizontally and recycle vertically
        if (f.x < -30) f.x = width + 28;
        if (f.x > width + 30) f.x = -28;
        if (f.y > height + 32) {
          Object.assign(f, createFlake(width, height, false));
        }

        const sprite = sprites[f.spriteIdx];
        ctx.save();
        ctx.globalAlpha = f.opacity;
        ctx.translate(f.x, f.y);
        if (f.layer === 2) {
          ctx.rotate(f.rotation);
        }
        ctx.drawImage(sprite, -f.size * 0.5, -f.size * 0.5, f.size, f.size);
        ctx.restore();
      }

      // Render tiny snow sparkles briefly resting on the snowman's hat & shoulders
      for (let s = settledSparkles.length - 1; s >= 0; s -= 1) {
        const sp = settledSparkles[s];
        sp.life -= dt * 0.55;
        if (sp.life <= 0) {
          settledSparkles.splice(s, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.sin(sp.life * Math.PI) * 0.85;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return <canvas ref={canvasRef} className="cmb-xmas-snow-canvas" aria-hidden="true" />;
};

export default ChristmasSnowfall;
