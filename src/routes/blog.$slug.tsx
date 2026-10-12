import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { posts, pageHead } from "@/lib/content";
import desk from "@/assets/pixel-desk.jpg";
export const Route = createFileRoute("/blog/$slug")({ loader: ({params}) => { const post = posts.find(p => p.slug === params.slug); if (!post) throw notFound(); return post; }, head: ({loaderData}) => pageHead(loaderData?.title ?? "Post unavailable", loaderData?.excerpt ?? "This post is unavailable."), component: Article });
function Article() { const post = Route.useLoaderData(); return <SiteShell><article className="article"><Link to="/blog" className="text-link"><ArrowLeft size={14} /> Back to the blog</Link><div className="page-heading"><div className="eyebrow">{post.category.toUpperCase()} / A TRANSMISSION</div><h1>{post.title}<span className="text-primary">.</span></h1></div><div className="article-meta"><span>{post.date}</span><span>{post.read} read</span><span>Besnik Haziri</span></div><div className="prose">{post.slug === "a-little-corner" && <img className="article-image" src={desk} alt="A cozy pixel-art computer desk" width={1200} height={800} />}{post.paragraphs.map(p => <p key={p}>{p}</p>)}</div><Link to="/blog" className="text-link"><ArrowLeft size={14} /> More transmissions</Link></article></SiteShell>; }
