import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteShell, PageHeading } from "@/components/site-shell";
import { pageHead } from "@/lib/content";
import { projects } from "@/lib/projects";
import desk from "@/assets/pixel-desk.jpg";
export const Route = createFileRoute("/projects/")({ head: () => pageHead("Projects", "Explore bh.space and ASCII orbit — projects by Besnik Haziri."), component: Projects });
function Projects() { return <SiteShell><PageHeading number="04" title="Things I’ve made" subtitle="The finished bits, the experiments, and everything in between." /><div className="project-cards">{projects.map(project => <Link key={project.slug} to="/projects/$slug" params={{ slug: project.slug }} className="project-card"><div className="project-card-art">{project.slug === "bh-space" ? <div className="project-wordmark">bh.space<span>PERSONAL WEBSITE</span></div> : <img loading="lazy" decoding="async" src={desk} alt="Pixel-art desk with a retro computer" />}</div><div className="project-card-copy"><span className="eyebrow">{project.slug === "bh-space" && <span className="status-dot" />}{project.number} — {project.kind}</span><h2>{project.title}</h2><p>{project.description}</p><span className="text-link">Open project <ArrowUpRight size={16} /></span></div></Link>)}</div></SiteShell>; }
