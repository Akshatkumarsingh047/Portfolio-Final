"use client";

import Image from "next/image";
import { navItems } from "@/lib/constants";
import { useRef, useState, useEffect, useCallback } from "react";
import { gsap } from "gsap";

type NavItem = { name: string; href: string };

// Stable scroll handler — defined once outside component
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function NavBar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isOpen, setIsOpen] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLAnchorElement[]>([]);
  const hamburgerTopRef = useRef<HTMLSpanElement>(null);
  const hamburgerMidRef = useRef<HTMLSpanElement>(null);
  const hamburgerBotRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const isOpenRef = useRef(false); // avoids stale closure in closeMenu

  // Track active section via IntersectionObserver
  useEffect(() => {
    const ids = navItems.map((item) => item.href.replace("#", ""));
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  // Build GSAP timeline once on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(overlayRef.current, { autoAlpha: 0 });
      gsap.set(drawerRef.current, { x: "100%" });
      gsap.set(menuItemsRef.current, { x: 40, autoAlpha: 0 });

      tlRef.current = gsap
        .timeline({ paused: true })
        .to(overlayRef.current, { autoAlpha: 1, duration: 0.3, ease: "power2.out" })
        .to(drawerRef.current, { x: "0%", duration: 0.45, ease: "power4.out" }, "<0.05")
        .to(
          menuItemsRef.current,
          { x: 0, autoAlpha: 1, duration: 0.35, ease: "power3.out", stagger: 0.06 },
          "<0.15"
        )
        .to(hamburgerMidRef.current, { scaleX: 0, autoAlpha: 0, duration: 0.2, ease: "power2.inOut" }, 0)
        .to(hamburgerTopRef.current, { y: 8, rotate: 45, duration: 0.3, ease: "power2.inOut" }, 0)
        .to(hamburgerBotRef.current, { y: -8, rotate: -45, duration: 0.3, ease: "power2.inOut" }, 0);
    });
    return () => ctx.revert();
  }, []);

  const openMenu = useCallback(() => {
    isOpenRef.current = true;
    setIsOpen(true);
    document.body.style.overflow = "hidden";
    tlRef.current?.play();
  }, []);

  const closeMenu = useCallback(() => {
    tlRef.current?.reverse().then(() => {
      isOpenRef.current = false;
      setIsOpen(false);
      document.body.style.overflow = "";
    });
  }, []);

  const toggleMenu = useCallback(() => {
    isOpenRef.current ? closeMenu() : openMenu();
  }, [closeMenu, openMenu]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      scrollToSection(href.replace("#", ""));
      if (isOpenRef.current) closeMenu();
    },
    [closeMenu]
  );

  return (
    <>
      {/* ── Desktop Nav ── */}
      <nav className="hidden z-[1000] md:flex md:sticky top-0 shadow-lg bg-[#181818] h-24 w-full items-center justify-between px-12 py-4 text-xl font-nunito">
        <a href="#home" onClick={(e) => handleNavClick(e, "#home")} aria-label="Go to home">
          <Image src="/Akshat_logo.png" alt="Akshat logo" height={150} width={150} priority />
        </a>
        <nav className="flex items-center gap-6" aria-label="Primary navigation">
          {navItems.map((item: NavItem) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`capitalize font-semibold tracking-wider transition-colors duration-200 ${
                  isActive ? "text-[#f85908]" : "text-white hover:text-[#f85908]"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.name}
              </a>
            );
          })}
        </nav>
      </nav>

      {/* ── Mobile Nav ── */}
      <nav className="md:hidden sticky top-0 z-50 flex items-center justify-between bg-[#181818] h-14 px-5 shadow-lg">
        <a href="#home" onClick={(e) => handleNavClick(e, "#home")} aria-label="Go to home">
          <Image src="/Akshat_logo.png" alt="Akshat logo" height={100} width={100} priority />
        </a>

        <button
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="relative z-[110] flex flex-col justify-center items-center w-9 h-9 focus:outline-none"
        >
          <span ref={hamburgerTopRef} className="block w-6 h-[2px] bg-white rounded-full mb-[6px] origin-center" />
          <span ref={hamburgerMidRef} className="block w-6 h-[2px] bg-white rounded-full mb-[6px] origin-center" />
          <span ref={hamburgerBotRef} className="block w-6 h-[2px] bg-white rounded-full origin-center" />
        </button>

        {/* Overlay */}
        <div
          ref={overlayRef}
          onClick={closeMenu}
          aria-hidden="true"
          className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm invisible"
        />

        {/* Drawer */}
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed top-0 right-0 z-[100] h-full w-[75vw] max-w-xs bg-[#181818] shadow-2xl flex flex-col pt-20 px-8 pb-10 overflow-y-auto"
        >
          <nav className="flex flex-col gap-2 mt-4" aria-label="Mobile navigation">
            {navItems.map((item: NavItem, idx: number) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  ref={(el) => { if (el) menuItemsRef.current[idx] = el; }}
                  aria-current={isActive ? "page" : undefined}
                  className={`block py-3 px-4 rounded-lg text-lg font-semibold capitalize tracking-wide transition-colors duration-150 ${
                    isActive
                      ? "text-[#f85908] bg-[#f85908]/10"
                      : "text-white/80 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>
          <div className="mt-auto pt-8 border-t border-white/10">
            <p className="text-xs text-white/30 tracking-wider uppercase">
              © {new Date().getFullYear()} Akshat Singh
            </p>
          </div>
        </div>
      </nav>
    </>
  );
}