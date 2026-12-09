"use client";

import { useState } from "react";
import { toast } from "sonner";
import { IoCheckmarkCircleOutline, IoCopyOutline, IoHeartOutline, IoLocationOutline, IoLogoGithub, IoLogoInstagram, IoLogoLinkedin, IoMailOutline, IoSendOutline } from "react-icons/io5";
import { SiX } from "react-icons/si";
import { profile, socials } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const icons = { linkedin: IoLogoLinkedin, github: IoLogoGithub, instagram: IoLogoInstagram, x: SiX } as const;

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); toast.success("Email copied"); } catch { toast.error("Could not copy email"); } };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Valid email required";
    if (!form.message.trim()) next.message = "Message is required";
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: form.name.trim(), email: form.email.trim(), subject: form.subject.trim(), message: form.message.trim() }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");
      setSent(true); setForm({ name: "", email: "", subject: "", message: "" }); toast.success("Message sent");
      setTimeout(() => setSent(false), 3500);
    } catch (err) { toast.error(err instanceof Error ? err.message : "Failed to send message"); }
    finally { setBusy(false); }
  };

  return (
    <section id="contact" className="section-pad bg-ivory">
      <div className="mx-auto grid max-w-[1300px] gap-12 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <Reveal><p className="section-label mono">06 / Contact</p><h2 className="section-title mt-5 text-[clamp(3rem,7vw,6.5rem)]">Let’s build something<br /><span className="italic text-cherry">meaningful.</span></h2></Reveal>
          <Reveal delay={.1}><p className="mt-6 max-w-md text-lg leading-8 text-ink/65">Have an idea, an opportunity, or just want to say hello? I’d love to hear from you.</p></Reveal>
          <Reveal delay={.16}><div className="mt-8 space-y-3">
            <button onClick={copy} className="card flex w-full items-center gap-4 p-4 text-left transition hover:-translate-y-0.5"><IoMailOutline className="text-2xl text-cherry" /><span className="min-w-0 flex-1"><span className="mono block text-[9px] text-muted">Email</span><span className="block truncate text-sm font-bold">{profile.email}</span></span><IoCopyOutline /></button>
            <div className="card flex items-center gap-4 p-4"><IoLocationOutline className="text-2xl text-cherry" /><span><span className="mono block text-[9px] text-muted">Location</span><span className="text-sm font-bold">Delhi, India</span></span></div>
          </div></Reveal>
          <Reveal delay={.22}><div className="mt-7 flex flex-wrap gap-3">{socials.map((s) => { const Icon = icons[s.icon]; return <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn btn-ghost !min-h-11 !px-4"><Icon />{s.label}</a>; })}</div></Reveal>
          <Reveal delay={.28}><p className="hand mt-10 rotate-[-2deg] text-3xl text-burgundy">with love & a little too much coffee <IoHeartOutline className="inline text-cherry" /></p></Reveal>
        </div>
        <Reveal delay={.15}><form onSubmit={submit} className="card p-6 sm:p-9" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-bold">Name<input className={`input mt-2 ${errors.name ? "input-error" : ""}`} value={form.name} onChange={set("name")} placeholder="Your name" />{errors.name && <span className="mt-1 block text-xs text-cherry">{errors.name}</span>}</label>
            <label className="block text-sm font-bold">Email<input className={`input mt-2 ${errors.email ? "input-error" : ""}`} type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" />{errors.email && <span className="mt-1 block text-xs text-cherry">{errors.email}</span>}</label>
          </div>
          <label className="mt-5 block text-sm font-bold">Subject<input className="input mt-2" value={form.subject} onChange={set("subject")} placeholder="Project, opportunity, hello…" /></label>
          <label className="mt-5 block text-sm font-bold">Message<textarea className={`input mt-2 min-h-36 ${errors.message ? "input-error" : ""}`} value={form.message} onChange={set("message")} placeholder="Tell me what you’re building" />{errors.message && <span className="mt-1 block text-xs text-cherry">{errors.message}</span>}</label>
          <button disabled={busy} className="btn btn-red mt-7 w-full disabled:opacity-60">{busy ? "Sending…" : sent ? "Message sent" : "Send message"} {!sent && <IoSendOutline />}{sent && <IoCheckmarkCircleOutline />}</button>
        </form></Reveal>
      </div>
    </section>
  );
}
