import { useEffect, useRef, useState } from "react";

const RAMP = " .:-=+*#%@";

// Draws a stylised lily-like bloom onto an offscreen canvas with a
// magenta/cyan/white duotone gradient (echoing the reference glitch-floral
// image), samples it on a character grid, and renders the result as
// colored monospace ASCII — then lets a few cells "glitch" over time like
// dropped scanlines on a damaged signal.
export default function AsciiBloom({ cols = 74, rows = 40, variant = "bloom", className = "" }) {
  const [cells, setCells] = useState(null);
  const baseCells = useRef(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const W = cols * 4;
    const H = rows * 4;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#070B08";
    ctx.fillRect(0, 0, W, H);

    const cx = W / 2;
    const cy = H / 2;

    if (variant === "planet") {
      const r = Math.min(W, H) * 0.34;
      const sphere = ctx.createRadialGradient(
        cx - r * 0.4, cy - r * 0.4, r * 0.2,
        cx, cy, r
      );
      sphere.addColorStop(0, "rgba(255,255,255,0.9)");
      sphere.addColorStop(0.35, "rgba(111,232,201,0.85)");
      sphere.addColorStop(0.75, "rgba(91,94,134,0.9)");
      sphere.addColorStop(1, "rgba(7,11,8,0.95)");
      ctx.fillStyle = sphere;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.22);
      ctx.scale(1, 0.28);
      ctx.strokeStyle = "rgba(224,163,149,0.75)";
      ctx.lineWidth = H * 0.045;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else {
      const petals = 7;
      for (let p = 0; p < petals; p++) {
        const angle = (p / petals) * Math.PI * 2;
        const len = Math.min(W, H) * 0.42;
        const ex = cx + Math.cos(angle) * len;
        const ey = cy + Math.sin(angle) * len * 0.9;

        const grad = ctx.createLinearGradient(cx, cy, ex, ey);
        grad.addColorStop(0, "rgba(111,232,201,0.9)");
        grad.addColorStop(0.55, "rgba(224,163,149,0.85)");
        grad.addColorStop(1, "rgba(255,255,255,0.15)");

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.scale(1, 0.55);
        ctx.beginPath();
        ctx.ellipse(len * 0.55, 0, len * 0.55, len * 0.24, 0, 0, Math.PI * 2);
        ctx.restore();
        ctx.fillStyle = grad;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(len * 0.55, 0, len * 0.55, len * 0.22, 0, 0, Math.PI * 2);
        ctx.restore();
        ctx.fill();
      }

      // bright core
      const core = ctx.createRadialGradient(cx, cy, 2, cx, cy, W * 0.09);
      core.addColorStop(0, "rgba(255,255,255,0.95)");
      core.addColorStop(1, "rgba(169,194,94,0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, W * 0.09, 0, Math.PI * 2);
      ctx.fill();
    }

    const { data } = ctx.getImageData(0, 0, W, H);
    const cellW = W / cols;
    const cellH = H / rows;
    const grid = [];

    for (let r = 0; r < rows; r++) {
      const row = [];
      for (let c = 0; c < cols; c++) {
        const px = Math.floor(c * cellW + cellW / 2);
        const py = Math.floor(r * cellH + cellH / 2);
        const idx = (py * W + px) * 4;
        const rr = data[idx];
        const gg = data[idx + 1];
        const bb = data[idx + 2];
        const lum = (rr * 0.299 + gg * 0.587 + bb * 0.114) / 255;
        const char = RAMP[Math.min(RAMP.length - 1, Math.floor(lum * RAMP.length))];
        row.push({ char, color: `rgb(${rr},${gg},${bb})` });
      }
      grid.push(row);
    }
    baseCells.current = grid;
    setCells(grid);
  }, [cols, rows, variant]);

  // occasional signal-glitch: scramble a handful of cells briefly
  useEffect(() => {
    if (!cells) return;
    const id = setInterval(() => {
      const grid = baseCells.current.map((row) => row.slice());
      const glitches = 10 + Math.floor(Math.random() * 18);
      for (let i = 0; i < glitches; i++) {
        const r = Math.floor(Math.random() * grid.length);
        const c = Math.floor(Math.random() * grid[0].length);
        grid[r][c] = {
          char: RAMP[Math.floor(Math.random() * RAMP.length)],
          color: Math.random() > 0.5 ? "#E0A395" : "#6FE8C9",
        };
      }
      setCells(grid);
    }, 220);
    return () => clearInterval(id);
  }, [cells]);

  if (!cells) return <div className={`h-64 ${className}`} />;

  return (
    <pre className={`ascii-block select-none ${className}`} aria-hidden>
      {cells.map((row, r) => (
        <div key={r}>
          {row.map((cell, c) => (
            <span key={c} style={{ color: cell.color }}>
              {cell.char}
            </span>
          ))}
        </div>
      ))}
    </pre>
  );
}
