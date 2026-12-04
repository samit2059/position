import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  alphaDir: number;
  vx: number;
  vy: number;
  color: string;
  glow: boolean;
}

const STAR_COLORS = ["#FFFFFF", "#E9D5FF", "#C084FC", "#A855F7"];

export function AmbientStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const starCount = isMobile ? 42 : 95;
    const stars: Star[] = Array.from({ length: starCount }, (_, index) => {
      const isForeground = index % 5 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isForeground
          ? Math.random() * 1.1 + 1.2
          : Math.random() * 0.9 + 0.4,
        alpha: isForeground
          ? Math.random() * 0.35 + 0.45
          : Math.random() * 0.4 + 0.2,
        alphaDir:
          (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 0.004 + 0.0015),
        vx: (Math.random() - 0.5) * (isForeground ? 0.1 : 0.05),
        vy: (Math.random() - 0.5) * (isForeground ? 0.1 : 0.05),
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        glow: isForeground,
      };
    });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.x += star.vx;
          star.y += star.vy;
          star.alpha += star.alphaDir;

          if (star.alpha <= 0.15 || star.alpha >= 0.85) {
            star.alphaDir *= -1;
          }
          if (star.x < 0) star.x = width;
          if (star.x > width) star.x = 0;
          if (star.y < 0) star.y = height;
          if (star.y > height) star.y = 0;
        }

        ctx.globalAlpha = star.alpha;
        if (star.glow) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = star.color;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [isMobile, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
