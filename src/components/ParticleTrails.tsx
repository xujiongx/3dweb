import { useEffect, useRef, useCallback } from 'react';

interface Trail {
  points: { x: number; y: number }[];
  color: string;
  life: number;
}

const COLORS = ['#ff6eb4', '#5cefff', '#b388ff', '#c8ff6e', '#ff9a5c'];
const EDGE_ZONE = 120;
const MAX_TRAILS = 6;
const TRAIL_LENGTH = 40;

export function ParticleTrails() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trailsRef = useRef<Trail[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef(0);
  const colorIndexRef = useRef(0);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }, []);

  useEffect(() => {
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent | TouchEvent) => {
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
      mouseRef.current = { x, y };

      const inEdge = y < EDGE_ZONE || y > window.innerHeight - EDGE_ZONE;
      if (inEdge && frameRef.current % 3 === 0) {
        const existing = trailsRef.current.find((t) => t.life > 0.5);
        if (existing) {
          existing.points.unshift({ x, y });
          if (existing.points.length > TRAIL_LENGTH) existing.points.pop();
        } else if (trailsRef.current.filter((t) => t.life > 0).length < MAX_TRAILS) {
          colorIndexRef.current = (colorIndexRef.current + 1) % COLORS.length;
          trailsRef.current.push({
            points: [{ x, y }],
            color: COLORS[colorIndexRef.current],
            life: 1,
          });
        }
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: true });

    const ctx = canvasRef.current?.getContext('2d');
    let animId: number;

    const draw = () => {
      if (!ctx || !canvasRef.current) return;
      const { width, height } = canvasRef.current;

      ctx.clearRect(0, 0, width, height);

      trailsRef.current = trailsRef.current.filter((t) => t.life > 0.01);

      for (const trail of trailsRef.current) {
        if (trail.points.length < 2) {
          trail.life -= 0.02;
          continue;
        }

        ctx.beginPath();
        ctx.moveTo(trail.points[0].x, trail.points[0].y);

        for (let i = 1; i < trail.points.length; i++) {
          const p = trail.points[i];
          const prev = trail.points[i - 1];
          const cpx = (prev.x + p.x) / 2;
          const cpy = (prev.y + p.y) / 2;
          ctx.quadraticCurveTo(prev.x, prev.y, cpx, cpy);
        }

        const gradient = ctx.createLinearGradient(
          trail.points[0].x,
          trail.points[0].y,
          trail.points[trail.points.length - 1].x,
          trail.points[trail.points.length - 1].y,
        );
        gradient.addColorStop(0, trail.color);
        gradient.addColorStop(1, 'transparent');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.globalAlpha = trail.life * 0.9;
        ctx.shadowBlur = 12;
        ctx.shadowColor = trail.color;
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;

        trail.life -= 0.008;
      }

      frameRef.current++;
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
      cancelAnimationFrame(animId);
    };
  }, [resize]);

  return <canvas ref={canvasRef} className="particle-trails" />;
}
