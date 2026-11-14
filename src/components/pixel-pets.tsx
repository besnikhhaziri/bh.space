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

const pets = ["Claude companion", "Pixel cat", "Pixel dog"];

export function PixelPets() {
  const lane = useRef<HTMLDivElement>(null);
  const walkers = useRef<Array<HTMLDivElement | null>>([]);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [greeting, setGreeting] = useState<number | null>(null);
  const greetingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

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
    const positions = [0.12, 0.48, 0.78].map(part => part * Math.max(0, container.clientWidth - 64));
    const directions = [1, -1, 1];
    const speeds = [23, 32, 27];
    const draw = (time: number) => {
      const delta = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      const edge = Math.max(0, container.clientWidth - (container.clientWidth < 500 ? 48 : 64));
      walkers.current.forEach((element, index) => {
        if (!element) return;
        let position = positions[index];
        let direction = directions[index];
        const speed = speeds[index];
        if (position === undefined || direction === undefined || speed === undefined) return;
        if (!paused && !reduced) position += direction * speed * delta;
        if (position >= edge) direction = -1;
        if (position <= 0) direction = 1;
        position = Math.max(0, Math.min(edge, position));
        positions[index] = position;
        directions[index] = direction;
        element.style.transform = `translateX(${position}px)`;
        element.dataset["direction"] = direction === 1 ? "right" : "left";
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [paused, reduced]);

  function greet(index: number) {
    clearTimeout(greetingTimer.current);
    setGreeting(index);
    greetingTimer.current = setTimeout(() => setGreeting(null), 1400);
  }

  return <aside className={`pixel-pets${paused || reduced ? " pets-still" : ""}`} aria-label="Pixel pets">
    <div className="pet-lane" ref={lane}>{pets.map((name, index) => <div className="pet-walker" key={name} ref={element => { walkers.current[index] = element; }}>
      {greeting === index && <span className="pet-greeting" aria-live="polite">{index === 0 ? "hey!" : index === 1 ? "meow ♡" : "woof!"}</span>}
      <Button variant="ghost" className={`pet-button${greeting === index ? " pet-happy" : ""}`} aria-label={`Pet ${name}`} title={`Pet ${name}`} onClick={() => greet(index)}>
        <span className="pet-sprite">{index === 0 ? <img src={companion.url} alt="" width={69} height={49} draggable={false} /> : <Animal kind={index === 1 ? "cat" : "dog"} />}</span>
      </Button>
    </div>)}</div>
    <Button variant="ghost" size="icon" className="pet-motion-toggle" aria-label={paused ? "Let pets wander" : "Pause pets"} title={paused ? "Let pets wander" : "Pause pets"} aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play /> : <Pause />}</Button>
  </aside>;
}