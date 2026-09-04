import { useEffect, useRef } from 'react';

/**
 * 轻量粒子场背景 —— 用 Canvas 模拟"视频般"的流动科技感
 * 默认：深色底 + 蓝青色漂浮粒子 + 近邻连线
 * variant="starup"：浅蓝底星光粒子 + 由底部向上持续缓慢浮动（适合作品合集）
 */
export default function ParticleField({
  density = 0.00009,
  color = '31, 111, 235',
  accentColor = '34, 211, 238',
  variant = 'default',
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const isStarup = variant === 'starup';

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let raf = 0;
    let mouseX = -9999;
    let mouseY = -9999;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const initParticles = () => {
      const count = Math.max(60, Math.min(220, Math.floor(width * height * density)));
      particles = Array.from({ length: count }, () => {
        if (isStarup) {
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.06,
            vy: -(Math.random() * 0.35 + 0.12),      // 持续向上缓慢浮动
            r: Math.random() * 1.5 + 0.5,
            a: Math.random() * 0.7 + 0.3,
            twinkle: Math.random() * Math.PI * 2,      // 闪烁相位
          };
        }
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.6 + 0.4,
          a: Math.random() * 0.5 + 0.25,
        };
      });
    };

    const respawn = (p) => {
      if (!isStarup) return;
      // 粒子飘出顶部后，回到屏幕底部任意位置重新向上飘
      p.x = Math.random() * width;
      p.y = height + Math.random() * 40;
      p.vx = (Math.random() - 0.5) * 0.06;
      p.vy = -(Math.random() * 0.35 + 0.12);
      p.r = Math.random() * 1.5 + 0.5;
      p.a = Math.random() * 0.7 + 0.3;
      p.twinkle = Math.random() * Math.PI * 2;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (isStarup) {
          // 星光模式：粒子向上飞，出顶从底部重生
          if (p.y < -20 || p.x < -20 || p.x > width + 20) respawn(p);
          // 轻微星光闪烁
          const tw = 0.65 + 0.35 * Math.sin((p.twinkle += 0.02));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(150, 198, 255, ${p.a * tw})`;   // 浅蓝星光
          ctx.fill();
          // 星芒高光
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.4, p.r * 0.35), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${0.6 * tw})`;
          ctx.fill();
          continue;
        }

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // 鼠标轻微吸引
        const dxm = p.x - mouseX;
        const dym = p.y - mouseY;
        const dm = Math.hypot(dxm, dym);
        if (dm < 140) {
          p.x += (dxm / dm) * 0.4;
          p.y += (dym / dm) * 0.4;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${p.a})`;
        ctx.fill();
      }

      // 默认模式：近邻连线
      if (!isStarup) {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const a = particles[i];
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 130) {
              const alpha = (1 - dist / 130) * 0.22;
              ctx.strokeStyle = `rgba(${accentColor}, ${alpha})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    resize();
    if (reduceMotion) {
      draw();
      cancelAnimationFrame(raf);
    } else {
      draw();
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseout', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onLeave);
    };
  }, [density, color, accentColor, variant]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    />
  );
}
