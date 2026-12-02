"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

const PALETTE_COLORS = [
  "rgba(196, 119, 74, 0.55)", // Burnt Copper
  "rgba(167, 179, 154, 0.48)", // Muted Sage
  "rgba(243, 239, 229, 0.35)", // Warm Ivory
];

export function AmbientLabCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  useEffect(() => {
    if (shouldReduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const isMobile = width < 768;
    const count = isMobile ? 16 : 32;
    const maxDistance = isMobile ? 115 : 155;

    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: (i % 3) * 0.6 + 1.2,
      color: PALETTE_COLORS[i % PALETTE_COLORS.length],
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              i % 4 === 0
                ? `rgba(196, 119, 74, ${alpha})`
                : `rgba(167, 179, 154, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [shouldReduce]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural engineering grid */}
      <div className="bg-lab-grid absolute inset-0 opacity-60" />

      {/* Slowly drifting Deep Olive & Burnt Copper ambient glow fields */}
      <motion.div
        style={shouldReduce ? undefined : { y: orbTopY }}
        animate={
          shouldReduce
            ? undefined
            : {
                x: [0, 32, -16, 0],
                scale: [1, 1.06, 0.98, 1],
              }
        }
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(196,119,74,0.14)_0%,rgba(52,59,50,0.08)_45%,transparent_72%)] blur-3xl"
      />
      <motion.div
        style={shouldReduce ? undefined : { y: orbBottomY }}
        animate={
          shouldReduce
            ? undefined
            : {
                x: [0, -28, 18, 0],
                scale: [1, 0.96, 1.05, 1],
              }
        }
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[38%] -right-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(167,179,154,0.11)_0%,rgba(52,59,50,0.14)_48%,transparent_74%)] blur-3xl"
      />

      {/* Constellation particles & connecting vectors */}
      {!shouldReduce && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-75"
        />
      )}
    </div>
  );
}
