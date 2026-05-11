"use client";
import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── social links ──────────────────────────────────────────────────────── */
const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/Akshatkumarsingh047/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/akshat-kumar-singh-687107231/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  
  {
    label: "Email",
    href: "mailto:akshatkumarsingh047@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
];

/* ─── info cards ─────────────────────────────────────────────────────────── */
const INFO = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: "Location",
    value: "Dhanbad, Jharkhand, India",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Response Time",
    value: "Within 24 hours",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
      </svg>
    ),
    label: "Open For",
    value: "Freelance , Full-time & Internships",
  },
];

/* ─── ember canvas ───────────────────────────────────────────────────────── */
function EmberBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);
    const embers = Array.from({ length: 40 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(Math.random() * 0.35 + 0.08),
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.45 + 0.12,
      flicker: Math.random() * Math.PI * 2,
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < embers.length; i++) {
        for (let j = i + 1; j < embers.length; j++) {
          const dx = embers[i].x - embers[j].x, dy = embers[i].y - embers[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(245,158,11,${0.05 * (1 - d / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(embers[i].x, embers[i].y);
            ctx.lineTo(embers[j].x, embers[j].y);
            ctx.stroke();
          }
        }
      }
      embers.forEach((e) => {
        e.flicker += 0.04;
        const a = e.alpha * (0.75 + 0.25 * Math.sin(e.flicker));
        const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 2.5);
        g.addColorStop(0, `rgba(251,191,36,${a})`);
        g.addColorStop(0.5, `rgba(245,158,11,${a * 0.5})`);
        g.addColorStop(1, "rgba(180,83,9,0)");
        ctx.beginPath(); ctx.arc(e.x, e.y, e.r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.fill();
        e.x += e.vx; e.y += e.vy;
        if (e.y < -8) { e.y = H + 5; e.x = Math.random() * W; }
        if (e.x < 0 || e.x > W) e.vx *= -1;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.6 }} />;
}

/* ─── field component ───────────────────────────────────────────────────── */
function Field({
  label, name, type = "text", placeholder, value, onChange, error, multiline = false,
}: {
  label: string; name: string; type?: string; placeholder: string;
  value: string; onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string; multiline?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const borderColor = error ? "#f43f5e" : focused ? "#f59e0b" : "#27272a";
  const glowColor   = error ? "#f43f5e30" : focused ? "#f59e0b22" : "transparent";

  const shared = {
    name, value, onChange, placeholder,
    onFocus: () => setFocused(true),
    onBlur:  () => setFocused(false),
    style: {
      background: "#0d0d0d",
      border: `1px solid ${borderColor}`,
      boxShadow: focused || error ? `0 0 0 3px ${glowColor}` : "none",
      transition: "border-color 0.2s, box-shadow 0.2s",
      color: "#f5f5f5",
      outline: "none",
    } as React.CSSProperties,
    className: "w-full rounded-xl px-4 py-3 text-sm font-mono placeholder-zinc-700 resize-none",
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500 font-mono">
        {label}
      </label>
      {multiline
        ? <textarea {...shared} rows={5} />
        : <input {...shared} type={type} />
      }
      {error && (
        <p className="text-[11px] font-mono text-rose-500 mt-0.5">{error}</p>
      )}
    </div>
  );
}

/* ─── main component ─────────────────────────────────────────────────────── */
type FormState = { name: string; email: string; message: string };
type Status = "idle" | "loading" | "success" | "error";

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef    = useRef<HTMLDivElement>(null);
  const rightRef   = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  /* entrance animation */
  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(leftRef.current,
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 0.9, ease: "expo.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 72%" } }
      );
      gsap.fromTo(rightRef.current,
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.9, delay: 0.1, ease: "expo.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 72%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim())                     e.name    = "Name is required.";
    if (!form.email.trim())                    e.email   = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                                               e.email   = "Enter a valid email address.";
    if (!form.message.trim())                  e.message = "Message cannot be empty.";
    else if (form.message.trim().length < 10)  e.message = "Message too short (min 10 chars).";
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((er) => ({ ...er, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus("loading");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Failed to send. Please try again.");
    }
  };

  return (
    <section id="contact" ref={sectionRef}>
      {/* top wave */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 72" aria-hidden
        style={{ display: "block", background: "#080808" }}>
        <path fill="#111111" d="M0,36 C360,72 1080,0 1440,36 L1440,72 L0,72 Z" />
      </svg>

      <div className="bg-[#111111] relative overflow-hidden py-20 sm:py-28">
        <EmberBg />

        {/* amber glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 65% 50% at 50% 50%,rgba(245,158,11,0.05),transparent)" }} />

        {/* grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.02]"
          style={{
            backgroundImage: "linear-gradient(#f59e0b 1px,transparent 1px),linear-gradient(90deg,#f59e0b 1px,transparent 1px)",
            backgroundSize: "64px 64px",
          }} />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-amber-400/20 bg-amber-400/[0.06]">
              <span className="text-amber-400 text-xs font-mono animate-pulse">◉</span>
              <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest">Let's Talk</span>
            </div>
            <h2 className="text-white text-2xl sm:text-3xl font-lily  font-bold mb-4"
              style={{ letterSpacing: "-0.02em" }}>
              Get In{" "}
              <span className="text-2xl md:3xl text-[#b1440d]">
                Touch
                <span className="absolute -bottom-1 left-0 w-full h-[2px] rounded-full"
                 />
              </span>
            </h2>
            <p className="text-zinc-500 text-sm max-w-sm mx-auto leading-relaxed">
              Have a project in mind or just want to say hello? Drop me a message — I read every one.
            </p>
          </div>

          {/* two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">

            {/* ── LEFT: info ── */}
            <div ref={leftRef} className="lg:col-span-2 flex flex-col gap-6" style={{ opacity: 0 }}>

              {/* info cards */}
              <div className="flex flex-col gap-3">
                {INFO.map((item) => (
                  <div key={item.label}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.05] bg-black/30 backdrop-blur-sm group hover:border-amber-400/20 transition-colors duration-300">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-amber-400"
                      style={{ background: "#f59e0b12", border: "1px solid #f59e0b25" }}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-zinc-600 text-[10px] font-mono uppercase tracking-widest">{item.label}</p>
                      <p className="text-zinc-200 text-sm font-medium mt-0.5">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* divider */}
              <div className="h-px w-full" style={{ background: "linear-gradient(90deg,#f59e0b22,transparent)" }} />

              {/* socials */}
              <div>
                <p className="text-zinc-600 text-[10px] uppercase tracking-widest font-mono mb-3">Find me on</p>
                <div className="flex items-center gap-2 flex-wrap">
                  {SOCIALS.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/[0.06] bg-black/30 text-zinc-400 hover:text-amber-400 hover:border-amber-400/25 transition-all duration-200 text-xs font-mono group">
                      <span className="transition-transform duration-200 group-hover:scale-110">{s.icon}</span>
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* availability badge */}
              <div className="p-4 rounded-2xl border border-amber-400/15 bg-amber-400/[0.04]">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse flex-shrink-0"
                    style={{ boxShadow: "0 0 6px #f59e0b" }} />
                  <span className="text-amber-400 text-xs font-mono font-semibold">Available for work</span>
                </div>
                <p className="text-zinc-600 text-xs leading-relaxed pl-4">
                  Currently open to freelance projects and full-time opportunities.
                </p>
              </div>
            </div>

            {/* ── RIGHT: form ── */}
            <div ref={rightRef} className="lg:col-span-3" style={{ opacity: 0 }}>
              <div className="p-6 sm:p-8 rounded-2xl border border-white/[0.06] bg-black/40 backdrop-blur-sm relative overflow-hidden">

                {/* corner accent */}
                <div className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
                  style={{ background: "radial-gradient(circle at top right,#f59e0b0a,transparent 70%)" }} />

                {status === "success" ? (
                  /* ── success state ── */
                  <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mb-2"
                      style={{ background: "#f59e0b15", border: "1px solid #f59e0b35", boxShadow: "0 0 30px #f59e0b18" }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth={2} className="w-7 h-7">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <h3 className="text-white font-bold text-xl">Message Sent!</h3>
                    <p className="text-zinc-500 text-sm max-w-xs">
                      Thanks for reaching out. I'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-4 px-5 py-2 rounded-xl text-xs font-mono font-semibold text-amber-400 border border-amber-400/25 hover:bg-amber-400/10 transition-colors duration-200">
                      Send another →
                    </button>
                  </div>
                ) : (
                  /* ── form ── */
                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                    <div className="mb-1">
                      <h3 className="text-white font-bold text-lg tracking-tight">Send a message</h3>
                      <p className="text-zinc-600 text-xs font-mono mt-0.5">All fields are required</p>
                    </div>

                    <Field label="Your Name" name="name" placeholder="John Doe"
                      value={form.name} onChange={handleChange} error={errors.name} />

                    <Field label="Email Address" name="email" type="email" placeholder="john@example.com"
                      value={form.email} onChange={handleChange} error={errors.email} />

                    <Field label="Message" name="message" placeholder="Tell me about your project or just say hi…"
                      value={form.message} onChange={handleChange} error={errors.message} multiline />

                    {/* server error */}
                    {status === "error" && serverError && (
                      <div className="flex items-start gap-2 px-4 py-3 rounded-xl border border-rose-500/25 bg-rose-500/[0.06]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#f43f5e" strokeWidth={2} className="w-4 h-4 flex-shrink-0 mt-0.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                        </svg>
                        <p className="text-rose-400 text-xs font-mono">{serverError}</p>
                      </div>
                    )}

                    {/* submit */}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full py-3.5 rounded-xl font-semibold text-sm font-mono tracking-wide relative overflow-hidden group transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                      style={{
                        background: "linear-gradient(135deg,#f59e0b,#d97706)",
                        color: "#080808",
                        boxShadow: "0 0 20px #f59e0b30",
                      }}
                      onMouseEnter={(e) => gsap.to(e.currentTarget, { boxShadow: "0 0 32px #f59e0b50", duration: 0.2 })}
                      onMouseLeave={(e) => gsap.to(e.currentTarget, { boxShadow: "0 0 20px #f59e0b30", duration: 0.2 })}
                    >
                      {status === "loading" ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                          </svg>
                          Sending…
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          Send Message
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                          </svg>
                        </span>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom wave */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 72" aria-hidden
        style={{ display: "block", background: "#111111" }}>
        <path fill="#080808" d="M0,36 C360,0 1080,72 1440,36 L1440,72 L0,72 Z" />
      </svg>
    </section>
  );
};

export default Contact;