import { useEffect, useRef } from "react";

type GridPoint = { col: number; row: number; x: number; y: number };

function sampleLetterB(): { points: GridPoint[]; cols: number; rows: number } {
  const cols = 26;
  const rows = 19;
  const off = document.createElement("canvas");
  off.width = cols;
  off.height = rows;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { points: [], cols, rows };
  ctx.fillStyle = "#fff";
  ctx.font = `900 ${rows - 2}px "Space Grotesk", "Arial Black", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("B", cols / 2, rows / 2 + 1);
  const data = ctx.getImageData(0, 0, cols, rows).data;
  const raw: { col: number; row: number }[] = [];
  let minCol = cols, maxCol = 0, minRow = rows, maxRow = 0;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if ((data[(row * cols + col) * 4 + 3] ?? 0) > 110) {
        raw.push({ col, row });
        if (col < minCol) minCol = col;
        if (col > maxCol) maxCol = col;
        if (row < minRow) minRow = row;
        if (row > maxRow) maxRow = row;
      }
    }
  }
  const spanCol = Math.max(1, maxCol - minCol);
  const spanRow = Math.max(1, maxRow - minRow);
  const points: GridPoint[] = raw.map(({ col, row }) => ({
    col,
    row,
    x: ((col - minCol) / spanCol - 0.5) * 220,
    y: ((row - minRow) / spanRow - 0.5) * 300,
  }));
  return { points, cols, rows };
}

export function AsciiPlanet() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let color = getComputedStyle(canvas).color;
    let light = document.documentElement.dataset["theme"] === "light";
    let mesh: { points: GridPoint[]; cols: number; rows: number } = { points: [], cols: 0, rows: 0 };
    let meshReady = false;
    let frame = 0;
    let last = 0;
    const buildMesh = () => {
      mesh = sampleLetterB();
      meshReady = mesh.points.length > 0;
      last = 0;
      if (reduced) draw(performance.now());
    };
    buildMesh();
    if (document.fonts?.ready) void document.fonts.ready.then(buildMesh);
    const updateColor = () => {
      color = getComputedStyle(canvas).color;
      light = document.documentElement.dataset["theme"] === "light";
      last = 0;
      if (reduced) draw(performance.now());
    };
    const STEP = 34;
    const LAYERS = [-51, -17, 17, 51];
    const SCALE = 1;
    const FOCAL = 620;
    const TILT = 0.42;
    const draw = (time: number) => {
      if (time - last > 65 || reduced) {
        last = time;
        ctx.clearRect(0, 0, 600, 440);
        if (meshReady) {
          const angle = reduced ? 0.65 : time * 0.00042;
          const cosA = Math.cos(angle);
          const sinA = Math.sin(angle);
          const cosT = Math.cos(TILT);
          const sinT = Math.sin(TILT);
          const projected = new Map<string, { x: number; y: number; z: number }>();
          for (const zLayer of LAYERS) {
            for (const point of mesh.points) {
              const x0 = point.x * SCALE;
              const y0 = point.y * SCALE;
              const x1 = x0 * cosA + zLayer * sinA;
              const z1 = -x0 * sinA + zLayer * cosA;
              const y2 = y0 * cosT - z1 * sinT;
              const z2 = y0 * sinT + z1 * cosT;
              const perspective = FOCAL / (FOCAL + z2);
              projected.set(`${zLayer}:${point.col}:${point.row}`, {
                x: 300 + x1 * perspective,
                y: 222 + y2 * perspective,
                z: z2,
              });
            }
          }
          const segments: { a: { x: number; y: number; z: number }; b: { x: number; y: number; z: number } }[] = [];
          const key = (z: number, col: number, row: number) => `${z}:${col}:${row}`;
          for (const zLayer of LAYERS) {
            for (const point of mesh.points) {
              const a = projected.get(key(zLayer, point.col, point.row));
              if (!a) continue;
              const right = projected.get(key(zLayer, point.col + 1, point.row));
              const down = projected.get(key(zLayer, point.col, point.row + 1));
              if (right) segments.push({ a, b: right });
              if (down) segments.push({ a, b: down });
              if (zLayer !== LAYERS[LAYERS.length - 1]) {
                const next = projected.get(key(zLayer + STEP, point.col, point.row));
                if (next) segments.push({ a, b: next });
              }
            }
          }
          ctx.lineWidth = 1;
          ctx.strokeStyle = color;
          const trace = () => {
            ctx.beginPath();
            for (const segment of segments) {
              ctx.moveTo(segment.a.x, segment.a.y);
              ctx.lineTo(segment.b.x, segment.b.y);
            }
          };
          ctx.save();
          ctx.globalAlpha = light ? 0.35 : 0.4;
          ctx.shadowColor = color;
          ctx.shadowBlur = 16;
          trace();
          ctx.stroke();
          ctx.restore();
          ctx.globalAlpha = light ? 0.85 : 0.95;
          trace();
          ctx.stroke();
          ctx.globalAlpha = 0.6;
          for (let i = 0; i < 22; i++) {
            const x = (i * 137 + 23) % 590;
            const y = (i * 97 + 15) % 430;
            if (Math.hypot(x - 300, y - 222) > 185) ctx.fillRect(x, y, 1.6, 1.6);
          }
          ctx.globalAlpha = 1;
        }
      }
      if (!reduced) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      const width = Math.max(1, Math.round(canvas.getBoundingClientRect().width * window.devicePixelRatio));
      const height = Math.round((width * 440) / 600);
      canvas.width = width;
      canvas.height = height;
      ctx.setTransform(width / 600, 0, 0, height / 440, 0, 0);
      last = 0;
      if (reduced) draw(performance.now());
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    frame = requestAnimationFrame(draw);
    window.addEventListener("bh-theme-change", updateColor);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("bh-theme-change", updateColor);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      width={600}
      height={440}
      className="ascii-planet text-planet aspect-[600/440]"
      role="img"
      aria-label="A rotating wireframe letter B with a soft glow"
    />
  );
}
