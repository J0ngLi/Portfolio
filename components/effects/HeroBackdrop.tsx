"use client";

import { useEffect, useRef } from "react";

export function HeroBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      a: number;
    }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.round((window.innerWidth * window.innerHeight) / 28000);
      while (particles.length < target) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.8 + 0.4,
          a: Math.random() * 0.45 + 0.08,
        });
      }
      while (particles.length > target) particles.pop();
    };

    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 40);
        grd.addColorStop(0, `rgba(79, 142, 247, ${p.a})`);
        grd.addColorStop(0.5, `rgba(162, 89, 255, ${p.a * 0.35})`);
        grd.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 40, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <div
        className="absolute inset-0 animate-aurora bg-[length:200%_200%]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 20% 40%, rgba(79, 142, 247, 0.22), transparent 55%), radial-gradient(ellipse 70% 50% at 80% 60%, rgba(162, 89, 255, 0.18), transparent 50%), linear-gradient(180deg, #0a0a0f 0%, #0d0d1a 45%, #0a0a0f 100%)",
        }}
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-70"
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-[#0d0d1a]/80" />
    </>
  );
}
