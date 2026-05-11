// Hero is a Server Component shell — all motion is pure CSS (no GSAP needed here).
// CSS animations are hardware-accelerated transforms only.
import Image from "next/image";
import { Heroleft } from "./Heroleft";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full bg-[#181818] overflow-hidden flex flex-col justify-center"
    >
      {/* ── Background layers (static, pointer-events-none) ── */}

      {/* Dot grid — CSS background, zero JS */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Warm ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, #f59e0b18 0%, transparent 70%)" }}
      />

      {/* Cool ambient glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, #3b82f610 0%, transparent 70%)" }}
      />

      {/* Diagonal accent stripe */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #f59e0b 0px, #f59e0b 1px, transparent 1px, transparent 60px)",
        }}
      />

      {/* ── Mobile image (top) ── */}
      <div className="md:hidden flex justify-center pt-10 pb-4 hero-fade-in">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{ boxShadow: "0 0 60px 20px #f59e0b22" }}
          />
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-full hero-spin-slow pointer-events-none"
            style={{ border: "1.5px dashed #f59e0b28" }}
          />
          <div
            className="relative rounded-full overflow-hidden"
            style={{
              width: 220,
              height: 220,
              background: "linear-gradient(135deg, #f59e0b18, #f9731610)",
              border: "2px solid #f59e0b22",
            }}
          >
            <Image
              src="/AkshatPic.png"
              alt="Akshat Singh — Full Stack Developer"
              width={220}
              height={220}
              priority
              fetchPriority="high"
              className="object-cover object-top scale-105"
            />
          </div>
        </div>
      </div>

      {/* ── Main layout ── */}
      <div className="relative z-10 flex items-center justify-center md:justify-around gap-8 px-4 md:px-8 lg:px-16 py-10 md:py-0">
        {/* Left text */}
        <Heroleft />

        {/* Right image (desktop) */}
        <div className="hidden md:flex flex-col items-center justify-center hero-fade-in" style={{ animationDelay: "0.15s" }}>
          <div className="relative hero-float">
            {/* Pulsing ring */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full hero-pulse-ring pointer-events-none"
              style={{ border: "1.5px solid #f59e0b40" }}
            />
            {/* Spinning dashed ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full hero-spin-slow pointer-events-none"
              style={{ border: "1px dashed #f59e0b25" }}
            />
            {/* Counter-spin ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-12 rounded-full pointer-events-none hero-spin-reverse"
              style={{ border: "1px dashed #3b82f618" }}
            />
            {/* Glow halo */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{ boxShadow: "0 0 90px 30px #f59e0b1a, 0 0 200px 60px #f59e0b0a" }}
            />

            {/* Image */}
            <div
              className="relative p-2 overflow-hidden"
              style={{
                width: 380,
                height: 420,
                borderRadius: "48% 52% 44% 56% / 52% 46% 54% 48%",
                background: "linear-gradient(160deg, #f59e0b14 0%, #18181800 60%)",
                border: "1.5px solid #f59e0b1a",
              }}
            >
              <Image
                src="/AkshatPic.png"
                alt="Akshat Singh — Full Stack Developer"
                width={420}
                height={460}
                priority
                fetchPriority="high"
                className="object-cover object-top scale-[1.04] -translate-y-1"
              />
              {/* Bottom fade overlay */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
                style={{ background: "linear-gradient(to top, #181818cc, transparent)" }}
              />
            </div>

            {/* Badge — Open to Work */}
            <div
              className="absolute -top-3 -right-4 hero-fade-in-up"
              style={{ animationDelay: "0.9s" }}
            >
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold font-nunito"
                style={{
                  background: "rgba(24,24,24,0.85)",
                  border: "1px solid #f59e0b33",
                  backdropFilter: "blur(10px)",
                  color: "#f59e0b",
                  boxShadow: "0 4px 24px #f59e0b18",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Open to Work
              </div>
            </div>

            {/* Badge — Experience */}
            <div
              className="absolute -bottom-2 -left-6 hero-fade-in-up"
              style={{ animationDelay: "1.05s" }}
            >
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-2xl text-xs font-nunito font-semibold"
                style={{
                  background: "rgba(24,24,24,0.85)",
                  border: "1px solid #ffffff12",
                  backdropFilter: "blur(10px)",
                  color: "#e4e4e7",
                  boxShadow: "0 4px 24px #00000044",
                }}
              >
                <span className="text-lg">⚡</span>
                <div>
                  <p className="text-[10px] text-zinc-500 leading-none mb-0.5">Experience</p>
                  <p className="text-white font-bold leading-none">1+ Years</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Scroll hint ── */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 hero-fade-in"
        style={{ animationDelay: "1.2s" }}
      >
        <span className="text-zinc-600 text-[10px] uppercase tracking-[0.2em] font-nunito">Scroll</span>
        <div
          className="w-px h-10 hero-float"
          style={{ background: "linear-gradient(to bottom, #f59e0b55, transparent)" }}
        />
      </div>

      {/* ── Pure CSS keyframes (no JS needed) ── */}
      <style>{`
        @keyframes hero-fade-in-up {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes hero-float {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-14px); }
        }
        @keyframes hero-spin-slow  { to { transform: rotate(360deg); } }
        @keyframes hero-spin-rev   { to { transform: rotate(-360deg); } }
        @keyframes hero-pulse-ring {
          0%   { transform: scale(1);   opacity: 0.6; }
          100% { transform: scale(1.9); opacity: 0; }
        }
        .hero-fade-in-up  { animation: hero-fade-in-up  0.65s cubic-bezier(0.22,1,0.36,1) both; }
        .hero-fade-in     { animation: hero-fade-in    0.65s ease both; }
        .hero-float       { animation: hero-float        5s ease-in-out infinite; }
        .hero-spin-slow   { animation: hero-spin-slow   18s linear infinite; }
        .hero-spin-reverse{ animation: hero-spin-rev    28s linear infinite; }
        .hero-pulse-ring  { animation: hero-pulse-ring   2s ease-out infinite; }
      `}</style>
    </section>
  );
}