"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import SocialLinks from "./SocialIcons";

// TextType uses GSAP + interval — dynamic import keeps it out of the main bundle
// until the client renders this component
const TextType = dynamic(() => import("./TextType"), {
  ssr: false,
  loading: () => (
    <span className="text-primary brightness-110 font-bold font-nunito capitalize text-xl md:text-2xl lg:text-3xl">
      Full Stack Developer
    </span>
  ),
});

const ROLES = ["Full Stack Developer", "MERN Stack Developer", "Frontend Developer!"];

export function Heroleft() {
  return (
    <div className="relative flex flex-col items-start lg:w-1/2 pl-6 md:pl-8 space-y-6 font-nunito">

      {/* Greeting chip */}
      <div className="flex items-center gap-2 hero-fade-in-up" style={{ animationDelay: "0.1s" }}>
        <span className="inline-block w-6 h-px bg-primary/60" />
        <span className="text-primary/80 text-xs font-semibold uppercase tracking-[0.25em] font-nunito">
          Available for Opportunities
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      </div>

      {/* Name block */}
      <div className="space-y-1 hero-fade-in-up" style={{ animationDelay: "0.22s" }}>
        <p className="text-zinc-500 text-sm font-nunito tracking-widest uppercase">Hi there, I&apos;m</p>
        <h1 className="font-indie font-extrabold leading-none">
          <span className="text-white text-5xl md:text-6xl lg:text-7xl tracking-tight">Akshat </span>
          <span
            className="text-5xl md:text-6xl lg:text-7xl tracking-tight"
            style={{
              background: "linear-gradient(90deg, var(--color-primary, #f59e0b) 0%, #fbbf24 50%, #f97316 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Singh
          </span>
        </h1>
      </div>

      {/* Typing role */}
      <div className="flex items-center gap-3 hero-fade-in-up" style={{ animationDelay: "0.36s" }}>
        <span className="text-zinc-400 font-nunito text-xl md:text-2xl font-semibold uppercase tracking-wider">
          I&apos;m a
        </span>
        <TextType
          className="text-primary brightness-110 font-bold font-nunito capitalize text-xl md:text-2xl lg:text-3xl"
          text={ROLES}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor
          cursorCharacter="|"
          deletingSpeed={50}
          cursorBlinkDuration={0.5}
        />
      </div>

      {/* Short bio */}
      <p
        className="text-zinc-500 text-sm md:text-base font-nunito leading-relaxed max-w-md hero-fade-in-up"
        style={{ animationDelay: "0.46s" }}
      >
        Building fast, scalable web apps with clean code and thoughtful UX.
        Passionate about turning ideas into polished digital experiences.
      </p>

      {/* Social links */}
      <div className="hero-fade-in-up" style={{ animationDelay: "0.56s" }}>
        <SocialLinks />
      </div>

      {/* CTA buttons */}
      <div className="flex items-center gap-4 pt-1 hero-fade-in-up" style={{ animationDelay: "0.68s" }}>
        <Link
          href="https://drive.google.com/file/d/1DHcEymjASllF1RxpV36Zjd9z0LFmWYr9/view?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button
            className="group relative overflow-hidden px-7 py-3 rounded-full text-sm md:text-base font-bold font-nunito tracking-wide transition-transform duration-300 hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #f59e0b, #f97316)",
              color: "#0a0a0a",
              boxShadow: "0 0 28px #f59e0b44",
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                  d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
              Resume
            </span>
            {/* Shine sweep — transform only, GPU-accelerated */}
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
            />
          </button>
        </Link>

        <Link href="#contact">
          <button
            className="group relative overflow-hidden px-7 py-3 rounded-full text-sm md:text-base font-bold font-nunito tracking-wide transition-transform duration-300 hover:scale-105 active:scale-95 border border-white/15 text-white hover:border-primary/50 hover:text-primary"
            style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(8px)" }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Contact
            </span>
          </button>
        </Link>
      </div>

      {/* Decorative left line */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute -left-4 top-8 bottom-8 w-px hero-fade-in"
        style={{
          animationDelay: "0.8s",
          background: "linear-gradient(to bottom, transparent, #f59e0b33, transparent)",
        }}
      />
    </div>
  );
}