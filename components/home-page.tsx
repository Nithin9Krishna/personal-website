"use client";

import { motion } from "framer-motion";
import { Award, Download, ExternalLink, Github, Linkedin, Mail, Microscope } from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";
import { ThemeScript } from "@/components/theme-script";
import { ThemeToggle } from "@/components/theme-toggle";

type Profile = typeof import("@/data/profile-data.json");

export function HomePage({ profile }: { profile: Profile }) {
  const featured = useMemo(() => profile.projects.filter((p) => p.featured), [profile.projects]);
  const allRepos = useMemo(() => profile.allRepos, [profile.allRepos]);
  const papers = useMemo(() => profile.research, [profile.research]);

  return (
    <main className="min-h-screen overflow-x-hidden pb-16">
      <ThemeScript />
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[8%] top-[8%] h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute right-[10%] top-[12%] h-80 w-80 rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute bottom-[18%] left-[35%] h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/5 bg-[#020617]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10 lg:px-16">
          <div>
            <p className="text-sm font-semibold tracking-[-0.02em] text-white">Sai Nithin Krishna Souram</p>
            <p className="text-xs text-slate-400">AI Engineer</p>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#papers">Papers</a>
            <a href="#contact">Contact</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <section id="home" className="relative min-h-[88vh] px-6 pb-16 pt-12 md:px-10 lg:px-16 lg:pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.15),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.12),transparent_40%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-4 text-sm tracking-wide text-blue-400">AI Engineer • Machine Learning • Systems Builder</p>
            <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              Building <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">production-ready AI systems</span> that scale
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-400">I design and deploy intelligent systems using machine learning, deep learning, and cloud technologies. Focused on real-world impact, performance, and scalable engineering.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={profile.resume.publicPath} download className="rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 font-medium text-white shadow-lg transition hover:opacity-90 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]">Download CV</a>
              <a href="#projects" className="rounded-xl border border-white/20 px-6 py-3 text-white transition hover:bg-white/10">View Work</a>
            </div>
            <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <p className="mb-3 text-xs uppercase tracking-[0.24em] text-slate-400">Command Deck</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {profile.quickLinks.map((item) => (
                  <a key={item.label} href={item.url} target={item.url.startsWith("http") ? "_blank" : undefined} className="rounded-xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-slate-400 transition hover:border-cyan-300/30 hover:bg-white/10">
                    <div className="font-medium text-white">{item.label}</div>
                    <div className="mt-1 text-xs leading-5 text-slate-400">{item.description}</div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative flex justify-center">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl" />
            <div className="relative h-80 w-72 overflow-hidden rounded-2xl border border-white/10 backdrop-blur-xl shadow-[0_0_80px_rgba(59,130,246,0.25)] md:h-[420px] md:w-96">
              <div className="absolute inset-0 scale-110 blur-2xl opacity-30">
                <Image src={profile.personal.avatar} alt="Sai Nithin" fill className="object-cover" sizes="(max-width: 768px) 18rem, 24rem" priority />
              </div>
              <Image src={profile.personal.avatar} alt="Sai Nithin" fill className="object-cover object-top" sizes="(max-width: 768px) 18rem, 24rem" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60" />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-10 md:px-10 lg:px-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-10">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">About</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-white md:text-4xl">Engineering systems that survive production reality</h2>
          <div className="mt-6 space-y-5 text-base leading-8 text-slate-400 md:text-lg">{profile.about.map((para) => <p key={para}>{para}</p>)}</div>
        </motion.div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-6 py-10 md:px-10 lg:px-16">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Skills</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-white md:text-4xl">Core stack and AI capabilities</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {profile.skillGroups.map((group) => (
            <motion.div key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.02 }} className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h3 className="mb-4 text-xl font-semibold text-white">{group.title}</h3>
              <div className="space-y-3">{group.skills.map((skill) => <div key={skill.name} className="flex items-center justify-between rounded-full border border-white/10 bg-black/10 px-4 py-2 text-sm text-slate-400"><span>{skill.name}</span><span className="text-cyan-300">{skill.level}%</span></div>)}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-10 md:px-10 lg:px-16">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Featured Projects</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-white md:text-4xl">Selected AI engineering work</h2>
        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          {featured.map((project) => (
            <motion.div key={project.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.02 }} className="rounded-[1.8rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between text-sm text-slate-400"><span>{project.language}</span><ExternalLink size={16} className="text-cyan-300" /></div>
              <h3 className="text-2xl font-semibold text-white">{project.name}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">{tag}</span>)}</div>
              <div className="mt-6 flex flex-wrap gap-3"><a href={project.repoUrl} target="_blank" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950">GitHub</a>{project.demoUrl && <a href={project.demoUrl} target="_blank" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white">Live Demo</a>}</div>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-sm uppercase tracking-[0.24em] text-slate-400">All Public Repositories</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {allRepos.map((repo) => (
            <motion.div key={repo.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.02 }} className="rounded-[1.4rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-white">{repo.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{repo.description || 'Public repository in the portfolio set.'}</p>
                </div>
                <Github size={18} className="shrink-0 text-cyan-300" />
              </div>
              <div className="mt-4 flex items-center gap-3 text-xs text-slate-400"><span>{repo.language || 'Mixed'}</span><span>★ {repo.stars}</span><span>⑂ {repo.forks}</span></div>
              <div className="mt-5 flex flex-wrap gap-3"><a href={repo.url} target="_blank" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950">GitHub</a>{repo.homepage && <a href={repo.homepage} target="_blank" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white">Live Demo</a>}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="papers" className="mx-auto max-w-7xl px-6 py-10 md:px-10 lg:px-16">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Research Papers</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-white md:text-4xl">Papers, reviews, and technical writing</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {papers.map((item) => (
            <motion.a key={item.title} href={item.url} target="_blank" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.02 }} className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <Microscope className="mb-4 text-cyan-300" />
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">{item.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">{tag}</span>)}</div>
            </motion.a>
          ))}
        </div>
      </section>

      <section id="certificates" className="mx-auto max-w-7xl px-6 py-10 md:px-10 lg:px-16">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Certificates</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-white md:text-4xl">Achievements and credentials</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {profile.achievements.map((item) => (
            <motion.a key={item.title} href={item.url} target="_blank" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.02 }} className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <Award className="mb-4 text-cyan-300" />
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">{item.subtitle}</p>
            </motion.a>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-10 md:px-10 lg:px-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-10">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-white md:text-4xl">Let’s build something real</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">Open to AI engineering, ML engineering, applied AI, and production-focused intelligent systems roles.</p>
          <div className="mt-6 flex flex-wrap gap-4"><a href={`mailto:${profile.personal.email}`} className="rounded-full bg-white px-6 py-3 font-medium text-slate-950"><Mail className="mr-2 inline" size={18} />Email</a><a href={profile.personal.github} target="_blank" className="rounded-full border border-white/10 bg-white/5 px-6 py-3 font-medium text-white"><Github className="mr-2 inline" size={18} />GitHub</a><a href={profile.personal.linkedin} target="_blank" className="rounded-full border border-white/10 bg-white/5 px-6 py-3 font-medium text-white"><Linkedin className="mr-2 inline" size={18} />LinkedIn</a></div>
        </motion.div>
      </section>
    </main>
  );
}
