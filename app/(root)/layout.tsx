import NavBar from "@/components/NavBar";
import type { ReactNode } from "react";

// NavBar is a client component; layout itself stays a Server Component
export default function RootGroupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <NavBar />
      {children}
    </>
  );
}