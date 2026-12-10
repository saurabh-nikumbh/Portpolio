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
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        }

        for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
          const other = particles[otherIndex];
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (distance < maxDistance) {
            context.globalAlpha = (1 - distance / maxDistance) * 0.34;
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

    const themeObserver = new MutationObserver(() => {
      networkColor = getComputedStyle(document.documentElement).getPropertyValue("--network-color").trim() || networkColor;
      draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    resize();
    if (!reducedMotion) frameId = window.requestAnimationFrame(animate);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      themeObserver.disconnect();
    };
  }, []);

  return <canvas className="neural-background" ref={canvasRef} aria-hidden="true" />;
}
