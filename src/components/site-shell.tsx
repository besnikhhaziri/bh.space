import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Music2, Pause, Sun, Moon, Home, NotebookPen, UserRound, FolderCode, Send } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useMusic } from "@/hooks/use-music";
import { IdentityArtwork } from "@/components/identity-artwork";

export const navigation = [{ to: "/", label: "Home", number: "01", icon: Home }, { to: "/blog", label: "Blog", number: "02", icon: NotebookPen }, { to: "/about", label: "About me", number: "03", icon: UserRound }, { to: "/projects", label: "Projects", number: "04", icon: FolderCode }, { to: "/contact", label: "Contact", number: "05", icon: Send }] as const;

export function SiteShell({ children, home = false }: { children: ReactNode; home?: boolean }) {
  const pathname = useLocation({ select: location => location.pathname });
  const music = useMusic();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [pressed, setPressed] = useState(false);
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("bh-space-theme"); } catch { /* Display preferences are optional. */ }
    const initial = saved === "light" || saved === "dark" ? saved : "dark";
    setTheme(initial);
    document.documentElement.dataset["theme"] = initial;
    window.dispatchEvent(new Event("bh-theme-change"));
  }, []);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset["theme"] = next;
    try { localStorage.setItem("bh-space-theme", next); } catch { /* Display preferences are optional. */ }
    window.dispatchEvent(new Event("bh-theme-change"));
  };
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const click = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest("a, button")) return;
      setPressed(true); clearTimeout(timer); timer = setTimeout(() => setPressed(false), 260);
    };
    document.addEventListener("click", click);
    return () => { clearTimeout(timer); document.removeEventListener("click", click); };
  }, []);
  return <div className={`site-wrap${pressed ? " click-feedback" : ""}`}>
    <header className="site-header">
      <Link to="/" className="wordmark" aria-label="Besnik Haziri home"><svg className="header-smile" width="25" height="25" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="5" fill="none" /><circle cx="35" cy="35" r="5" fill="currentColor" /><circle cx="65" cy="35" r="5" fill="currentColor" /><path d="M30 60 Q50 80 70 60" stroke="currentColor" strokeWidth="5" fill="none" /></svg><span className="header-title-text">bh<span className="text-muted-foreground">.space</span></span></Link>
      <nav className="header-nav" aria-label="Main navigation">{navigation.map(item => <Link key={item.to} to={item.to} className={pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to + "/")) ? "active" : ""}><item.icon size={13} /><span>{item.label}</span></Link>)}</nav>
      <div className="header-controls"><Button variant="ghost" className="header-toggle" onClick={() => void music.toggle()} aria-pressed={music.playing}>{music.playing ? <Pause aria-hidden="true" /> : <Music2 aria-hidden="true" />}<span>{music.playing ? "Pause Music" : "Play Music"}</span></Button><Button id="theme-toggle" variant="ghost" className="header-toggle" onClick={toggleTheme}>{theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}<span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span></Button></div>
    </header>
    <div className="personal-strip">{home && <div className="song-emerge" aria-label="Chasing the Sky"><span>Chasing</span><span>the Sky</span></div>}<IdentityArtwork /></div>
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
