"use client";

import { useEffect, useRef, useState, memo } from "react";

const internships = [
  {
    role: "Full Stack Developer Intern",
    company: "Pexaworks",
    duration: "Nov 2025 – April 2026",
    location: "Remote",
    type: "SaaS · MERN Stack",
    color: "primary" as const,
    icon: "💼",
    points: [
      "Built and deployed scalable REST APIs using Node.js & Express with JWT-based authentication and RBAC authorization.",
      "Developed dynamic React dashboards with real-time data, improving client workflow efficiency by 40%.",
      "Integrated Razorpay payment gateway and managed end-to-end subscription flows for SaaS clients.",
      "Containerized services using Docker and deployed on AWS EC2 with CI/CD pipelines via GitHub Actions.",
    ],
    stack: ["React", "Node.js", "MongoDB", "Docker", "AWS", "JWT"],
  },
  {
    role: "Frontend Developer Intern",
    company: "Visiting Books",
    duration: "Feb 2025 – July 2025",
    location: "Onsite · Hazaribagh",
    type: "CRM · React",
    color: "amber" as const,
    icon: "🖥️",
    points: [
      "Engineered a CRM platform frontend with React & TypeScript, handling complex state via Redux Toolkit.",
      "Collaborated with backend team to design and consume REST APIs, reducing load time by 30%.",
      "Built reusable component libraries with Tailwind CSS, cutting UI development time across teams.",
      "Implemented role-based views and audit logging UI for enterprise clients with 1000+ daily active users.",
    ],
    stack: ["React", "TypeScript", "Redux", "Tailwind CSS", "REST APIs"],
  },
] as const;

type ColorKey = "primary" | "amber";

const colorMap: Record<ColorKey, { dot: string; border: string; badge: string; tag: string }> = {
  primary: {
    dot: "bg-primary",
    border: "border-primary/30 hover:border-primary/60",
    badge: "bg-primary/10 text-primary border border-primary/20",
    tag: "bg-primary/10 text-primary",
  },
  amber: {
    dot: "bg-amber-500",
    border: "border-amber-500/30 hover:border-amber-500/60",
    badge: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    tag: "bg-amber-500/10 text-amber-400",
  },
};

// Memoised card to prevent re-renders when only lineH changes
const ExperienceCard = memo(function ExperienceCard({
  job,
  visible,
  isLeft,
  delay,
  index,
}: {
  job: (typeof internships)[number];
  visible: boolean;
  isLeft: boolean;
  delay: number;
  index: number;
}) {
  const c = colorMap[job.color];
  return (
    <div
      className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Card */}
      <div className={`flex-1 ${isLeft ? "md:pr-12" : "md:pl-12"}`}>
        <div
          className={`group relative bg-white/[0.03] border ${c.border} rounded-2xl p-6 transition-all duration-300 hover:bg-white/[0.05] hover:shadow-xl`}
        >
          <div className="flex items-start justify-between gap-3 mb-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg" aria-hidden="true">{job.icon}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.badge}`}>{job.type}</span>
              </div>
              <h3 className="text-white font-bold text-lg font-nunito leading-tight">{job.role}</h3>
              <p className="text-zinc-400 text-sm font-semibold mt-0.5">{job.company}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-xs text-zinc-500 font-mono bg-white/5 px-2 py-1 rounded-lg">{job.duration}</div>
              <div className="text-xs text-zinc-600 mt-1">{job.location}</div>
            </div>
          </div>

          <div className="h-px bg-white/5 mb-4" />

          <ul className="flex flex-col gap-2.5 mb-5">
            {job.points.map((pt, j) => (
              <li key={j} className="flex items-start gap-2.5 text-sm text-zinc-400 font-nunito leading-relaxed">
                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} />
                {pt}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {job.stack.map((s) => (
              <span key={s} className={`text-xs px-2.5 py-1 rounded-full font-semibold ${c.tag}`}>{s}</span>
            ))}
          </div>

          {/* Hover corner dot */}
          <div aria-hidden="true" className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className={`absolute top-3 right-3 w-2 h-2 rounded-full ${c.dot} animate-ping`} />
            <div className={`absolute top-3 right-3 w-2 h-2 rounded-full ${c.dot}`} />
          </div>
        </div>
      </div>

      {/* Center dot (desktop) */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 flex-col items-center z-10">
        <div
          className={`w-5 h-5 rounded-full ${c.dot} ring-4 ring-[#181818] shadow-lg transition-transform duration-500 ${
            visible ? "scale-100" : "scale-0"
          }`}
          style={{ transitionDelay: `${delay + 200}ms` }}
        />
      </div>

      {/* Mobile dot */}
      <div className="md:hidden flex items-center gap-3 -mb-4">
        <div className={`w-3 h-3 rounded-full ${c.dot}`} />
        <span className="text-xs text-zinc-500 font-mono">{job.duration}</span>
      </div>

      <div className="hidden md:block flex-1" />
    </div>
  );
});

export default function Experience() {
  const [visible, setVisible] = useState<boolean[]>([false, false]);
  const [lineH, setLineH] = useState(0);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const observers = internships.map((_, i) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting)
            setVisible((prev) => { const n = [...prev]; n[i] = true; return n; });
        },
        { threshold: 0.2 }
      );
      if (cardRefs.current[i]) obs.observe(cardRefs.current[i]!);
      return obs;
    });

    // Animate timeline line with rAF (no setInterval jank)
    const lineEl = lineRef.current;
    if (lineEl) {
      const lineObs = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          lineObs.disconnect();
          const start = performance.now();
          const duration = 1400;
          const tick = (now: number) => {
            const pct = Math.min((now - start) / duration, 1);
            setLineH(pct * 100);
            if (pct < 1) rafRef.current = requestAnimationFrame(tick);
          };
          rafRef.current = requestAnimationFrame(tick);
        },
        { threshold: 0.1 }
      );
      lineObs.observe(lineEl);
      observers.push(lineObs as unknown as IntersectionObserver);
    }

    return () => {
      observers.forEach((o) => o.disconnect());
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section id="experience">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" aria-hidden="true">
        <path fill="#181818" fillOpacity="1" d="M0,32L1440,160L1440,320L0,320Z" />
      </svg>

      <div className="bg-[#181818] relative overflow-hidden pb-24 pt-4">
        {/* Background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "32px 32px" }}
        />
        <div aria-hidden="true" className="absolute top-32 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[140px] pointer-events-none" />
        <div aria-hidden="true" className="absolute bottom-20 left-1/4 w-80 h-80 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          {/* Header */}
          <div className="flex flex-col items-center mb-16">
            <div className="mb-3 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-widest">
              Career
            </div>
            <h2 className="text-white text-4xl md:text-5xl font-bold font-lily text-center">
              Work{" "}
              <span className="text-primary brightness-150 relative">
                Experience
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary/40 rounded-full" />
              </span>
            </h2>
            <p className="text-zinc-500 text-sm mt-4 max-w-md text-center font-nunito">
              1+ year of hands-on internship experience building real-world SaaS and CRM products.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative flex flex-col gap-16">
            {/* Center line */}
            <div
              ref={lineRef}
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/5"
            >
              <div
                className="w-full bg-gradient-to-b from-primary via-amber-500 to-amber-500/30 rounded-full"
                style={{ height: `${lineH}%`, transition: "height 0.05s linear" }}
              />
            </div>

            {internships.map((job, i) => (
              <div key={i} ref={(el) => { cardRefs.current[i] = el; }}>
                <ExperienceCard
                  job={job}
                  visible={visible[i]}
                  isLeft={i % 2 === 0}
                  delay={i * 150}
                  index={i}
                />
              </div>
            ))}

            {/* End node */}
            <div
              aria-hidden="true"
              className={`hidden md:flex absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-4 transition-all duration-700 delay-700 ${
                visible[1] ? "opacity-100 scale-100" : "opacity-0 scale-0"
              }`}
            >
              <div className="w-3 h-3 rounded-full bg-amber-500/50 ring-2 ring-amber-500/20" />
            </div>
          </div>

          {/* Footer CTA */}
          <div
            className={`flex justify-center mt-20 transition-all duration-700 delay-700 ${
              visible[1] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl border border-white/10 text-white text-sm font-semibold hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 font-nunito"
            >
              Open to new opportunities →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}