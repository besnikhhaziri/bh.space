import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteShell, PageHeading } from "@/components/site-shell";
import { AsciiPlanet } from "@/components/ascii-planet";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/content";
import { projects } from "@/lib/projects";
export const Route = createFileRoute("/projects/$slug")({ loader: ({ params }) => { const project = projects.find(item => item.slug === params.slug); if (!project) throw notFound(); return project; }, head: ({ loaderData }) => pageHead(loaderData?.title ?? "Project unavailable", loaderData?.description ?? "This project is unavailable."), component: Project });
function Project() { const project = Route.useLoaderData(); return <SiteShell><Link to="/projects" className="text-link"><ArrowLeft size={14} />All projects</Link><PageHeading number={project.number} title={project.title} subtitle={project.description} /><div className="project-detail-art"><AsciiPlanet /></div><div className="prose project-detail-copy">{project.paragraphs.map(text => <p key={text}>{text}</p>)}</div>{project.destination && <Button asChild variant="game"><Link to="/">Visit bh.space <ArrowUpRight /></Link></Button>}</SiteShell>; }
