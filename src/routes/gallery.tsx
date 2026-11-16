import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, PageHeading } from "@/components/site-shell";
import { pageHead } from "@/lib/content";
import rooftop from "@/assets/gallery-rooftop.jpg";
import astronaut from "@/assets/gallery-astronaut.jpg";
import mountains from "@/assets/gallery-mountains.jpg";
import desk from "@/assets/pixel-desk.jpg";

const pieces = [
  { src: rooftop, title: "Rooftop nights", note: "City lights under a lavender sky.", w: 1024, h: 768 },
  { src: astronaut, title: "Drifting by", note: "An astronaut passing a ringed planet.", w: 768, h: 1024 },
  { src: mountains, title: "Summit at dusk", note: "A red flag on the last peak.", w: 1024, h: 768 },
  { src: desk, title: "The desk", note: "Where most of this gets made.", w: 1200, h: 800 },
];

export const Route = createFileRoute("/gallery")({ head: () => pageHead("Gallery", "Pixel-art pictures and little visual experiments by Besnik Haziri."), component: Gallery });

function Gallery() {
  return <SiteShell><PageHeading number="05" title="Gallery" subtitle="Pictures, pixels, and little scenes I like." /><div className="gallery-grid">{pieces.map(p => <figure key={p.title} className="gallery-item"><img src={p.src} alt={p.note} width={p.w} height={p.h} loading="lazy" decoding="async" /><figcaption><strong>{p.title}</strong><span>{p.note}</span></figcaption></figure>)}</div></SiteShell>;
}
