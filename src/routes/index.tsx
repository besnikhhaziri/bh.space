import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell, GameNavigation } from "@/components/site-shell";
import { FunctionArtwork } from "@/components/identity-artwork";
import { AsciiPlanet } from "@/components/ascii-planet";
import { PostList } from "@/components/post-list";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/")({ head: () => pageHead("Home", "Besnik Haziri’s personal website: writing, projects, and an orbit of his own."), component: Index });
function Index() {
 return <SiteShell home><section className="home-hero"><div className="hero-copy"><div className="eyebrow">BESNIK HAZIRI / ONLINE</div><div className="greeting-row"><h1>hey, i'm<span>besnik<span className="text-primary inline!">.</span></span></h1><FunctionArtwork /></div><p>A place for what I’m working on,<br className="hidden md:block" /> and what’s on my mind.<br /><em>Glad you found your way here.</em></p><div className="hero-signature"><span /> not a feed. just me.</div></div><div className="planet-scene"><AsciiPlanet /><div className="planet-caption">ONE PLANET. MY OWN ORBIT.</div></div></section><GameNavigation /><section className="latest-section"><div className="section-heading"><h2>Recent notes <span>/ from the blog</span></h2><Link to="/blog" className="text-link">All posts <ArrowRight size={14} /></Link></div><PostList limit={2} /></section></SiteShell>;
}
