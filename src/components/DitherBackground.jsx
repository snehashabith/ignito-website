import { useEffect, useRef } from "react";

// Renders a low-res canvas at a fraction of the viewport size, applies a
// classic 4x4 Bayer ordered-dither threshold to a drifting noise field, then
// scales it up with pixelated image-rendering. This produces the chunky
// halftone/dot texture visible in the reference moodboard rather than a
// smooth gradient — the "rustic" analog-signal look.
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export default function DitherBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const SCALE = 6; // css px per dither cell
    let cols, rows, imgData;

    const init = () => {
      cols = Math.ceil(window.innerWidth / SCALE);
      rows = Math.ceil(window.innerHeight / SCALE);
      canvas.width = cols;
      canvas.height = rows;
      canvas.style.width = "100vw";
      canvas.style.height = "100vh";
      imgData = ctx.createImageData(cols, rows);
    };
    init();
    window.addEventListener("resize", init);

    let t = 0;
    let raf;
    const magenta = [224, 163, 149];
    const cyan = [111, 232, 201];
    const bg = [7, 11, 8];

    const loop = () => {
      t += 0.006;
      const data = imgData.data;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          // drifting low-frequency noise field
          const n =
            0.5 +
            0.5 *
              Math.sin(x * 0.06 + t * 2 + Math.sin(y * 0.08 - t)) *
              Math.cos(y * 0.05 - t * 1.3);
          const threshold = (BAYER[y % 4][x % 4] + 0.5) / 16;
          const lit = n > threshold * 0.9;

          const idx = (y * cols + x) * 4;
          if (!lit) {
            data[idx] = bg[0];
            data[idx + 1] = bg[1];
            data[idx + 2] = bg[2];
            data[idx + 3] = 0;
          } else {
            const mix = 0.5 + 0.5 * Math.sin(x * 0.03 + y * 0.03 + t);
            data[idx] = magenta[0] * mix + cyan[0] * (1 - mix);
            data[idx + 1] = magenta[1] * mix + cyan[1] * (1 - mix);
            data[idx + 2] = magenta[2] * mix + cyan[2] * (1 - mix);
            data[idx + 3] = 70; // faint — this is a texture, not a graphic
          }
        }
      }
      ctx.putImageData(imgData, 0, 0);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener("resize", init);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[1] pointer-events-none opacity-70"
      style={{ imageRendering: "pixelated" }}
      aria-hidden
    />
  );
}
