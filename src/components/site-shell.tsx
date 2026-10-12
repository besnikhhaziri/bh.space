import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Command, Volume2, VolumeX } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

export const navigation = [ { to: "/", label: "Home", number: "01" }, { to: "/blog", label: "Blog", number: "02" }, { to: "/about", label: "About me", number: "03" }, { to: "/projects", label: "Projects", number: "04" }, { to: "/contact", label: "Contact", number: "05" } ] as const;

export function SiteShell({ children, home = false }: { children: ReactNode; home?: boolean }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [sound, setSound] = useState(false);
  function play() {
    if (!sound) return;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine"; oscillator.frequency.setValueAtTime(650, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(350, context.currentTime + .08);
    gain.gain.setValueAtTime(.035, context.currentTime); gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .1);
    oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + .1);
    oscillator.onended = () => { void context.close(); };
  }
  return <div className="site-wrap">
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="Besnik Haziri home"><span className="text-primary">✳</span> bh<span className="text-muted-foreground">.space</span></Link>
      <nav className="header-nav" aria-label="Main navigation">{navigation.map(item => <Link key={item.to} to={item.to} onClick={play} className={pathname === item.to || (item.to === "/blog" && pathname.startsWith("/blog/")) ? "active" : ""}><span className="nav-slash">/</span>{item.label.toLowerCase()}</Link>)}</nav>
      <Button variant="ghost" size="icon" className="sound-button text-muted-foreground" onClick={() => setSound(!sound)} aria-label={sound ? "Mute sound" : "Enable sound"} title={sound ? "Mute sound" : "Enable sound"}>{sound ? <Volume2 /> : <VolumeX />}</Button>
    </header>
    <main key={pathname} className={home ? "page-enter" : "inner-page page-enter"}>{children}</main>
    <footer className="site-footer"><span>© 2026 Besnik Haziri</span><span className="footer-note">Made with curiosity <span className="text-primary">✳</span></span><Link to="/contact" className="footer-link">Say hello <ArrowUpRight size={13} /></Link></footer>
  </div>;
}

export function GameNavigation() {
  return <nav className="game-nav" aria-label="Explore">{navigation.map((item) => <Button asChild variant="game" key={item.to}><Link to={item.to}><span className="game-number">{item.number}</span><span>{item.label}</span><ArrowUpRight className="game-arrow" /></Link></Button>)}</nav>;
}

export function PageHeading({ number, title, subtitle }: { number: string; title: string; subtitle: string }) {
  return <div className="page-heading"><div className="eyebrow"><Command size={12} /> {number} / THE PERSONAL SPACE</div><h1>{title}<span className="text-primary">.</span></h1><p>{subtitle}</p></div>;
}