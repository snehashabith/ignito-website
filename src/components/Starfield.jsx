import { useEffect, useRef } from "react";

// Full-viewport ambient canvas: twinkling starfield with slow parallax
// drift toward the mouse, plus occasional shooting stars.
export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let shooting = [];
    let w, h;
    let mouse = { x: 0, y: 0 };

    const init = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.floor((w * h) / 6500);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        speed: Math.random() * 0.4 + 0.1,
        phase: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.6 + 0.2,
      }));
    };
    init();
    window.addEventListener("resize", init);

    const onMove = (e) => {
      mouse.x = (e.clientX / w - 0.5) * 2;
      mouse.y = (e.clientY / h - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);

    let frame = 0;
    let raf;
    const loop = () => {
      frame++;
      ctx.clearRect(0, 0, w, h);

      stars.forEach((s) => {
        const twinkle = 0.5 + 0.5 * Math.sin(frame * 0.02 * s.speed + s.phase);
        const ox = mouse.x * s.depth * 12;
        const oy = mouse.y * s.depth * 12;
        ctx.beginPath();
        ctx.arc(s.x + ox, s.y + oy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230, 230, 255, ${twinkle * 0.8})`;
        ctx.fill();
      });

      if (Math.random() < 0.01 && shooting.length < 3) {
        shooting.push({
          x: Math.random() * w * 0.6 + w * 0.2,
          y: Math.random() * h * 0.3,
          len: Math.random() * 90 + 60,
          speed: Math.random() * 9 + 8,
          angle: Math.PI / 4 + Math.random() * 0.3,
          life: 1,
        });
      }
      shooting.forEach((s) => {
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.life -= 0.02;
        const grad = ctx.createLinearGradient(
          s.x, s.y,
          s.x - Math.cos(s.angle) * s.len,
          s.y - Math.sin(s.angle) * s.len
        );
        grad.addColorStop(0, `rgba(255,255,255,${Math.max(s.life, 0)})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - Math.cos(s.angle) * s.len, s.y - Math.sin(s.angle) * s.len);
        ctx.stroke();
      });
      shooting = shooting.filter((s) => s.life > 0 && s.y < h + 50);

      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener("resize", init);
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
