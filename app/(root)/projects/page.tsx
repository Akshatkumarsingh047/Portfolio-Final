"use client";

import { useEffect, useRef, useState, useCallback, memo } from "react";
import { gsap } from "gsap";
import { Observer } from "gsap/Observer";

gsap.registerPlugin(Observer);

interface Project {
  title: string;
  description: string;
  stack: string[];
  github: string;
  demo: string;
  color: string;
  border: string;
  tag: string;
  icon: string;
  year: string;
}

const projects: Project[] = [
   {
    title: "Creatr App",
    description: "Ai optimized Content Creation / Blogging app.",
    stack: ["Next.js", "TypeScript", "Postgres", "Gemini", "Tailwind CSS"],
    github: "https://github.com",
    demo: "https://creatr-three.vercel.app/",
    color: "#f59e0b",
    border: "1px solid #f59e0b33",
    tag: "Full Stack · Content Creation",
    icon: "👥",
    year: "2025",
  },
 {
    title: "Job Journey",
    description: "Tack and Manage You Jobs application and Process Efficiently and Get a customized eport for the Year and Month.",
    stack: ["React","Html","Tailwind css", "javascript","Express","MongoDB"],
    github: "https://github.com/Akshatkumarsingh047/job-journey",
    demo: "https://jb-jrny.netlify.app/all-jobs",
    color: "#a855f7",
    border: "1px solid #a855f733",
    tag: "Full Stack · Job Track",
    icon: "💼",
    year: "2024",
  },
   {
    title: "Career Elevate App",
    description: "A full-featured Mern Stack App , For AI based Resume, cover letter and mock along with Industry tend Knowledge.",
    stack: ["Next.js", "Node.js", "Prisma", "Postgres", "Gemini", "Express"],
    github: "https://github.com/Akshatkumarsingh047/CAREER--COACH/tree/main",
    demo: "https://career-coach-five.vercel.app/",
    color: "#22c55e",
    border: "1px solid #22c55e33",
    tag: "Career  · Elevate",
    icon: "🏢",
    year: "2025",
  },
   {
    title: "Golf charity",
    description: "A charity based Gaming Platform , Top Lucky winners Get Huge Price Money .",
    stack: ["Node.js", "Express", "Next.js", "React", "Supabase"],
    github: "https://github.com/Akshatkumarsingh047/Golf-charity",
    demo: "https://golf-charity-gamma.vercel.app/",
    color: "#3b82f6",
    border: "1px solid #3b82f633",
    tag: "Full Stack · Mern",
    icon: "⚡",
    year: "2025",
  },
 
  
  {
    title: "Ochi web Site Clone",
    description: "Featured Frontend Design and UI .",
    stack: ["React", "GSAP", "Tailwind CSS", "Vite"],
    github: "https://github.com/Akshatkumarsingh047/ochii-clone",
    demo: "https://ochiii-clone.netlify.app/",
    color: "#ec4899",
    border: "1px solid #ec489933",
    tag: "Frontend · Design",
    icon: "🎨",
    year: "2024",
  },
  {
    title: "Refocus web Site Clone",
    description: "Featured Frontend Design and UI .",
    stack: ["React", "GSAP", "Tailwind CSS", "Vite"],
    github: "https://github.com/Akshatkumarsingh047/refokuss-clone",
    demo: "https://refokuss-clone.netlify.app/",
    color: "#48aaec",
    border: "1px solid #8f48ec33",
    tag: "Frontend · Design",
    icon: "🎨",
    year: "2024",
  },
];

const TOTAL = projects.length;

// Arc geometry — pure maths, no side-effects
function getCardGeometry(diff: number, arcR: number, stepDeg: number) {
  const abs = Math.abs(diff);
  const angleDeg = diff * stepDeg;
  const rad = (angleDeg * Math.PI) / 180;
  const tx = arcR * Math.sin(rad);
  const ty = arcR * (1 - Math.cos(rad));
  const rot = angleDeg * 0.68;
  const scale = Math.max(0.48, 1 - abs * 0.12);
  const opacity = abs < 1 ? 1 - abs * 0.42 : Math.max(0, 0.58 - (abs - 1) * 0.3);
  const blur = abs > 1.5 ? (abs - 1.5) * 3 : 0;
  const zIndex = Math.round(20 - abs * 4);
  return { tx, ty, rot, scale, opacity, blur, zIndex };
}

// Memoised card shell — only re-renders when active changes for box-shadow
const ProjectCard = memo(function ProjectCard({
  proj,
  isActive,
  cardRef,
  cardW,
  cardH,
  onClick,
}: {
  proj: Project;
  isActive: boolean;
  cardRef: (el: HTMLDivElement | null) => void;
  cardW: number;
  cardH: number;
  onClick: () => void;
}) {
  return (
    <div
      ref={cardRef}
      onClick={onClick}
      aria-label={proj.title}
      className="gpu"
      style={{
        position: "absolute",
        width: cardW,
        top: 0,
        transformOrigin: "bottom center",
        willChange: "transform, opacity, filter",
        cursor: "grab",
      }}
    >
      <div
        style={{
          height: "100%",
          borderRadius: 18,
          overflow: "hidden",
          background: "linear-gradient(135deg,#111 0%,#0c0c0c 100%)",
          border: proj.border,
          boxShadow: isActive
            ? `0 0 0 1px ${proj.color}20,0 28px 70px -18px ${proj.color}44,0 0 110px -36px ${proj.color}20`
            : "none",
          transition: "box-shadow 0.7s ease",
          position: "relative",
        }}
      >
        {/* Color bar */}
        <div style={{ height: 4, background: `linear-gradient(90deg,${proj.color},${proj.color}44)` }} />

        {/* Top glow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-36 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 80% 60% at 50% -10%,${proj.color}12,transparent)` }}
        />

        <div className="p-4 sm:p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-lg sm:text-xl flex-shrink-0"
                style={{ background: `${proj.color}15`, border: `1px solid ${proj.color}30` }}
              >
                {proj.icon}
              </div>
              <div>
                <span
                  className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                  style={{ background: `${proj.color}15`, color: proj.color }}
                >
                  {proj.tag}
                </span>
                <p className="text-zinc-600 text-xs mt-0.5 font-mono">{proj.year}</p>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="w-2 h-2 rounded-full animate-pulse mt-1 flex-shrink-0"
              style={{ background: proj.color, boxShadow: `0 0 8px ${proj.color}` }}
            />
          </div>

          <h3 className="text-white font-bold text-lg sm:text-xl font-nunito mb-2 leading-tight">{proj.title}</h3>
          <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-nunito mb-4 sm:mb-5 line-clamp-3">
            {proj.description}
          </p>

          <div className="h-px bg-white/5 mb-3 sm:mb-4" />

          <div className="flex flex-wrap gap-1.5 mb-4 sm:mb-5">
            {proj.stack.map((s) => (
              <span key={s} className="text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-0.5 rounded-full font-semibold text-zinc-400 bg-white/5 border border-white/5">
                {s}
              </span>
            ))}
          </div>

          <div className="flex gap-2 sm:gap-3">
            <a
              href={proj.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 rounded-xl border border-white/10 text-white text-xs sm:text-sm font-semibold hover:border-white/30 hover:bg-white/5 transition-colors duration-200"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub
            </a>
            <a
              href={proj.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 hover:brightness-110"
              style={{ background: `linear-gradient(135deg,${proj.color},${proj.color}cc)`, color: "#000" }}
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Live Demo
            </a>
          </div>
        </div>

        {/* Bottom shimmer */}
        <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg,transparent,${proj.color}55,transparent)` }} />
        <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-16 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 70% 100% at 50% 110%,${proj.color}10,transparent)` }} />
      </div>
    </div>
  );
});

export default function Projects() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dims, setDims] = useState({ mobile: false, tablet: false });

  const activeRef  = useRef(0);
  const posRef     = useRef(0);
  const targetRef  = useRef(0);
  const isDragging = useRef(false);
  const didDrag    = useRef(false);
  const autoTimer  = useRef<ReturnType<typeof setInterval> | null>(null);
  const ticker     = useRef<gsap.core.Tween | null>(null);
  const cardEls    = useRef<(HTMLDivElement | null)[]>([]);
  const sectionEl  = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Responsive breakpoints via ResizeObserver (avoids window.innerWidth on server)
  useEffect(() => {
    const check = (w: number) => setDims({ mobile: w < 640, tablet: w >= 640 && w < 1024 });
    check(window.innerWidth);
    const ro = new ResizeObserver(([e]) => check(e.contentRect.width));
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, []);

  const { mobile, tablet } = dims;
  const CARD_W  = mobile ? Math.min(window.innerWidth - 40, 340) : tablet ? 340 : 380;
  const CARD_H  = mobile ? 420 : 460;
  const ARC_R   = mobile ? 900 : tablet ? 1100 : 1500;
  const STEP_DEG = mobile ? 10 : tablet ? 9 : 8;

  const applyTransforms = useCallback((p: number) => {
    cardEls.current.forEach((el, i) => {
      if (!el) return;
      const diff = i - p;
      if (Math.abs(diff) > 3) { gsap.set(el, { autoAlpha: 0, pointerEvents: "none" }); return; }
      const { tx, ty, rot, scale, opacity, blur, zIndex } = getCardGeometry(diff, ARC_R, STEP_DEG);
      gsap.set(el, {
        x: tx, y: ty, rotation: rot, scale, autoAlpha: opacity,
        filter: blur > 0 ? `blur(${blur.toFixed(1)}px)` : "none",
        zIndex,
        pointerEvents: Math.abs(diff) < 0.55 ? "auto" : "none",
      });
    });
  }, [ARC_R, STEP_DEG]);

  const navigateTo = useCallback((idx: number) => {
    const n = ((idx % TOTAL) + TOTAL) % TOTAL;
    const diff = n - posRef.current;
    if (Math.abs(diff) > TOTAL / 2) posRef.current += diff > 0 ? TOTAL : -TOTAL;
    targetRef.current = n;
    activeRef.current = n;
    setActive(n);
    ticker.current?.kill();
    ticker.current = gsap.to(posRef, {
      current: n,
      duration: 0.85,
      ease: "power3.out",
      onUpdate: () => applyTransforms(posRef.current),
    });
  }, [applyTransforms]);

  const stopAuto = useCallback(() => {
    if (autoTimer.current) clearInterval(autoTimer.current);
  }, []);

  const startAuto = useCallback(() => {
    stopAuto();
    autoTimer.current = setInterval(() => navigateTo(activeRef.current + 1), 5500);
  }, [navigateTo, stopAuto]);

  // Boot
  useEffect(() => {
    applyTransforms(0);
    startAuto();
    return () => { stopAuto(); ticker.current?.kill(); };
  }, [applyTransforms, startAuto, stopAuto]);

  // GSAP Observer for drag/touch
  useEffect(() => {
    if (!containerRef.current) return;
    const obs = Observer.create({
      target: containerRef.current,
      type: "pointer,touch",
      dragMinimum: 8,
      onDragStart: () => { isDragging.current = true; didDrag.current = false; stopAuto(); ticker.current?.kill(); },
      onDrag: (self) => {
        if (!isDragging.current) return;
        didDrag.current = true;
        applyTransforms(posRef.current - self.deltaX / (CARD_W * 0.7));
      },
      onDragEnd: (self) => {
        isDragging.current = false;
        const total = self.x - self.startX;
        if (Math.abs(total) > CARD_W * 0.15) {
          navigateTo(activeRef.current + (total < 0 ? 1 : -1));
        } else {
          gsap.to(posRef, { current: targetRef.current, duration: 0.5, ease: "back.out(1.8)", onUpdate: () => applyTransforms(posRef.current) });
        }
        setTimeout(startAuto, 3000);
      },
    });
    return () => obs.kill();
  }, [CARD_W, applyTransforms, navigateTo, startAuto, stopAuto]);

  // Intersection entrance
  useEffect(() => {
    const el = sectionEl.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setVisible(true);
        gsap.fromTo(cardEls.current.filter(Boolean), { autoAlpha: 0, y: 60 }, {
          autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "expo.out",
          onComplete: () => applyTransforms(posRef.current),
        });
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [applyTransforms]);

  // Keyboard nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") { stopAuto(); navigateTo(activeRef.current - 1); setTimeout(startAuto, 3000); }
      if (e.key === "ArrowRight") { stopAuto(); navigateTo(activeRef.current + 1); setTimeout(startAuto, 3000); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [navigateTo, startAuto, stopAuto]);

  function prev() { stopAuto(); navigateTo(activeRef.current - 1); setTimeout(startAuto, 3000); }
  function next() { stopAuto(); navigateTo(activeRef.current + 1); setTimeout(startAuto, 3000); }
  function goTo(i: number) { if (didDrag.current) return; stopAuto(); navigateTo(i); setTimeout(startAuto, 3000); }

  const carouselHeight = CARD_H + (mobile ? 60 : 80);

  return (
    <section id="projects" aria-label="Featured Projects">
      {/* Wave */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" aria-hidden="true" style={{ display: "block" }}>
        <path fill="#181818" fillOpacity="1"
          d="M0,256L60,261.3C120,267,240,277,360,250.7C480,224,600,160,720,154.7C840,149,960,203,1080,186.7C1200,171,1320,85,1380,42.7L1440,0L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z" />
      </svg>

      <div className="bg-[#0a0a0a] relative overflow-hidden pb-16 sm:pb-24 pt-4">
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(#ffffff 1px,transparent 1px)", backgroundSize: "28px 28px" }} />
        <div aria-hidden="true" className="absolute top-1/3 left-1/3 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-primary/5 blur-[160px] pointer-events-none" />
        <div aria-hidden="true" className="absolute bottom-1/4 right-1/3 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-purple-500/5 blur-[140px] pointer-events-none" />

        <div ref={sectionEl} className="relative z-10">
          {/* Header */}
          <div className={`flex flex-col items-center mb-10 sm:mb-16 px-4 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <div className="mb-3 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-widest">
              Portfolio
            </div>
            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold font-nunito text-center">
              Featured{" "}
              <span className="text-primary brightness-150 relative">
                Projects
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary/40 rounded-full" />
              </span>
            </h2>
            <p className="text-zinc-500 text-xs sm:text-sm mt-4 max-w-md text-center font-nunito">
              {mobile ? "Swipe · tap · or use arrows" : "Drag · swipe · or use arrows"} &nbsp;·&nbsp; {TOTAL} projects
            </p>
          </div>

          {/* Carousel */}
          <div
            ref={containerRef}
            role="region"
            aria-label="Project carousel"
            className={`relative flex items-start justify-center transition-all duration-700 delay-200 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
            style={{ height: carouselHeight, touchAction: "none", userSelect: "none", cursor: "grab" }}
          >
            {projects.map((proj, i) => (
              <ProjectCard
                key={proj.title}
                proj={proj}
                isActive={active === i}
                cardW={CARD_W}
                cardH={CARD_H}
                cardRef={(el) => { cardEls.current[i] = el; }}
                onClick={() => goTo(i)}
              />
            ))}
          </div>

          {/* Dots */}
          <div
            role="tablist"
            aria-label="Project navigation dots"
            className={`flex sm:-mt-12 justify-center gap-2 transition-all duration-700 delay-300 ${visible ? "opacity-100" : "opacity-0"}`}
          >
            {projects.map((proj, i) => (
              <button
                key={proj.title}
                onClick={() => goTo(i)}
                role="tab"
                aria-selected={active === i}
                aria-label={`${proj.title}`}
                className="rounded-full transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                style={{ width: active === i ? 24 : 8, height: 8, background: active === i ? proj.color : "#ffffff22", boxShadow: active === i ? `0 0 10px ${proj.color}88` : "none" }}
              />
            ))}
          </div>

          {/* Arrow nav */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 mt-4 sm:mt-6">
            <button onClick={prev} aria-label="Previous project"
              className="group w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/10 text-white flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40">
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:-translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <span className="text-zinc-500 text-xs sm:text-sm font-mono tabular-nums w-14 sm:w-16 text-center">
              {String(active + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
            </span>

            <button onClick={next} aria-label="Next project"
              className="group w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/10 text-white flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40">
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {!mobile && (
            <p className="text-center text-zinc-700 text-xs mt-4 font-mono">← → keyboard navigation supported</p>
          )}
        </div>
      </div>
    </section>
  );
}