import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteShell, PageHeading } from "@/components/site-shell";
import { AsciiPlanet } from "@/components/ascii-planet";
import { pageHead } from "@/lib/content";
import { projects } from "@/lib/projects";
export const Route = createFileRoute("/projects/")({ head: () => pageHead("Projects", "Explore bh.space and ASCII orbit — projects by Besnik Haziri."), component: Projects });
function Projects() { return <SiteShell><PageHeading number="04" title="Things I’ve made" subtitle="The finished bits, the experiments, and everything in between." /><div className="project-shelf">{projects.map(project => <Link key={project.slug} to="/projects/$slug" params={{ slug: project.slug }} className="project-entry"><div className="project-art">{project.slug === "ascii-orbit" ? <AsciiPlanet /> : <><img src="/favicon.svg" alt="bh.space planet logo" width="90" height="90" /><span>bh.space</span></>}</div><div className="project-entry-copy"><span className="eyebrow">{project.number} — {project.kind}</span><h2>{project.title}</h2><p>{project.description}</p><span className="text-link">Open project <ArrowUpRight size={16} /></span></div><ArrowUpRight className="project-open" /></Link>)}</div></SiteShell>; }
