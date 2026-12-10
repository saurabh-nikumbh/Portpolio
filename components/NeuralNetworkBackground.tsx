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
    const canvasContext = (() => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const context = canvas.getContext("2d");
      if (!context) return null;
      return { canvas, context };
    })();
    if (!canvasContext) return;
    const canvasElement: HTMLCanvasElement = canvasContext.canvas;
    const contextElement: CanvasRenderingContext2D = canvasContext.context;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const maxDistance = 180;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frameId = 0;
    let lastFrame = 0;
    let networkColor = "#65b9c3";
    const pointer = { x: 0, y: 0, active: false };

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvasElement.width = Math.round(width * ratio);
      canvasElement.height = Math.round(height * ratio);
      canvasElement.style.width = `${width}px`;
      canvasElement.style.height = `${height}px`;
      contextElement.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(150, Math.max(34, Math.round((width * height) / 11000)));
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
      contextElement.clearRect(0, 0, width, height);

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];
        if (!reducedMotion) {
          if (pointer.active) {
            const dx = particle.x - pointer.x;
            const dy = particle.y - pointer.y;
            const distance = Math.hypot(dx, dy) || 1;
            const influence = Math.max(0, 1 - distance / 190);
            particle.vx -= (dx / distance) * influence * 0.0035;
            particle.vy -= (dy / distance) * influence * 0.0035;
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
            contextElement.globalAlpha = (1 - distance / maxDistance) * 0.3;
            contextElement.strokeStyle = networkColor;
            contextElement.lineWidth = 0.65;
            contextElement.beginPath();
            contextElement.moveTo(particle.x, particle.y);
            contextElement.lineTo(other.x, other.y);
            contextElement.stroke();
          }
        }

        contextElement.globalAlpha = 0.72;
        contextElement.fillStyle = networkColor;
        contextElement.beginPath();
        contextElement.arc(particle.x, particle.y, 1.4, 0, Math.PI * 2);
        contextElement.fill();
      }

      contextElement.globalAlpha = 1;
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
      if (reducedMotion) return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    }

    function handlePointerLeave() {
      pointer.active = false;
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
