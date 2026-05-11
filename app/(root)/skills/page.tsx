"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  SiReact, SiNextdotjs, SiRedux, SiTailwindcss, SiJavascript,
  SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiMysql,
  SiGit, SiGithub, SiPostman, SiVercel, SiStripe, SiShopify,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { VscJson } from "react-icons/vsc";

gsap.registerPlugin(ScrollTrigger);

// ─── Curated tech stack — focused, no fluff ───────────────────────────────────
const CATEGORIES = [
  {
    id: "frontend",
    label: "Frontend",
    number: "01",
    color: "#61DAFB",
    skills: [
      { name: "React.js",     icon: <SiReact />,       color: "#61DAFB", tag: "Core UI" },
      { name: "Next.js",      icon: <SiNextdotjs />,   color: "#E2E2E2", tag: "SSR / RSC" },
      { name: "Redux",        icon: <SiRedux />,       color: "#764ABC", tag: "State Mgmt" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38BDF8", tag: "Styling" },
      { name: "JavaScript",   icon: <SiJavascript />,  color: "#F7DF1E", tag: "ES6+" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    number: "02",
    color: "#3EBD73",
    skills: [
      { name: "Node.js",    icon: <SiNodedotjs />, color: "#3EBD73", tag: "Runtime" },
      { name: "Express.js", icon: <SiExpress />,   color: "#C0C0C0", tag: "Framework" },
      { name: "REST APIs",  icon: <TbApi />,       color: "#FF7B00", tag: "Architecture" },
      { name: "JWT Auth",   icon: <VscJson />,     color: "#FF9800", tag: "Security" },
    ],
  },
  {
    id: "database",
    label: "Databases",
    number: "03",
    color: "#47A248",
    skills: [
      { name: "MongoDB",    icon: <SiMongodb />,    color: "#47A248", tag: "NoSQL" },
      { name: "PostgreSQL", icon: <SiPostgresql />, color: "#336791", tag: "Relational" },
      { name: "MySQL",      icon: <SiMysql />,      color: "#00758F", tag: "SQL" },
    ],
  },
  {
    id: "ecommerce",
    label: "Commerce",
    number: "04",
    color: "#95BF47",
    skills: [
      { name: "Shopify", icon: <SiShopify />, color: "#95BF47", tag: "Liquid / CMS" },
      { name: "Stripe",  icon: <SiStripe />,  color: "#635BFF", tag: "Billing" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    number: "05",
    color: "#F05032",
    skills: [
      { name: "Git",     icon: <SiGit />,     color: "#F05032", tag: "VCS" },
      { name: "GitHub",  icon: <SiGithub />,  color: "#C0C0C0", tag: "Collaboration" },
      { name: "Postman", icon: <SiPostman />, color: "#FF6C37", tag: "API Testing" },
      { name: "Vercel",  icon: <SiVercel />,  color: "#E2E2E2", tag: "Deploy" },
    ],
  },
];

// ─── Single skill card ────────────────────────────────────────────────────────
function SkillCard({ skill }) {
  const cardRef = useRef(null);
  const lineRef = useRef(null);
  const glowRef = useRef(null);
  const iconRef = useRef(null);

  const onEnter = () => {
    gsap.to(cardRef.current, {
      y: -6,
      borderColor: skill.color + "55",
      backgroundColor: skill.color + "0D",
      duration: 0.28,
      ease: "power2.out",
    });
    gsap.to(lineRef.current, { scaleX: 1, duration: 0.35, ease: "power3.out" });
    gsap.to(glowRef.current, { opacity: 1, scale: 1.2, duration: 0.4, ease: "power2.out" });
    gsap.to(iconRef.current, { rotate: 8, scale: 1.12, duration: 0.3, ease: "back.out(2)" });
  };

  const onLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      borderColor: "rgba(255,255,255,0.07)",
      backgroundColor: "rgba(255,255,255,0.02)",
      duration: 0.35,
      ease: "power2.inOut",
    });
    gsap.to(lineRef.current, { scaleX: 0, duration: 0.25, ease: "power2.in" });
    gsap.to(glowRef.current, { opacity: 0, scale: 1, duration: 0.3 });
    gsap.to(iconRef.current, { rotate: 0, scale: 1, duration: 0.3, ease: "power2.out" });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="skill-card relative flex flex-col gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 will-change-transform cursor-default select-none"
    >
      {/* corner glow */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full opacity-0"
        style={{ background: `radial-gradient(circle, ${skill.color}28 0%, transparent 70%)` }}
      />

      {/* icon + tag row */}
      <div className="flex items-center justify-between">
        <div
          ref={iconRef}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-[22px]"
          style={{
            color: skill.color,
            background: skill.color + "18",
            border: `1px solid ${skill.color}30`,
          }}
        >
          {skill.icon}
        </div>
        <span
          className="rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.15em]"
          style={{
            color: skill.color,
            background: skill.color + "12",
            border: `1px solid ${skill.color}22`,
          }}
        >
          {skill.tag}
        </span>
      </div>

      {/* name */}
      <p className="text-[13.5px] font-semibold leading-snug tracking-tight text-white/85">
        {skill.name}
      </p>

      {/* bottom sweep line */}
      <div
        ref={lineRef}
        className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 rounded-full"
        style={{ background: `linear-gradient(to right, ${skill.color}cc, transparent)` }}
      />
    </div>
  );
}

// ─── Category section ─────────────────────────────────────────────────────────
function CategorySection({ cat }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 87%",
        toggleActions: "play none none none",
      },
    });

    tl.from(headerRef.current, { opacity: 0, x: -20, duration: 0.55, ease: "power3.out" })
      .from(
        gridRef.current?.querySelectorAll(".skill-card"),
        { opacity: 0, y: 28, stagger: 0.08, duration: 0.6, ease: "power3.out" },
        "-=0.3"
      );
  }, []);

  return (
    <div ref={sectionRef} id="skills" className="mb-4 last:mb-0">
      {/* header */}
      <div ref={headerRef} className="mb-2 flex items-center gap-3.5">
        <span
          className="font-mono text-[10px] font-bold tracking-[0.25em] opacity-50"
          style={{ color: cat.color }}
        >
          {cat.number}
        </span>

        <h2
          className="text-xl font-black tracking-tight text-white"
          style={{ letterSpacing: "-0.035em" }}
        >
          {cat.label}
        </h2>

        <div className="h-px w-6 rounded-full opacity-25" style={{ background: cat.color }} />

        <span className="font-mono text-[10px] text-white/22 tabular-nums">
          {cat.skills.length}&nbsp;skills
        </span>

        <div
          className="ml-auto h-px max-w-[100px] flex-1 rounded-full opacity-15"
          style={{ background: `linear-gradient(to right, ${cat.color}, transparent)` }}
        />
      </div>

      {/* grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
      >
        {cat.skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  );
}

// ─── Root section ─────────────────────────────────────────────────────────────
export default function SkillsSection() {
  const rootRef   = useRef(null);
  const badgeRef  = useRef(null);
  const titleRef  = useRef(null);
  const subRef    = useRef(null);
  const statsRef  = useRef(null);
  const filterRef = useRef(null);
  const divRef    = useRef(null);

  const [activeFilter, setActiveFilter] = useState("all");

  const totalSkills = CATEGORIES.reduce((n, c) => n + c.skills.length, 0);

  // hero entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(badgeRef.current, { opacity: 0, y: 22, duration: 0.65 })
        .from(titleRef.current.children, { opacity: 0, y: 44, stagger: 0.12, duration: 0.85 }, "-=0.35")
        .from(subRef.current, { opacity: 0, y: 20, duration: 0.65 }, "-=0.5")
        .from(statsRef.current.children, { opacity: 0, y: 16, stagger: 0.07, duration: 0.5 }, "-=0.4")
        .from(filterRef.current.children, { opacity: 0, y: 12, stagger: 0.06, duration: 0.45 }, "-=0.35")
        .from(divRef.current, { scaleX: 0, duration: 0.9, ease: "expo.out" }, "-=0.3");
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const visible = activeFilter === "all"
    ? CATEGORIES
    : CATEGORIES.filter((c) => c.id === activeFilter);

  return (
    <section
      ref={rootRef}
      className="relative min-h-screen overflow-hidden bg-[#060606] px-5 pt-24 pb-24 md:px-10 lg:px-20"
    >
      {/* ── ambient blobs ── */}
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(97,218,251,0.04) 0%, transparent 65%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-24 h-[440px] w-[440px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(247,223,30,0.035) 0%, transparent 65%)" }}
      />

      {/* ── grid texture ── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* ── HERO ── */}
        <div className="mb-16 text-center">

          {/* badge */}
          <div
            ref={badgeRef}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-yellow-400/20 bg-yellow-400/[0.06] px-5 py-2"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-400" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-300">
              MERN Stack Developer
            </span>
          </div>

          {/* title */}
          <h1
            ref={titleRef}
            className="mb-2 font-black leading-[0.93]  text-xl md:text-4xl text-white"
            
          >
            <span className=" font-lily">Skills &amp; <span className="text-[#b1440d]">Technologies</span></span>
            
             
            
          </h1>

          {/* subtitle */}
          <p
            ref={subRef}
            className="mx-auto max-w-md text-[15px] leading-relaxed text-white/30 md:text-base"
          >
            Full-stack MERN engineering — responsive UIs, scalable APIs,
            and production-grade deployments.
          </p>

          {/* stat chips */}
          <div
            ref={statsRef}
            className="mt-4 flex flex-wrap justify-center gap-2.5"
          >
            {[
             
              { v: "MERN", l: "Stack" },
            ].map(({ v, l }) => (
              <div
                key={l}
                className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-2"
              >
                <span className="text-[15px] font-bold text-white">{v}</span>
                <span className="text-[11px] text-white/25">{l}</span>
              </div>
            ))}
          </div>

          {/* filter pills */}
          <div
            ref={filterRef}
            className="mt-7 flex flex-wrap justify-center gap-2"
          >
            {[{ id: "all", label: "All", color: "#F7DF1E" }, ...CATEGORIES].map((c) => {
              const active = activeFilter === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveFilter(c.id)}
                  className="rounded-full border px-4 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider transition-all duration-200 hover:-translate-y-px"
                  style={{
                    borderColor: active ? c.color + "55" : "rgba(255,255,255,0.08)",
                    background:  active ? c.color + "16" : "rgba(255,255,255,0.025)",
                    color:       active ? c.color : "rgba(255,255,255,0.32)",
                  }}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div
          ref={divRef}
          className="mb-14 h-px origin-left rounded-full"
          style={{
            background:
              "linear-gradient(to right, rgba(255,255,255,0.14), rgba(255,255,255,0.04), transparent)",
          }}
        />

        {/* ── CATEGORIES ── */}
        {visible.map((cat) => (
          <CategorySection key={cat.id} cat={cat} />
        ))}

        {/* ── FOOTER ── */}
        <div className="mt-16 border-t border-white/[0.05] pt-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/15">
            Always building · Always learning
          </p>
        </div>
      </div>
    </section>
  );
}