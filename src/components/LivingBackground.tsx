import { useEffect, useRef, useState } from 'react';
import { Compass } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

interface MasonryCard {
  xRatio: number; // normalized horizontal anchor across columns
  y: number;
  w: number;
  h: number;
  layer: 0 | 1 | 2; // 0 = far, 1 = mid, 2 = near
  speed: number;
  tone: 'brand' | 'soft' | 'deep' | 'neutral';
  alpha: number;
  badge: 'play' | 'heart' | 'save' | 'none';
  radius: number;
}

interface FloatingPin {
  x: number;
  y: number;
  layer: 0 | 1 | 2;
  vy: number;
  vx: number;
  angle: number;
  spin: number;
  isBrand: boolean;
}

/**
 * Pinterest-themed Living Background:
 * - Zero grid lines, zero strokes, zero scanlines — only soft ambient glow orbs + staggered masonry glass pin cards
 * - 3 depth layers (far/mid/near) drifting slowly upward with varied heights, soft gradients, play/heart/save micro-badges
 * - Floating angled raspberry pushpins gliding gently between card layers
 * - Soft radial vignette keeps center hero input and Download CTA crystal clear
 * - Cursor parallax (desktop) + DeviceOrientation tilt (mobile with iOS permission), DPR capped, pauses when hidden/offscreen
 */
export default function LivingBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const [needsTiltPermission, setNeedsTiltPermission] = useState(false);
  const [tiltGranted, setTiltGranted] = useState(false);

  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const devOrientation = (window as unknown as {
      DeviceOrientationEvent?: { requestPermission?: () => Promise<'granted' | 'denied'> };
    }).DeviceOrientationEvent;
    const isTouchDevice =
      window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    if (isTouchDevice && devOrientation && typeof devOrientation.requestPermission === 'function') {
      setNeedsTiltPermission(true);
    }
  }, []);

  const enableTilt = async () => {
    try {
      const devOrientation = (window as unknown as {
        DeviceOrientationEvent?: { requestPermission?: () => Promise<'granted' | 'denied'> };
      }).DeviceOrientationEvent;
      if (devOrientation && typeof devOrientation.requestPermission === 'function') {
        const res = await devOrientation.requestPermission();
        if (res === 'granted') {
          setTiltGranted(true);
          setNeedsTiltPermission(false);
        }
      }
    } catch {
      setNeedsTiltPermission(false);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const brandRgb = styles.getPropertyValue('--color-brand-primary-rgb').trim() || '176, 23, 63';
    const hoverRgb = styles.getPropertyValue('--color-brand-hover-rgb').trim() || '216, 30, 79';
    const softRgb = styles.getPropertyValue('--color-brand-soft-rgb').trim() || '255, 107, 139';
    const deepRgb = styles.getPropertyValue('--color-brand-deep-rgb').trim() || '90, 11, 32';
    const needleRgb = styles.getPropertyValue('--color-pin-needle-rgb').trim() || '212, 212, 216';
    const inkRgb = styles.getPropertyValue('--text-primary-rgb').trim() || '244, 244, 245';
    const surfaceRgb = styles.getPropertyValue('--bg-surface-rgb').trim() || '20, 20, 23';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Build staggered Pinterest masonry cards across 3 depth layers
    const cards: MasonryCard[] = [];
    const layerConfigs: Array<{
      layer: 0 | 1 | 2;
      cols: number;
      scale: number;
      speed: number;
      minAlpha: number;
      maxAlpha: number;
    }> = [
      { layer: 0, cols: 7, scale: 0.72, speed: 0.14, minAlpha: 0.055, maxAlpha: 0.085 },
      { layer: 1, cols: 6, scale: 0.92, speed: 0.24, minAlpha: 0.075, maxAlpha: 0.115 },
      { layer: 2, cols: 4, scale: 1.12, speed: 0.36, minAlpha: 0.09, maxAlpha: 0.135 },
    ];

    const tones: MasonryCard['tone'][] = ['brand', 'neutral', 'soft', 'deep', 'neutral', 'brand'];
    const badges: MasonryCard['badge'][] = ['play', 'none', 'heart', 'play', 'save', 'none'];
    const heightPresets = [124, 168, 206, 144, 190, 112];

    for (const cfg of layerConfigs) {
      const colSpan = 1 / cfg.cols;
      for (let c = 0; c < cfg.cols; c++) {
        const cardsPerCol = 3;
        let cursorY = (c % 2 === 0 ? 0 : 76) + Math.random() * 44;
        for (let r = 0; r < cardsPerCol; r++) {
          const baseW = (width < 640 ? 92 : 124) * cfg.scale;
          const baseH = heightPresets[(c + r * 2) % heightPresets.length] * cfg.scale;
          const idx = c * cardsPerCol + r;
          cards.push({
            xRatio: colSpan * (c + 0.5) + (Math.random() - 0.5) * colSpan * 0.28,
            y: cursorY,
            w: baseW,
            h: baseH,
            layer: cfg.layer,
            speed: cfg.speed + Math.random() * 0.05,
            tone: tones[(idx + cfg.layer) % tones.length],
            alpha: cfg.minAlpha + Math.random() * (cfg.maxAlpha - cfg.minAlpha),
            badge: badges[(idx + cfg.layer) % badges.length],
            radius: Math.round(14 * cfg.scale),
          });
          cursorY += baseH + (26 + Math.random() * 24) * cfg.scale;
        }
      }
    }

    // Floating angled raspberry pushpins gliding gently between cards
    const pins: FloatingPin[] = Array.from({ length: 12 }, (_, i) => {
      const layer = (i % 3) as 0 | 1 | 2;
      const speedScale = layer === 0 ? 0.55 : layer === 1 ? 0.85 : 1.15;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        layer,
        vx: (Math.random() - 0.5) * 0.14 * speedScale,
        vy: -(0.16 + Math.random() * 0.16) * speedScale,
        angle: 0.42 + (Math.random() - 0.5) * 0.26, // matches PinFlow logo tilt (~24deg)
        spin: (Math.random() - 0.5) * 0.0014,
        isBrand: i % 3 !== 2,
      };
    });

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.targetX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      pointerRef.current.targetY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 35));
      const ny = Math.max(-1, Math.min(1, (e.beta - 35) / 35));
      pointerRef.current.targetX = nx;
      pointerRef.current.targetY = ny;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('deviceorientation', onOrientation, { passive: true });

    let isInViewport = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    let qualityTier: 2 | 1 | 0 = 2; // 2 = all 3 layers, 1 = 2 layers, 0 = near layer only (never saved permanently)
    let frameTimes: number[] = [];
    let lastTime = performance.now();
    let rafId = 0;

    const fillRoundedRect = (x: number, y: number, w: number, h: number, r: number) => {
      const radius = Math.min(r, w * 0.5, h * 0.5);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
      ctx.fill();
    };

    const drawPlayBadge = (cx: number, cy: number, size: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = Math.min(0.45, alpha * 2.5);
      ctx.fillStyle = theme === 'dark' ? `rgba(${inkRgb}, 0.16)` : `rgba(${surfaceRgb}, 0.55)`;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 1.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(${inkRgb}, 0.72)`;
      ctx.beginPath();
      const tri = size * 0.52;
      ctx.moveTo(cx - tri * 0.65, cy - tri * 0.9);
      ctx.lineTo(cx + tri * 1.05, cy);
      ctx.lineTo(cx - tri * 0.65, cy + tri * 0.9);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawHeartBadge = (cx: number, cy: number, size: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = Math.min(0.5, alpha * 2.8);
      ctx.fillStyle = `rgba(${softRgb}, 0.85)`;
      ctx.translate(cx, cy);
      const s = size * 0.45;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.85);
      ctx.bezierCurveTo(-s * 1.35, -s * 0.1, -s * 0.95, -s * 1.15, 0, -s * 0.45);
      ctx.bezierCurveTo(s * 0.95, -s * 1.15, s * 1.35, -s * 0.1, 0, s * 0.85);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawSaveBadge = (cx: number, cy: number, size: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = Math.min(0.48, alpha * 2.6);
      ctx.fillStyle = `rgba(${brandRgb}, 0.88)`;
      const w = size * 0.85;
      const h = size * 1.1;
      ctx.beginPath();
      ctx.moveTo(cx - w * 0.5, cy - h * 0.5);
      ctx.lineTo(cx + w * 0.5, cy - h * 0.5);
      ctx.lineTo(cx + w * 0.5, cy + h * 0.5);
      ctx.lineTo(cx, cy + h * 0.22);
      ctx.lineTo(cx - w * 0.5, cy + h * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawMasonryCard = (card: MasonryCard, px: number, py: number) => {
      const x = px - card.w * 0.5;
      const y = py;

      // Soft translucent gradient glass card body (zero hard edges or line outlines)
      ctx.save();
      const grad = ctx.createLinearGradient(x, y, x + card.w, y + card.h);
      if (card.tone === 'brand') {
        grad.addColorStop(0, `rgba(${hoverRgb}, ${card.alpha * 1.25})`);
        grad.addColorStop(1, `rgba(${deepRgb}, ${card.alpha * 0.85})`);
      } else if (card.tone === 'soft') {
        grad.addColorStop(0, `rgba(${softRgb}, ${card.alpha})`);
        grad.addColorStop(1, `rgba(${brandRgb}, ${card.alpha * 0.75})`);
      } else if (card.tone === 'deep') {
        grad.addColorStop(0, `rgba(${brandRgb}, ${card.alpha * 0.85})`);
        grad.addColorStop(1, `rgba(${deepRgb}, ${card.alpha * 1.15})`);
      } else {
        grad.addColorStop(
          0,
          theme === 'dark' ? `rgba(${inkRgb}, ${card.alpha * 0.85})` : `rgba(${inkRgb}, ${card.alpha * 0.45})`
        );
        grad.addColorStop(1, `rgba(${surfaceRgb}, ${card.alpha * 0.5})`);
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = grad;
      fillRoundedRect(x, y, card.w, card.h, card.radius);
      ctx.restore();

      // Micro-badges (play triangle / heart / save bookmark)
      if (card.badge === 'play') {
        drawPlayBadge(px, y + card.h * 0.5, 11 * (card.layer === 0 ? 0.78 : card.layer === 1 ? 0.92 : 1.05), card.alpha);
      } else if (card.badge === 'heart') {
        drawHeartBadge(x + card.w - 16, y + 16, 10, card.alpha);
      } else if (card.badge === 'save') {
        drawSaveBadge(x + card.w - 15, y + 16, 10, card.alpha);
      }
    };

    const drawPushpin = (x: number, y: number, scale: number, angle: number, isBrand: boolean, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;

      // Tapered metal needle (filled shape only)
      ctx.fillStyle = `rgba(${needleRgb}, 0.85)`;
      ctx.beginPath();
      ctx.moveTo(-1.4, 4);
      ctx.lineTo(1.4, 4);
      ctx.lineTo(0, 15.5);
      ctx.closePath();
      ctx.fill();

      // Simplified flat pushpin cap & collar matching PinFlow logo
      ctx.fillStyle = isBrand
        ? `rgba(${brandRgb}, 0.92)`
        : theme === 'dark'
        ? `rgba(${softRgb}, 0.55)`
        : `rgba(${inkRgb}, 0.28)`;

      ctx.beginPath();
      ctx.ellipse(0, -8.5, 6.8, 2.7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-4.8, -7.6);
      ctx.lineTo(4.8, -7.6);
      ctx.lineTo(6.1, 0.5);
      ctx.lineTo(-6.1, 0.5);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, 1.6, 8.8, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawFrame = (now: number) => {
      if (document.hidden || !isInViewport) {
        lastTime = now;
        rafId = requestAnimationFrame(drawFrame);
        return;
      }

      const dt = now - lastTime;
      lastTime = now;

      if (dt > 0 && dt < 200) {
        frameTimes.push(dt);
        if (frameTimes.length >= 24) {
          const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
          if (avg > 28 && qualityTier > 0) {
            qualityTier = (qualityTier - 1) as 1 | 0;
          } else if (avg < 17 && qualityTier < 2) {
            qualityTier = (qualityTier + 1) as 2 | 1;
          }
          frameTimes = [];
        }
      }

      const p = pointerRef.current;
      p.x += (p.targetX - p.x) * 0.06;
      p.y += (p.targetY - p.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const minVisibleLayer = qualityTier === 2 ? 0 : qualityTier === 1 ? 1 : 2;
      const wrapHeight = Math.max(height + 260, 1080);

      // Render 3 depth layers sequentially (far -> mid -> near) with floating pins gliding between layers
      for (let layer = minVisibleLayer; layer <= 2; layer++) {
        const parallaxFactor = layer === 0 ? 10 : layer === 1 ? 20 : 34;

        for (let i = 0; i < cards.length; i++) {
          const card = cards[i];
          if (card.layer !== layer) continue;

          if (!reducedMotion) {
            card.y -= card.speed;
            if (card.y + card.h < -30) {
              card.y += wrapHeight;
            }
          }

          const px = card.xRatio * width + p.x * parallaxFactor;
          const py = card.y + p.y * (parallaxFactor * 0.75);
          drawMasonryCard(card, px, py);
        }

        // Render floating pushpins belonging to this depth layer
        for (let j = 0; j < pins.length; j++) {
          const pin = pins[j];
          if (pin.layer !== layer) continue;
          if (qualityTier === 0 && j % 2 !== 0) continue;

          if (!reducedMotion) {
            pin.x += pin.vx;
            pin.y += pin.vy;
            pin.angle += pin.spin;
            if (pin.y < -36) {
              pin.y = height + 36;
              pin.x = Math.random() * width;
            }
            if (pin.x < -36) pin.x = width + 36;
            if (pin.x > width + 36) pin.x = -36;
          }

          const px = pin.x + p.x * (parallaxFactor + 6);
          const py = pin.y + p.y * (parallaxFactor * 0.85);
          const scale = layer === 0 ? 0.72 : layer === 1 ? 0.96 : 1.24;
          const alpha = layer === 0 ? 0.16 : layer === 1 ? 0.24 : 0.34;
          drawPushpin(px, py, scale, pin.angle, pin.isBrand, alpha);
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const onVisibility = () => {
      if (!document.hidden) lastTime = performance.now();
    };
    document.addEventListener('visibilitychange', onVisibility);

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('deviceorientation', onOrientation);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [theme, tiltGranted]);

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Soft drifting raspberry / deep-shade ambient glow orbs only (no grid lines) */}
        <div
          className="absolute -top-44 left-[-10%] h-[36rem] w-[36rem] rounded-full opacity-55 dark:opacity-45 blur-[120px] will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(var(--color-brand-primary-rgb), 0.42) 0%, rgba(var(--color-brand-deep-rgb), 0.16) 55%, transparent 75%)',
          }}
        />
        <div
          className="absolute top-1/3 right-[-12%] h-[32rem] w-[32rem] rounded-full opacity-45 dark:opacity-40 blur-[120px] will-change-transform"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(circle, rgba(var(--bg-elevated-rgb), 0.65) 0%, rgba(var(--bg-surface-rgb), 0.22) 60%, transparent 80%)'
                : 'radial-gradient(circle, rgba(var(--color-brand-soft-rgb), 0.24) 0%, rgba(var(--bg-elevated-rgb), 0.32) 60%, transparent 80%)',
          }}
        />
        <div
          className="absolute -bottom-44 left-1/3 h-[30rem] w-[30rem] rounded-full opacity-35 blur-[120px] will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(var(--color-brand-soft-rgb), 0.22) 0%, rgba(var(--color-brand-primary-rgb), 0.1) 60%, transparent 80%)',
          }}
        />

        {/* Living Pinterest Masonry Card & Pushpin Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Soft radial center vignette so hero copy, URL input, and Download CTA remain crystal clear */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 54% at 50% 34%, rgba(var(--bg-base-rgb), 0.72) 0%, rgba(var(--bg-base-rgb), 0.25) 58%, transparent 100%)',
          }}
        />
      </div>

      {/* iOS Device Tilt Permission Trigger (shown only on iOS Safari when permission API exists) */}
      {needsTiltPermission && (
        <button
          type="button"
          onClick={enableTilt}
          className="glass-pill-btn fixed left-4 bottom-20 z-30 min-h-[44px] px-3.5 py-2 text-xs font-semibold text-ink sm:bottom-6"
          aria-label="Enable motion tilt parallax background"
        >
          <Compass className="h-3.5 w-3.5 text-brand dark:text-brand-soft" />
          Enable Motion Tilt
        </button>
      )}
    </>
  );
}
