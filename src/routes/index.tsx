import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell, GameNavigation } from "@/components/site-shell";
import { AsciiPlanet } from "@/components/ascii-planet";
import { PostList } from "@/components/post-list";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/")({ head: () => pageHead("Home", "A little corner of the internet. Thoughts, projects, and experiments by Besnik Haziri."), component: Index });
function Index() {
 return <SiteShell home><section className="home-hero"><div className="hero-copy"><div className="eyebrow"><span className="status-dot" /> A LITTLE CORNER OF THE INTERNET</div><h1>hey, i'm<span>besnik<span className="text-primary inline!">.</span></span></h1><p>I make things for the web, get lost in the details,<br className="hidden md:block" /> and write about it sometimes.<br /><em>Welcome to my personal space.</em></p><div className="hero-signature"><span /> building, learning, figuring it out.</div></div><div className="planet-scene"><AsciiPlanet /><div className="planet-caption">SOMEWHERE IN MY OWN ORBIT</div></div></section><GameNavigation /><section className="latest-section"><div className="section-heading"><h2>Latest transmissions <span>/ from the blog</span></h2><Link to="/blog" className="text-link">All posts <ArrowRight size={14} /></Link></div><PostList limit={2} /></section></SiteShell>;
}
