"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, FileText, Terminal, Code2, Cpu } from "lucide-react";
import SkillsSection from "./SkillsSection";

const featured = [
  { number: "01", title: "Concurrent TCP Key-Value Server", tag: "SYSTEMS · C++17", desc: "A multithreaded TCP server with a fixed worker pool, task queue and synchronised key-value store.", href: "https://github.com/KshitijSingh07/multithreaded-tcp-server", icon: Cpu },
  { number: "02", title: "GitProject", tag: "FULL STACK · NODE · REACT", desc: "A Git-inspired platform with CLI workflows, repository APIs, authentication and commit storage.", href: "https://github.com/KshitijSingh07/Git-backend", icon: Terminal },
  { number: "03", title: "Wanderlust", tag: "WEB · EXPRESS · MONGODB", desc: "A property-listing application with user authentication, listing management and reviews.", href: "https://wanderlust-99v7.onrender.com/listings", icon: Code2 },
];

export default function Hero() {
  return <div className="bg-background text-foreground">
    <section className="relative isolate overflow-hidden px-5 pb-24 pt-20 sm:px-8 sm:pt-28">
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 top-80 -z-10 h-80 w-80 rounded-full bg-violet-500/10 blur-[100px]" />
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3.5 py-2 text-xs font-medium text-muted-foreground backdrop-blur">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50"/><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"/></span>
          Open to software engineering opportunities
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <p className="font-mono text-sm tracking-wide text-blue-600 dark:text-blue-400">Hi, I'm Kshitij Singh.</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-7xl">I build software.<br/><span className="text-muted-foreground">And learn how it works.</span></h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">Computer Science undergraduate at IIIT Manipur, interested in full-stack development, backend engineering and systems programming. I enjoy turning ideas into useful software and exploring the engineering behind it.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/projects" className="inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-3 font-semibold text-background transition hover:-translate-y-0.5">Explore my work <ArrowRight size={17}/></Link>
              <Link href="/resume" className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-semibold transition hover:border-blue-500">Resume <FileText size={16}/></Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <a href="https://github.com/KshitijSingh07" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-foreground"><Github size={18}/> GitHub</a>
              <a href="https://www.linkedin.com/in/kshitij-singh-86b4731b9/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-foreground"><Linkedin size={18}/> LinkedIn</a>
              <a href="mailto:kshitijsin07@gmail.com" className="inline-flex items-center gap-2 transition hover:text-foreground"><Mail size={18}/> Email</a>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-card/70 p-5 shadow-2xl shadow-blue-950/5 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-border pb-4 font-mono text-xs text-muted-foreground"><span className="h-2.5 w-2.5 rounded-full bg-red-400"/><span className="h-2.5 w-2.5 rounded-full bg-amber-400"/><span className="h-2.5 w-2.5 rounded-full bg-emerald-400"/> developer.ts</div>
            <pre className="overflow-x-auto py-5 font-mono text-sm leading-7"><code><span className="text-blue-500">const</span> developer = {'{'}<br/>  name: <span className="text-emerald-500">"Kshitij Singh"</span>,<br/>  degree: <span className="text-emerald-500">"B.Tech CSE"</span>,<br/>  institute: <span className="text-emerald-500">"IIIT Manipur"</span>,<br/>  interests: [<br/>    <span className="text-emerald-500">"Backend"</span>,<br/>    <span className="text-emerald-500">"Full-stack"</span>,<br/>    <span className="text-emerald-500">"Systems"</span><br/>  ],<br/>  mindset: <span className="text-emerald-500">"Keep building."</span><br/>{'}'}</code></pre>
            <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
              <div className="rounded-xl bg-muted/60 p-3"><p className="text-xl font-semibold">200+</p><p className="text-xs text-muted-foreground">DSA problems</p></div>
              <div className="rounded-xl bg-muted/60 p-3"><p className="text-xl font-semibold">2023–27</p><p className="text-xs text-muted-foreground">B.Tech CSE</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="border-y border-border bg-muted/20 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Selected projects</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Things I've been building.</h2></div><Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium hover:text-blue-500">All projects <ArrowUpRight size={16}/></Link></div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">{featured.map((p) => {const Icon=p.icon;return <a key={p.number} href={p.href} target="_blank" rel="noreferrer" className="group rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-lg"><div className="flex items-center justify-between"><span className="font-mono text-xs text-muted-foreground">{p.number}</span><Icon size={20} className="text-blue-500"/></div><p className="mt-6 font-mono text-[10px] tracking-wider text-blue-600 dark:text-blue-400">{p.tag}</p><h3 className="mt-2 text-xl font-semibold">{p.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{p.desc}</p><div className="mt-5 flex items-center gap-2 text-sm font-medium">View project <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></div></a>})}</div>
      </div>
    </section>
    <SkillsSection/>
    <section className="px-5 py-20 sm:px-8"><div className="mx-auto max-w-6xl rounded-3xl border border-border bg-card p-8 sm:p-12"><p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">A little about me</p><div className="mt-5 grid gap-8 md:grid-cols-2"><h2 className="text-3xl font-semibold tracking-tight">Curiosity drives me.<br/>Projects teach me.</h2><div className="space-y-4 text-sm leading-7 text-muted-foreground"><p>I'm pursuing Computer Science & Engineering at IIIT Senapati, Manipur. I like building applications, understanding backend architecture and digging into fundamentals like networking, databases and concurrency.</p><p>From web applications to a multithreaded server in C++, I use projects to learn by doing and improve how I approach engineering problems.</p><Link href="/about" className="inline-flex items-center gap-2 font-semibold text-foreground hover:text-blue-500">More about me <ArrowRight size={16}/></Link></div></div></div></section>
    <section className="px-5 pb-20 sm:px-8"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 rounded-3xl border border-blue-500/20 bg-blue-500/5 p-8 sm:flex-row sm:items-center sm:p-10"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Let's connect</p><h2 className="mt-3 text-2xl font-semibold">Have an opportunity or idea?</h2><p className="mt-2 text-sm text-muted-foreground">I'd love to hear about it.</p></div><Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700">Get in touch <ArrowRight size={17}/></Link></div></section>
  </div>;
}