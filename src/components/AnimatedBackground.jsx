import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let W, H;

    // Particles
    const PARTICLE_COUNT = 60;
    const particles = [];

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }

    function initParticles() {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          r: Math.random() * 1.5 + 0.5,
          alpha: Math.random() * 0.5 + 0.2,
        });
      }
    }

    function drawParticles() {
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,200,1,${p.alpha})`;
        ctx.fill();
      });
    }

    function drawConnections() {
      const MAX_DIST = 130;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255,200,1,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
    }

    // Orb state
    const orbs = [
      { x: 0.2, y: 0.3, vx: 0.0003, vy: 0.0002, color: '255,200,1', size: 0.45 },
      { x: 0.8, y: 0.7, vx: -0.0002, vy: 0.0003, color: '255,153,50', size: 0.4 },
      { x: 0.5, y: 0.1, vx: 0.0001, vy: 0.0004, color: '17,76,90', size: 0.5 },
    ];

    function drawOrbs() {
      orbs.forEach(o => {
        o.x += o.vx;
        o.y += o.vy;
        if (o.x < 0 || o.x > 1) o.vx *= -1;
        if (o.y < 0 || o.y > 1) o.vy *= -1;

        const grd = ctx.createRadialGradient(
          o.x * W, o.y * H, 0,
          o.x * W, o.y * H, o.size * Math.min(W, H)
        );
        grd.addColorStop(0, `rgba(${o.color},0.07)`);
        grd.addColorStop(1, `rgba(${o.color},0)`);
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);
      });
    }

    // Scan line state
    let scanY = 0;

    function drawScanLine() {
      scanY += 0.4;
      if (scanY > H) scanY = 0;
      const grad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      grad.addColorStop(0, 'rgba(255,200,1,0)');
      grad.addColorStop(0.5, 'rgba(255,200,1,0.03)');
      grad.addColorStop(1, 'rgba(255,200,1,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 40, W, 80);
    }

    function loop() {
      ctx.clearRect(0, 0, W, H);
      drawOrbs();
      drawConnections();
      drawParticles();
      drawScanLine();
      animId = requestAnimationFrame(loop);
    }

    resize();
    initParticles();
    loop();

    window.addEventListener('resize', () => { resize(); initParticles(); });
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
