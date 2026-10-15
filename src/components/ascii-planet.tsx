import { useEffect, useRef } from "react";

export function AsciiPlanet() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let color = getComputedStyle(canvas).color;
    let light = document.documentElement.dataset["theme"] === "light";
    const updateColor = () => {
      color = getComputedStyle(canvas).color;
      light = document.documentElement.dataset["theme"] === "light";
      last = 0;
      if (reduced) draw(performance.now());
    };
    let frame = 0;
    let last = 0;
    const draw = (time: number) => {
      if (time - last > 65 || reduced) {
        last = time;
        ctx.clearRect(0, 0, 600, 440);
        ctx.font = "9px 'Space Mono', monospace";
        ctx.textAlign = "center";
        const angle = reduced ? .7 : time * .00045;
        const points: { x: number; y: number; z: number; char: string }[] = [];
        for (let lat = -.5 * Math.PI; lat < Math.PI / 2; lat += .067) {
          for (let lon = 0; lon < Math.PI * 2; lon += .075) {
            const x = 115 * Math.cos(lat) * Math.cos(lon + angle);
            const z = 115 * Math.cos(lat) * Math.sin(lon + angle);
            const y = 115 * Math.sin(lat);
            const surface = Math.sin(lon * 5 + lat * 7) + Math.cos(lon * 3 - lat * 5);
            if (z > -12) points.push({ x, y, z, char: surface > .6 ? "@" : surface > 0 ? "%" : surface > -.8 ? "+" : "." });
          }
        }
        for (let radius = 155; radius < 225; radius += 5) {
          for (let a = 0; a < 2 * Math.PI; a += .033) {
            const x = radius * Math.cos(a);
            const y = radius * Math.sin(a) * .29;
            const tiltedX = x * .94 - y * .34;
            const tiltedY = x * .34 + y * .94;
            points.push({ x: tiltedX, y: tiltedY, z: Math.sin(a) * 150, char: radius % 10 === 0 ? ":" : "." });
          }
        }
        points.sort((a, b) => a.z - b.z);
        for (const point of points) {
          ctx.fillStyle = color;
          const depth = (point.z + 160) / 440;
          ctx.globalAlpha = light ? Math.min(1, .5 + depth * .65) : .2 + depth;
          ctx.fillText(point.char, 300 + point.x, 225 + point.y);
        }
        ctx.globalAlpha = .65;
        for (let i = 0; i < 24; i++) {
          const x = (i * 137 + 23) % 590;
          const y = (i * 97 + 15) % 430;
          if (Math.hypot(x - 300, y - 220) > 190) ctx.fillText(i % 5 === 0 ? "+" : "·", x, y);
        }
      }
      if (!reduced) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      const width = Math.max(1, Math.round(canvas.getBoundingClientRect().width * window.devicePixelRatio));
      const height = Math.round(width * 440 / 600);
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
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("bh-theme-change", updateColor); };
  }, []);
  return <canvas ref={ref} width={600} height={440} className="ascii-planet text-planet aspect-[600/440]" role="img" aria-label="An animated ringed planet drawn in ASCII characters" />;
}