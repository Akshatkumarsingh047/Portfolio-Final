import { Suspense } from "react";
import Hero from "@/components/Hero";
import About from "./about/page";
import Experience from "./experience/page";
import Projects from "./projects/page";
import Skills from "./skills/page";
import Contact from "./contact/page";



// Every section after Hero is below-the-fold → dynamic import not needed
// because Next.js App Router already code-splits by route segment.
// The real win is keeping this a pure Server Component (no "use client").
export default function HomePage() {
  return (
    <main>
      {/* Hero is LCP — render immediately, no Suspense */}
      <Hero />

      {/* Below-fold sections wrapped in Suspense for streaming */}
      <Suspense fallback={null}>
        <About />
      </Suspense>
      <Suspense fallback={null}>
        <Experience />
      </Suspense>
      <Suspense fallback={null}>
        <Projects />
      </Suspense>
      <Suspense fallback={null}>
        <Skills />
      </Suspense>
      <Suspense fallback={null}>
        <Contact />
      </Suspense>
    </main>
  );
}