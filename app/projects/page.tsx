import { ArrowUpRight, Github, Server, GitBranch, Globe2 } from "lucide-react";

const projects = [
  {
    title: "Multi-threaded TCP Key-Value Server",
    eyebrow: "SYSTEMS PROGRAMMING",
    description: "A C++17 TCP key-value server designed to serve multiple clients using a fixed-size worker pool and a producer–consumer queue.",
    details: ["Worker pool and synchronised task queue using mutexes and condition variables", "Shared-mutex protected store: concurrent reads and synchronised updates", "Tested command handling and concurrent client behaviour"],
    stack: ["C++17", "TCP", "Sockets", "Threads", "Mutex", "Condition Variables"],
    icon: Server,
    href: "https://github.com/KshitijSingh07/multithreaded-tcp-server",
    action: "View repository",
  },
  {
    title: "GitProject",
    eyebrow: "FULL-STACK · DEVELOPER TOOLING",
    description: "A Git-inspired version control platform combining a custom command-line workflow, backend API and React frontend.",
    details: ["CLI workflows for init, add, commit, push, pull and revert", "REST API for users, repositories and issues", "JWT authentication, password hashing and commit storage"],
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "AWS S3"],
    icon: GitBranch,
    href: "https://github.com/KshitijSingh07/Git-backend",
    secondary: "https://github.com/KshitijSingh07/Git-frontend",
    action: "Backend",
    secondaryAction: "Frontend",
  },
  {
    title: "Wanderlust",
    eyebrow: "FULL-STACK · WEB APPLICATION",
    description: "A property-listing application where users can discover stays, create listings and manage reviews through authenticated workflows.",
    details: ["CRUD operations for listings and reviews", "Session authentication and owner-based authorisation", "Validation and cloud image uploads"],
    stack: ["Node.js", "Express", "MongoDB", "Passport.js", "Joi", "Cloudinary", "EJS"],
    icon: Globe2,
    href: "https://github.com/KshitijSingh07/Wanderlust",
    secondary: "https://wanderlust-99v7.onrender.com/listings",
    action: "Source code",
    secondaryAction: "Live demo",
  },
];

export default function ProjectsPage() {
  return <main className="min-h-screen bg-background px-5 py-20 text-foreground sm:px-8">
    <div className="mx-auto max-w-6xl">
      <header className="max-w-3xl"><p className="font-mono text-xs uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">Selected work / 03</p><h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Built to learn.<br/><span className="text-muted-foreground">Made to work.</span></h1><p className="mt-6 text-base leading-8 text-muted-foreground">A few projects that reflect how I learn engineering: build real features, explore the architecture and work through the details.</p></header>
      <div className="mt-14 space-y-6">{projects.map((project,index)=>{const Icon=project.icon;return <article key={project.title} className="rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:border-blue-500/40 sm:p-9"><div className="flex flex-col gap-7 md:flex-row md:justify-between"><div className="flex-1"><div className="flex items-center gap-3"><span className="font-mono text-xs text-muted-foreground">0{index+1}</span><span className="font-mono text-[10px] tracking-[0.18em] text-blue-600 dark:text-blue-400">{project.eyebrow}</span></div><div className="mt-5 flex items-center gap-3"><div className="rounded-2xl bg-blue-500/10 p-3 text-blue-600 dark:text-blue-400"><Icon size={24}/></div><h2 className="text-2xl font-semibold tracking-tight">{project.title}</h2></div><p className="mt-4 max-w-2xl leading-7 text-muted-foreground">{project.description}</p><ul className="mt-6 space-y-3 text-sm leading-6">{project.details.map(d=><li key={d} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"/><span>{d}</span></li>)}</ul></div><div className="md:w-56"><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tech stack</p><div className="mt-3 flex flex-wrap gap-2">{project.stack.map(s=><span key={s} className="rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-xs">{s}</span>)}</div></div></div><div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6"><a href={project.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-semibold text-background">{project.action}<ArrowUpRight size={16}/></a>{project.secondary&&<a href={project.secondary} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition hover:border-blue-500">{project.secondaryAction}<ArrowUpRight size={16}/></a>}</div></article>})}</div>
      <div className="mt-12 rounded-3xl border border-border bg-muted/30 p-8 sm:flex sm:items-center sm:justify-between"><div><h2 className="text-xl font-semibold">More code and experiments</h2><p className="mt-2 text-sm text-muted-foreground">Explore repositories and ongoing experiments on GitHub.</p></div><a href="https://github.com/KshitijSingh07" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold sm:mt-0">GitHub <Github size={17}/><ArrowUpRight size={16}/></a></div>
    </div>
  </main>;
}