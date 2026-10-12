import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { useState } from "react";
import { SiteShell, PageHeading } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/contact")({ head: () => pageHead("Contact", "Say hello to Besnik Haziri. Good conversations start with a small hello."), component: Contact });
function Contact() { const [copied, setCopied] = useState(false); return <SiteShell><PageHeading number="05" title="Say hello" subtitle="Good conversations start with a small hello." /><div className="contact-content"><div className="prose"><p>Got an idea, a question, or something cool to share? I’d love to hear it.</p><p>I’m still setting up the best way to get in touch. In the meantime, make yourself at home.</p></div><div className="contact-big-link"><span>Let’s make something cool.</span><ArrowUpRight size={24} /></div><div className="contact-note">Contact details coming soon.</div><Button className="mt-7" variant="outline" onClick={async () => { try { await navigator.clipboard.writeText(window.location.origin); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); } }}>{copied ? <Check /> : <Copy />}{copied ? "Link copied" : "Share this space"}</Button></div></SiteShell>; }
