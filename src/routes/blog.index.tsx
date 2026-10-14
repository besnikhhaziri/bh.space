import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell, PageHeading } from "@/components/site-shell";
import { PostList } from "@/components/post-list";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/blog/")({ head: () => pageHead("Blog", "Thoughts on design, building things, and life on the internet by Besnik Haziri."), component: Blog });
function Blog() { const [category, setCategory] = useState("All"); return <SiteShell><PageHeading number="02" title="Blog" subtitle="Thoughts, tiny discoveries, and things worth writing down." /><div className="filter-bar" aria-label="Filter posts">{["All", "Personal", "Design", "Building"].map(item => <Button key={item} variant={item === category ? "secondary" : "ghost"} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</Button>)}</div><PostList category={category} illustrated /></SiteShell>; }
