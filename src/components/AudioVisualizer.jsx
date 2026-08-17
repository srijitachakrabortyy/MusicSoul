import React, { useEffect, useRef } from 'react';

export default function AudioVisualizer({ isPlaying }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes for ambient music energy
    const particles = Array.from({ length: 35 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.5 + 1,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.4 + 0.1
    }));

    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw floating music particles
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 197, 94, ${p.opacity})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#22c55e';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw background sound waves
      phase += isPlaying ? 0.04 : 0.015;
      const waveHeight = isPlaying ? 45 : 20;

      ctx.beginPath();
      ctx.moveTo(0, height * 0.5);

      for (let x = 0; x < width; x += 10) {
        const y = Math.sin(x * 0.005 + phase) * waveHeight +
                  Math.cos(x * 0.01 - phase * 0.8) * (waveHeight * 0.5) +
                  (height * 0.5);
        ctx.lineTo(x, y);
      }

      ctx.strokeStyle = isPlaying ? 'rgba(34, 197, 94, 0.25)' : 'rgba(34, 197, 94, 0.12)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Second purple ambient wave
      ctx.beginPath();
      ctx.moveTo(0, height * 0.52);

      for (let x = 0; x < width; x += 10) {
        const y = Math.cos(x * 0.006 - phase * 0.7) * (waveHeight * 0.8) +
                  Math.sin(x * 0.012 + phase) * (waveHeight * 0.4) +
                  (height * 0.52);
        ctx.lineTo(x, y);
      }

      ctx.strokeStyle = 'rgba(168, 85, 247, 0.15)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
}
