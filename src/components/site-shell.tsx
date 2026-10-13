import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Volume2, VolumeX, Home, NotebookPen, UserRound, FolderCode, Send } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

export const navigation = [{ to: "/", label: "Home", number: "01", icon: Home }, { to: "/blog", label: "Blog", number: "02", icon: NotebookPen }, { to: "/about", label: "About me", number: "03", icon: UserRound }, { to: "/projects", label: "Projects", number: "04", icon: FolderCode }, { to: "/contact", label: "Contact", number: "05", icon: Send }] as const;

export function SiteShell({ children, home = false }: { children: ReactNode; home?: boolean }) {
  const pathname = useLocation({ select: location => location.pathname });
  const [sound, setSound] = useState(true);
  const [pressed, setPressed] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const click = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest("a, button")) return;
      setPressed(true); clearTimeout(timer); timer = setTimeout(() => setPressed(false), 260);
      if (!sound) return;
      try {
        const context = audio.current ?? new AudioContext(); audio.current = context;
        void context.resume();
        const buffer = context.createBuffer(1, Math.floor(context.sampleRate * .065), context.sampleRate);
        const samples = buffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * Math.exp(-i / (context.sampleRate * .009));
        const noise = context.createBufferSource(); noise.buffer = buffer;
        const filter = context.createBiquadFilter(); filter.type = "bandpass"; filter.frequency.value = 1900; filter.Q.value = .8;
        const gain = context.createGain(); gain.gain.value = .17;
        noise.connect(filter); filter.connect(gain); gain.connect(context.destination); noise.start();
        const body = context.createOscillator(); const bodyGain = context.createGain();
        body.frequency.setValueAtTime(180, context.currentTime); body.frequency.exponentialRampToValueAtTime(65, context.currentTime + .045);
        bodyGain.gain.setValueAtTime(.09, context.currentTime); bodyGain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .055);
        body.connect(bodyGain); bodyGain.connect(context.destination); body.start(); body.stop(context.currentTime + .06);
      } catch { /* Audio is optional when unavailable. */ }
    };
    document.addEventListener("click", click);
    return () => { clearTimeout(timer); document.removeEventListener("click", click); };
  }, [sound]);
  useEffect(() => () => { if (audio.current) void audio.current.close(); }, []);
  return <div className={`site-wrap${pressed ? " click-feedback" : ""}`}>
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="Besnik Haziri home"><img src="/favicon.svg" width="36" height="36" alt="" />bh<span className="text-muted-foreground">.space</span></Link>
      <nav className="header-nav" aria-label="Main navigation">{navigation.map(item => <Link key={item.to} to={item.to} className={pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to + "/")) ? "active" : ""}><item.icon size={13} /><span>{item.label}</span></Link>)}</nav>
      <Button variant="ghost" size="icon" className="sound-button text-muted-foreground" onClick={() => setSound(!sound)} aria-label={sound ? "Mute sound" : "Enable sound"} aria-pressed={sound} title={sound ? "Mute keyboard clicks" : "Enable keyboard clicks"}>{sound ? <Volume2 /> : <VolumeX />}</Button>
    </header>
    <main key={pathname} className={home ? "page-enter" : "inner-page page-enter"}>{children}</main>
    <footer className="site-footer"><span>© 2026 Besnik Haziri</span><span className="footer-note">Somewhere in orbit.</span><Link to="/contact" className="footer-link">Write to me <ArrowUpRight size={13} /></Link></footer>
  </div>;
}
export function GameNavigation() {
  return <nav className="game-nav" aria-label="Explore">{navigation.map(item => <Button asChild variant="game" key={item.to}><Link to={item.to}><item.icon size={17} /><span>{item.label}</span><ArrowUpRight className="game-arrow" /></Link></Button>)}</nav>;
}
export function PageHeading({ number, title, subtitle }: { number: string; title: string; subtitle: string }) {
  return <div className="page-heading"><div className="eyebrow">BH — {number}</div><h1>{title}<span className="text-primary">.</span></h1><p>{subtitle}</p></div>;
}
