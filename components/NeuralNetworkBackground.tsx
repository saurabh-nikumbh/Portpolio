"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

export default function NeuralNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const maxDistance = 150;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frameId = 0;
    let lastFrame = 0;
    let networkColor = "#65b9c3";
    const pointer = { x: 0, y: 0, active: false };

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context?.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(80, Math.max(30, Math.round((width * height) / 23000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24
      }));
      networkColor = getComputedStyle(document.documentElement).getPropertyValue("--network-color").trim() || networkColor;
      draw();
    }

    function draw() {
      if (!context) return;
      context.clearRect(0, 0, width, height);

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];
        if (!reducedMotion) {
          if (pointer.active) {
            const dx = particle.x - pointer.x;
            const dy = particle.y - pointer.y;
            const distance = Math.hypot(dx, dy) || 1;
            const influence = Math.max(0, 1 - distance / 190);
            particle.vx += (dx / distance) * influence * 0.006;
            particle.vy += (dy / distance) * influence * 0.006;
          }
          particle.vx *= 0.999;
          particle.vy *= 0.999;
          particle.vx = Math.max(-0.4, Math.min(0.4, particle.vx));
          particle.vy = Math.max(-0.4, Math.min(0.4, particle.vy));
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        }

        for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
          const other = particles[otherIndex];
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (distance < maxDistance) {
            const midpointX = (particle.x + other.x) / 2;
            const midpointY = (particle.y + other.y) / 2;
            const pointerDistance = pointer.active ? Math.hypot(midpointX - pointer.x, midpointY - pointer.y) : Infinity;
            const highlight = pointerDistance < 190 ? (1 - pointerDistance / 190) * 0.3 : 0;
            context.globalAlpha = Math.min(0.65, (1 - distance / maxDistance) * 0.34 + highlight);
            context.strokeStyle = networkColor;
            context.lineWidth = 0.8;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }

        context.globalAlpha = 0.65;
        context.fillStyle = networkColor;
        context.beginPath();
        context.arc(particle.x, particle.y, 1.5, 0, Math.PI * 2);
        context.fill();
      }

      if (pointer.active) {
        const radius = 220;
        const darkness = document.documentElement.dataset.theme === "light" ? 0.5 : 0.6;
        const shade = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, radius);
        shade.addColorStop(0, `rgba(5, 10, 22, ${darkness})`);
        shade.addColorStop(0.55, `rgba(5, 10, 22, ${darkness * 0.52})`);
        shade.addColorStop(1, "rgba(5, 10, 22, 0)");
        context.fillStyle = shade;
        context.fillRect(pointer.x - radius, pointer.y - radius, radius * 2, radius * 2);

        context.globalAlpha = 0.7;
        context.strokeStyle = networkColor;
        context.lineWidth = 1;
        context.beginPath();
        context.arc(pointer.x, pointer.y, 8, 0, Math.PI * 2);
        context.stroke();
      }

      context.globalAlpha = 1;
    }

    function animate(time: number) {
      if (time - lastFrame >= 32) {
        lastFrame = time;
        draw();
      }
      frameId = window.requestAnimationFrame(animate);
    }

    function handleVisibilityChange() {
      window.cancelAnimationFrame(frameId);
      if (!document.hidden && !reducedMotion) {
        frameId = window.requestAnimationFrame(animate);
      }
    }

    function handlePointerMove(event: PointerEvent) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      if (reducedMotion) draw();
    }

    function handlePointerLeave() {
      pointer.active = false;
      if (reducedMotion) draw();
    }

    const themeObserver = new MutationObserver(() => {
      networkColor = getComputedStyle(document.documentElement).getPropertyValue("--network-color").trim() || networkColor;
      draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    resize();
    if (!reducedMotion) frameId = window.requestAnimationFrame(animate);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      themeObserver.disconnect();
    };
  }, []);

  return <canvas className="neural-background" ref={canvasRef} aria-hidden="true" />;
}
