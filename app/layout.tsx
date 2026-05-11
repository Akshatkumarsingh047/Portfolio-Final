import type { Metadata, Viewport } from "next";
import { Inter, Lily_Script_One, Nunito, Indie_Flower } from "next/font/google";
import "./globals.css";

// Font subsetting with display:swap for no FOIT
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const lily = Lily_Script_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-lily",
  display: "swap",
  preload: false,
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
  preload: true,
});

const indie = Indie_Flower({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-indie",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Akshat Singh | Full Stack Developer",
    template: "%s | Akshat Singh",
  },
  description:
    "Full Stack MERN Developer building fast, scalable web apps. Available for freelance and full-time opportunities.",
  keywords: ["Full Stack Developer", "MERN", "React", "Next.js", "Node.js", "TypeScript"],
  authors: [{ name: "Akshat Singh" }],
  creator: "Akshat Singh",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Akshat Singh | Full Stack Developer",
    description: "Full Stack MERN Developer — React, Next.js, Node.js, MongoDB.",
    siteName: "Akshat Singh Portfolio",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#181818",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lily.variable} ${nunito.variable} ${indie.variable} dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}