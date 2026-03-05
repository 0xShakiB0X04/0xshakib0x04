import { useEffect, useRef } from 'react';

interface TrailDot {
  x: number;
  y: number;
  alpha: number;
  size: number;
  id: number;
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<TrailDot[]>([]);
  const mouseRef = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number>(0);
  const idRef = useRef(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      // Add a new trail dot
      dotsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        alpha: 0.8,
        size: Math.random() * 3 + 2,
        id: idRef.current++,
      });
      // Keep max 40 dots
      if (dotsRef.current.length > 40) dotsRef.current.shift();
    };

    const onClick = (e: MouseEvent) => {
      // Burst effect on click
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const dist = Math.random() * 30 + 10;
        dotsRef.current.push({
          x: e.clientX + Math.cos(angle) * dist,
          y: e.clientY + Math.sin(angle) * dist,
          alpha: 0.9,
          size: Math.random() * 4 + 2,
          id: idRef.current++,
        });
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('click', onClick);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      dotsRef.current = dotsRef.current.filter((dot) => dot.alpha > 0.02);
      dotsRef.current.forEach((dot, i) => {
        const gradient = ctx.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, dot.size);
        gradient.addColorStop(0, `hsla(148, 100%, 49%, ${dot.alpha})`);
        gradient.addColorStop(1, `hsla(148, 100%, 49%, 0)`);

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Fade out older dots faster at the tail
        dot.alpha -= 0.04 + (1 - i / dotsRef.current.length) * 0.02;
        dot.size *= 0.97;
      });

      // Draw custom cursor ring
      const { x, y } = mouseRef.current;
      if (x > 0) {
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.strokeStyle = 'hsla(148, 100%, 49%, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[200]"
      aria-hidden="true"
    />
  );
}
