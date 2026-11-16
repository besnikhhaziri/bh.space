import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { posts } from "@/lib/content";
import { AsciiPlanet } from "@/components/ascii-planet";
import desk from "@/assets/pixel-desk.jpg";
export function PostList({ category = "All", limit, illustrated = false }: { category?: string; limit?: number; illustrated?: boolean }) {
 const filtered = posts.filter(post => category === "All" || post.category === category).slice(0, limit);
 if (illustrated) return <div className="blog-shelf">{filtered.map(post => <Link key={post.slug} to="/blog/$slug" params={{ slug: post.slug }} className="blog-entry"><div className={`blog-art blog-art-${post.category.toLowerCase()}`}>{post.category === "Personal" ? <><img loading="lazy" decoding="async" src="/favicon.svg" alt="" width="110" height="80" /><span>bh.space</span></> : post.category === "Design" ? <AsciiPlanet /> : <img loading="lazy" decoding="async" className="blog-desk" src={desk} alt="Pixel-art computer desk" />}</div><div className="blog-entry-copy"><span className="eyebrow">{post.date} — {post.category} — {post.read}</span><h3>{post.title}</h3><p>{post.excerpt}</p><span className="text-link">Read post <ArrowUpRight size={16} /></span></div><ArrowUpRight className="project-open" /></Link>)}</div>;
 return <div>{filtered.map(post => <Link key={post.slug} to="/blog/$slug" params={{slug: post.slug}} className="post-row"><span className="post-date">{post.date}</span><div><h3>{post.title}</h3><p>{post.excerpt}</p></div><span className="post-category">{post.category}</span><ArrowUpRight /></Link>)}</div>;
}
