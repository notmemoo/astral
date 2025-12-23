"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
}

interface Connection {
  from: number;
  to: number;
  opacity: number;
}

export default function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let mouseX = 0;
    let mouseY = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Create sparse, elegant stars
    const stars: Star[] = [];
    const starCount = 60; // Much fewer stars for elegance

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.3 + 0.1, // Very subtle
        speed: Math.random() * 0.0003 + 0.0001,
      });
    }

    // Create constellation connections (sparse)
    const connections: Connection[] = [];
    for (let i = 0; i < 8; i++) {
      const from = Math.floor(Math.random() * starCount);
      let to = Math.floor(Math.random() * starCount);
      while (to === from) to = Math.floor(Math.random() * starCount);
      connections.push({ from, to, opacity: 0.05 + Math.random() * 0.05 });
    }

    // Track mouse for subtle interaction
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    let time = 0;

    const animate = () => {
      time += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections first (behind stars)
      connections.forEach((conn) => {
        const starA = stars[conn.from];
        const starB = stars[conn.to];
        
        const gradient = ctx.createLinearGradient(starA.x, starA.y, starB.x, starB.y);
        gradient.addColorStop(0, `rgba(201, 165, 92, ${conn.opacity})`);
        gradient.addColorStop(0.5, `rgba(201, 165, 92, ${conn.opacity * 0.3})`);
        gradient.addColorStop(1, `rgba(201, 165, 92, ${conn.opacity})`);

        ctx.beginPath();
        ctx.moveTo(starA.x, starA.y);
        ctx.lineTo(starB.x, starB.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      // Draw stars
      stars.forEach((star, index) => {
        // Subtle floating motion
        const offsetX = Math.sin(time * star.speed + index) * 20;
        const offsetY = Math.cos(time * star.speed * 0.7 + index) * 15;

        // Subtle mouse interaction - stars slightly move away from cursor
        const dx = star.x - mouseX;
        const dy = star.y - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 200;
        let pushX = 0;
        let pushY = 0;
        
        if (distance < maxDistance) {
          const force = (1 - distance / maxDistance) * 15;
          pushX = (dx / distance) * force;
          pushY = (dy / distance) * force;
        }

        const finalX = star.x + offsetX + pushX;
        const finalY = star.y + offsetY + pushY;

        // Subtle twinkle
        const twinkle = Math.sin(time * 0.02 + index * 0.5) * 0.1 + 0.9;
        const finalOpacity = star.opacity * twinkle;

        // Draw star glow
        const gradient = ctx.createRadialGradient(
          finalX, finalY, 0,
          finalX, finalY, star.size * 4
        );
        gradient.addColorStop(0, `rgba(245, 245, 245, ${finalOpacity})`);
        gradient.addColorStop(0.5, `rgba(201, 165, 92, ${finalOpacity * 0.3})`);
        gradient.addColorStop(1, "transparent");

        ctx.beginPath();
        ctx.arc(finalX, finalY, star.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw star core
        ctx.beginPath();
        ctx.arc(finalX, finalY, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 245, 245, ${finalOpacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none opacity-60"
      aria-hidden="true"
    />
  );
}

