import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import companion from "@/assets/claude-companion.png.asset.json";

function Animal({ kind }: { kind: "cat" | "dog" }) {
  return <svg viewBox="0 0 32 28" aria-hidden="true" className={`pet-animal pet-${kind}`} shapeRendering="crispEdges">
    <g className="pet-tail"><path d={kind === "cat" ? "M4 18H1V9H4V15H8V18Z" : "M5 18H2V13H5V15H9V18Z"} className="pet-fur" /></g>
    <path d="M6 13H23V23H6Z M18 6H29V18H18Z" className="pet-fur" />
    {kind === "cat" ? <><path d="M18 6V1H21V4H24V6Z M25 6V2H29V8Z" className="pet-fur" /><path d="M19 3H21V6H19Z M26 4H28V7H26Z" className="pet-ear" /></> : <><path d="M17 6H21V16H17Z M26 6H30V15H26Z" className="pet-ear" /><path d="M24 13H31V18H24Z" className="pet-cream" /></>}
    <path d="M21 9H23V12H21Z M27 9H29V12H27Z" className="pet-ink" />
    <path d="M25 14H27V16H25Z" className="pet-ink" />
    <path d="M13 17H19V22H13Z" className="pet-cream" />
    <g className="pet-legs"><path d="M7 21H11V27H7Z M19 21H23V27H19Z" className="pet-fur" /></g>
    <g className="pet-legs-back"><path d="M11 21H14V26H11Z M22 21H25V26H22Z" className="pet-ear" /></g>
  </svg>;
}

function LittlePet({ kind }: { kind: "rabbit" | "frog" | "duck" }) {
  return <svg viewBox="0 0 32 28" aria-hidden="true" className={`pet-animal pet-${kind}`} shapeRendering="crispEdges">
    {kind === "rabbit" ? <><path className="pet-fur" d="M9 13H26V24H9Z M17 7H29V19H17Z M18 0H22V9H18Z M25 0H29V9H25Z M4 18H10V24H4Z" /><path className="pet-ear" d="M19 2H21V7H19Z M26 2H28V7H26Z" /><path className="pet-ink" d="M24 11H26V14H24Z M28 16H30V18H28Z" /></> : kind === "frog" ? <><path className="pet-fur" d="M5 11H28V23H5Z M8 5H14V13H8Z M21 5H27V13H21Z" /><path className="pet-cream" d="M9 7H13V11H9Z M22 7H26V11H22Z M12 16H24V22H12Z" /><path className="pet-ink" d="M11 8H13V10H11Z M24 8H26V10H24Z M17 17H24V19H17Z" /></> : <><path className="pet-fur" d="M5 14H25V24H5Z M18 5H28V18H18Z M2 12H7V18H2Z" /><path className="pet-ear" d="M27 12H32V16H27Z" /><path className="pet-cream" d="M10 17H19V22H10Z" /><path className="pet-ink" d="M24 8H26V11H24Z" /></>}
    <g className="pet-legs"><path className="pet-ear" d="M8 23H13V27H8Z M22 23H27V27H22Z" /></g>
  </svg>;
}

const pets = ["Claude companion", "Pixel cat", "Pixel dog", "Pixel rabbit", "Pixel frog", "Pixel duck", "Pixel kitten"];

export function PixelPets() {
  const lane = useRef<HTMLDivElement>(null);
  const walkers = useRef<Array<HTMLDivElement | null>>([]);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [greeting, setGreeting] = useState<number | null>(null);
  const greetingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const roaming = useRef(pets.map((_, index) => ({ x: 0, y: 0, dx: index % 2 ? -1 : 1, dy: index % 3 ? 1 : -1, ready: false })));
  const drag = useRef<{ index: number; ox: number; oy: number; moved: boolean } | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => { preference.removeEventListener("change", update); clearTimeout(greetingTimer.current); };
  }, []);

  useEffect(() => {
    const container = lane.current;
    if (!container) return;
    let frame = 0;
    let last = 0;
    let obstacles: DOMRect[] = [];
    let measured = 0;
    const selector = "main a, main button, main h1, main h2, main h3, main p, main li, main canvas, main img, main input, main textarea, main label, main .eyebrow, main .project-card, main .gallery-item, main .blog-entry, main .post-row, main .game-button, header a, header button, header nav, header .heritage-mark, footer, .personal-strip";
    const measure = () => {
      const box = container.getBoundingClientRect();
      obstacles = Array.from(document.querySelectorAll(selector)).map(node => {
        const r = node.getBoundingClientRect();
        return new DOMRect(r.left - box.left - 6, r.top - box.top - 6, r.width + 12, r.height + 12);
      }).filter(r => r.width > 12 && r.height > 12 && r.bottom > 0 && r.top < box.height);
    };
    const blocked = (x: number, y: number) => obstacles.some(r => x < r.right && x + 36 > r.left && y < r.bottom && y + 32 > r.top);
    const onScroll = () => { measured = 0; };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const draw = (time: number) => {
      const delta = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      if (time - measured > 1500) { measure(); measured = time; }
      const edge = Math.max(0, container.clientWidth - 36);
      const floor = Math.max(0, container.clientHeight - 32);
      walkers.current.forEach((element, index) => {
        if (!element) return;
        const pet = roaming.current[index];
        if (!pet) return;
        if (drag.current?.index === index) { element.style.transform = `translate(${pet.x}px, ${pet.y}px)`; return; }
        if (!pet.ready || blocked(pet.x, pet.y)) {
          let found = false;
          for (let attempt = 0; attempt < 60 && !found; attempt++) {
            const x = Math.random() * edge, y = Math.random() * floor;
            if (!blocked(x, y)) { pet.x = x; pet.y = y; found = true; }
          }
          pet.ready = true;
          element.style.opacity = found ? "1" : "0";
          element.style.pointerEvents = found ? "" : "none";
        }
        if (!paused && !reduced) {
          const p = pet as typeof pet & { stuck?: number; turn?: number };
          const speed = 46 + index * 4;
          p.turn = (p.turn ?? 0) - delta;
          if (p.turn <= 0) {
            const angle = Math.random() * Math.PI * 2;
            pet.dx = Math.cos(angle); pet.dy = Math.sin(angle);
            p.turn = 2 + Math.random() * 3;
          }
          const nx = pet.x + pet.dx * speed * delta;
          const ny = pet.y + pet.dy * speed * delta;
          if (!blocked(nx, ny)) { pet.x = nx; pet.y = ny; p.stuck = 0; }
          else {
            let moved = false;
            for (let attempt = 0; attempt < 8 && !moved; attempt++) {
              const angle = Math.random() * Math.PI * 2;
              const tx = pet.x + Math.cos(angle) * speed * delta, ty = pet.y + Math.sin(angle) * speed * delta;
              if (!blocked(tx, ty)) { pet.dx = Math.cos(angle); pet.dy = Math.sin(angle); pet.x = tx; pet.y = ty; moved = true; }
            }
            p.stuck = moved ? 0 : (p.stuck ?? 0) + 1;
            if ((p.stuck ?? 0) > 20) {
              for (let attempt = 0; attempt < 60; attempt++) {
                const x = Math.random() * edge, y = Math.random() * floor;
                if (!blocked(x, y)) { pet.x = x; pet.y = y; break; }
              }
              p.stuck = 0;
            }
          }
        }
        if (pet.x >= edge) pet.dx = -Math.abs(pet.dx);
        if (pet.x <= 0) pet.dx = Math.abs(pet.dx);
        if (pet.y >= floor) pet.dy = -Math.abs(pet.dy);
        if (pet.y <= 0) pet.dy = Math.abs(pet.dy);
        pet.x = Math.max(0, Math.min(edge, pet.x));
        pet.y = Math.max(0, Math.min(floor, pet.y));
        element.style.transform = `translate(${pet.x}px, ${pet.y}px)`;
        element.dataset["direction"] = pet.dx > 0 ? "right" : "left";
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [paused, reduced]);

  function greet(index: number) {
    clearTimeout(greetingTimer.current);
    setGreeting(index);
    greetingTimer.current = setTimeout(() => setGreeting(null), 1400);
  }

  return <aside className={`pixel-pets${paused || reduced ? " pets-still" : ""}`} aria-label="Pixel pets">
    <div className="pet-lane" ref={lane}>{pets.map((name, index) => <div className="pet-walker" key={name} ref={element => { walkers.current[index] = element; }}>
      {greeting === index && <span className="pet-greeting" aria-live="polite">{["hey!", "meow ♡", "woof!", "♡", "ribbit!", "quack!", "mew!"][index]}</span>}
      <Button variant="ghost" className={`pet-button${greeting === index ? " pet-happy" : ""}`} aria-label={`Pet ${name}`} title={`Drag or pet ${name}`} onPointerDown={event => { const pet = roaming.current[index]; const box = lane.current?.getBoundingClientRect(); if (!pet || !box) return; event.currentTarget.setPointerCapture(event.pointerId); drag.current = { index, ox: event.clientX - box.left - pet.x, oy: event.clientY - box.top - pet.y, moved: false }; }}
        onPointerMove={event => { const d = drag.current; const pet = roaming.current[index]; const box = lane.current?.getBoundingClientRect(); if (!d || d.index !== index || !pet || !box) return; d.moved = true; pet.x = Math.max(0, Math.min(box.width - 36, event.clientX - box.left - d.ox)); pet.y = Math.max(0, Math.min(box.height - 32, event.clientY - box.top - d.oy)); const el = walkers.current[index]; if (el) el.style.transform = `translate(${pet.x}px, ${pet.y}px)`; }}
        onPointerUp={() => { const d = drag.current; drag.current = null; if (d && !d.moved) greet(index); }}
        onPointerCancel={() => { drag.current = null; }} onClick={event => { if (event.detail === 0) greet(index); }}>
        <span className="pet-sprite">{index === 0 ? <img src={companion.url} alt="" width={69} height={49} draggable={false} /> : index === 3 || index === 4 || index === 5 ? <LittlePet kind={index === 3 ? "rabbit" : index === 4 ? "frog" : "duck"} /> : <Animal kind={index === 2 ? "dog" : "cat"} />}</span>
      </Button>
    </div>)}</div>
    <Button variant="ghost" size="icon" className="pet-motion-toggle" aria-label={paused ? "Let pets wander" : "Pause pets"} title={paused ? "Let pets wander" : "Pause pets"} aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play /> : <Pause />}</Button>
  </aside>;
}