import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { posts } from "@/lib/content";
export function PostList({ category = "All", limit }: { category?: string; limit?: number }) {
 const filtered = posts.filter(post => category === "All" || post.category === category).slice(0, limit);
 return <div>{filtered.map(post => <Link key={post.slug} to="/blog/$slug" params={{slug: post.slug}} className="post-row"><span className="post-date">{post.date}</span><div><h3>{post.title}</h3><p>{post.excerpt}</p></div><span className="post-category">{post.category}</span><ArrowUpRight /></Link>)}</div>;
}
