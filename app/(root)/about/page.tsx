"use client";

import { useEffect, useRef, useState, memo } from "react";
import dynamic from "next/dynamic";

// Defer heavy 3-D icon cloud — it's below the fold
const IconCloud = dynamic(
  () => import("@/components/ui/icon-cloud").then((m) => m.IconCloud),
  { ssr: false, loading: () => <div className="w-80 h-80" /> }
);

import {
  SiMongodb, SiExpress, SiReact, SiNodedotjs, SiNextdotjs,
  SiJavascript, SiTypescript, SiTailwindcss, SiDocker,
  SiGithub, SiVercel, SiPostman, SiGit,
} from "react-icons/si";

// Icon list — defined at module level so it's never recreated
const techIcons = [
  <SiMongodb key="mongo"    size={80} color="#47A248" />,
  <SiExpress key="express"  size={80} color="#ffffff" />,
  <SiReact   key="react"    size={80} color="#61DAFB" />,
  <SiNodedotjs key="node"   size={80} color="#339933" />,
  <SiNextdotjs key="next"   size={80} color="#ffffff" />,
  <SiJavascript key="js"    size={80} color="#F7DF1E" />,
  <SiTypescript key="ts"    size={80} color="#3178C6" />,
  <SiTailwindcss key="tw"   size={80} color="#06B6D4" />,
  <SiGithub  key="github"   size={80} color="#ffffff" />,
  <SiGit     key="git"      size={80} color="#F05032" />,
  <SiDocker  key="docker"   size={80} color="#2496ED" />,
  <SiVercel  key="vercel"   size={80} color="#ffffff" />,
  <SiPostman key="postman"  size={80} color="#FF6C37" />,
  <SiMongodb key="mongo2"   size={80} color="#47A248" />,
  <SiReact   key="react2"   size={80} color="#61DAFB" />,
  <SiNodedotjs key="node2"  size={80} color="#339933" />,
  <SiNextdotjs key="next2"  size={80} color="#ffffff" />,
  <SiTypescript key="ts2"   size={80} color="#3178C6" />,
  <SiDocker  key="docker2"  size={80} color="#2496ED" />,
];

const stats = [
  { value: "1+",   label: "Year Experience" },
  { value: "7.96", label: "CGPA" },

  { value: "5+",   label: "Tech Stacks" },
];

const badges = [
  { label: "MERN Stack", color: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" },
  { label: "REST APIs",  color: "bg-blue-500/10 text-blue-400 border border-blue-500/20" },
  { label: "TypeScript", color: "bg-sky-500/10 text-sky-400 border border-sky-500/20" },
  { label: "Docker",     color: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" },
  { label: "AWS",        color: "bg-orange-500/10 text-orange-400 border border-orange-500/20" },
  { label: "RBAC",       color: "bg-purple-500/10 text-purple-400 border border-purple-500/20" },
  { label: "SaaS",       color: "bg-rose-500/10 text-rose-400 border border-rose-500/20" },
  { label: "Vercel",     color: "bg-zinc-500/10 text-zinc-300 border border-zinc-500/20" },
];

// Memo: stats row never changes
const StatsRow = memo(function StatsRow({ visible }: { visible: boolean }) {
  return (
    <div
      className={`grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl mb-14 transition-all duration-700 delay-200 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex flex-col items-center justify-center bg-white/[0.03] border border-white/[0.07] rounded-xl py-4 px-3 hover:border-primary/30 hover:bg-primary/5 transition-colors duration-300"
        >
          <span className="text-2xl font-bold text-primary brightness-125 font-lily">{s.value}</span>
          <span className="text-[11px] text-zinc-500 uppercase tracking-wider mt-1 text-center">{s.label}</span>
        </div>
      ))}
    </div>
  );
});

export default function About() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about">
      {/* Wave divider */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 210" aria-hidden="true" className="z-[100] mb-8">
        <path fill="#181818" fillOpacity="1"
          d="M0,96L80,128C160,160,320,224,480,208C640,192,800,96,960,64C1120,32,1280,64,1360,80L1440,96L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z" />
      </svg>

      <div className="bg-[#0a0a0a] relative overflow-hidden">
        {/* Grid overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Glow blobs */}
        <div aria-hidden="true" className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
        <div aria-hidden="true" className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />

        <div
          ref={sectionRef}
          className="relative z-10 max-w-6xl mx-auto px-6 py-16 flex flex-col items-center"
        >
          {/* Label pill */}
          <div
            className={`mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-widest transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Who I Am
          </div>

          {/* Heading */}
          <h2
            className={`text-white text-4xl md:text-5xl font-bold font-lily capitalize mb-12 text-center transition-all duration-700 delay-100 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            About{" "}
            <span className="text-primary brightness-150 relative">
              me
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary/40 rounded-full" />
            </span>
          </h2>

          <StatsRow visible={visible} />

          {/* Main content */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full">
            {/* Icon Cloud — desktop */}
            <div
              className={`hidden md:flex flex-col items-center gap-4 transition-all duration-700 delay-300 ${
                visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              <div className="relative w-80 h-80">
                <div aria-hidden="true" className="absolute inset-8 rounded-full border border-primary/10 animate-pulse" />
                <div aria-hidden="true" className="absolute inset-4 rounded-full border border-primary/5" />
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                  <div className="relative -top-4">
                    <IconCloud icons={techIcons} />
                  </div>
                </div>
              </div>
              <p className="text-zinc-600 text-xs tracking-widest uppercase">Tech Stack</p>
            </div>

            {/* Vertical divider */}
            <div aria-hidden="true" className="hidden md:block w-px self-stretch bg-gradient-to-b from-transparent via-white/10 to-transparent" />

            {/* Text */}
            <div
              className={`flex flex-col gap-6 max-w-lg transition-all duration-700 delay-400 ${
                visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
            >
              <div className="flex flex-col gap-1">
                <span className="text-zinc-500 text-sm font-mono tracking-widest">&lt;Developer /&gt;</span>
                <h3 className="text-white text-2xl font-bold font-lily">Akshat Singh</h3>
                <span className="text-primary brightness-125 text-sm font-semibold">
                  MERN Stack Developer · Dhanbad, Jharkhand
                </span>
              </div>

              <p className="font-nunito font-semibold tracking-tight text-zinc-300 leading-relaxed">
                Passionate about building scalable digital products, I&apos;m a 2025 Computer
                Science Engineering graduate from{" "}
                <span className="font-bold text-amber-500">Vinoba Bhave University, Hazaribagh</span>{" "}
                <span className="text-zinc-500">(CGPA: 7.96)</span>, with 1+ year of hands-on
                internship experience. I&apos;ve built production-ready systems including REST APIs,
                RBAC implementations, payment integrations, and CRM platforms — with experience in
                AWS, Vercel, and modern development workflows.
              </p>

              {/* Skill badges */}
              <div className="flex flex-wrap gap-2">
                {badges.map((b) => (
                  <span
                    key={b.label}
                    className={`text-xs px-3 py-1 rounded-full font-semibold ${b.color} transition-transform duration-200 hover:scale-105`}
                  >
                    {b.label}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex gap-3 flex-wrap mt-2">
                <a
                  href="#projects"
                  className="px-5 py-2.5 rounded-lg bg-primary text-black text-sm font-bold hover:brightness-125 transition-all duration-200 hover:scale-[1.03] active:scale-95"
                >
                  View Projects →
                </a>
                <a
                  href="#contact"
                  className="px-5 py-2.5 rounded-lg border border-white/10 text-white text-sm font-semibold hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>

          {/* Mobile icon cloud */}
          <div
            className={`md:hidden mt-10 w-64 h-64 relative transition-all duration-700 delay-500 ${
              visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div aria-hidden="true" className="absolute inset-0 rounded-full border border-primary/10 animate-pulse" />
            <div className="overflow-hidden w-full h-full flex items-center justify-center">
              <IconCloud icons={techIcons} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}