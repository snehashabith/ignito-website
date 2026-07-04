import { useEffect, useRef } from "react";

// A comet-style custom cursor: a bright core, a lagging ring, and a fading
// particle trail. Expands into a targeting reticle over interactive elements.
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRef = useRef([]);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let ring_pos = { ...mouse };
    let hovering = false;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      mouse = { x: e.clientX, y: e.clientY };
      dot.style.transform = `translate(${mouse.x - 3}px, ${mouse.y - 3}px)`;
      trailRef.current.push({ x: mouse.x, y: mouse.y, life: 1 });
      if (trailRef.current.length > 24) trailRef.current.shift();

      const target = e.target;
      const interactive = target.closest?.(
        "a, button, [data-cursor='link'], input, textarea"
      );
      hovering = !!interactive;
      ring.classList.toggle("scale-[2.2]", hovering);
      ring.classList.toggle("border-magenta", hovering);
      ring.classList.toggle("border-cyan", !hovering);
    };
    window.addEventListener("mousemove", onMove);

    let raf;
    const loop = () => {
      ring_pos.x += (mouse.x - ring_pos.x) * 0.16;
      ring_pos.y += (mouse.y - ring_pos.y) * 0.16;
      ring.style.transform = `translate(${ring_pos.x - 16}px, ${ring_pos.y - 16}px)`;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      trailRef.current.forEach((p, i) => {
        p.life -= 0.045;
        const r = Math.max(p.life * 3.4, 0);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        const hue = hovering ? "224,163,149" : "111,232,201";
        ctx.fillStyle = `rgba(${hue}, ${Math.max(p.life, 0) * 0.55})`;
        ctx.fill();
      });
      trailRef.current = trailRef.current.filter((p) => p.life > 0);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ignito-cursor hidden md:block">
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998]"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-[6px] h-[6px] rounded-full bg-white pointer-events-none z-[9999] mix-blend-difference"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-cyan pointer-events-none z-[9999] transition-transform duration-200 ease-out mix-blend-difference"
      />
    </div>
  );
}
