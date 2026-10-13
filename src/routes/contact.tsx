import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Copy, Check, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { SiteShell, PageHeading } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/contact")({ head: () => pageHead("Contact", "Contact Besnik Haziri with a question, a project idea, or a hello."), component: Contact });
const email = "besnikhazirii06@gmail.com";
const schema = z.object({ name: z.string().trim().min(2, "Please enter your full name.").max(100), email: z.string().trim().email("Please enter a valid email.").max(254), country: z.string().trim().min(2, "Please enter your country.").max(80), message: z.string().trim().min(5, "Please write a message of at least 5 characters.").max(2000) });
function Contact() {
  const [copied, setCopied] = useState(false); const [notice, setNotice] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const result = schema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) { setNotice(result.error.issues[0]?.message ?? "Please check your message."); return; }
    const data = result.data;
    const body = `Full name: ${data.name}\nEmail: ${data.email}\nCountry: ${data.country}\n\n${data.message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`A message from ${data.name}`)}&body=${encodeURIComponent(body)}`;
    setNotice("Your email draft is ready. Send it from your email app; nothing has been sent yet.");
  }
  return <SiteShell><PageHeading number="05" title="Let’s talk" subtitle="An idea, a question, or just a hello. I’m listening." /><div className="contact-layout"><aside className="contact-address"><span className="eyebrow">STRAIGHT TO MY INBOX</span><Mail size={27} className="text-primary" /><a href={`mailto:${email}`} className="contact-email">{email}<ArrowUpRight size={16} /></a><Button variant="ghost" onClick={async () => { try { await navigator.clipboard.writeText(email); setCopied(true); } catch { setNotice("Copy isn’t available. You can select the email address above."); } }}><>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Email copied" : "Copy email"}</></Button></aside><form className="contact-form" onSubmit={submit}><h2>Write me a message</h2><div className="contact-fields"><label>Full name<input name="name" autoComplete="name" placeholder="Your full name" required minLength={2} maxLength={100} /></label><label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label><label className="field-wide">Country<input name="country" autoComplete="country-name" placeholder="Where are you writing from?" required minLength={2} maxLength={80} /></label><label className="field-wide">Message<textarea name="message" placeholder="What’s on your mind?" required minLength={5} maxLength={2000} rows={6} /></label></div><div className="form-actions"><span>Opens your email app — you send the message there.</span><Button type="submit" variant="game"><Send size={16} />Prepare email</Button></div><p role="status" className="form-notice">{notice}</p></form></div></SiteShell>;
}
