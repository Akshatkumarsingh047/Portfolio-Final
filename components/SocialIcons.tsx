// No interactivity needed — this can be a Server Component.
// react-icons render as inline SVGs, fully SSR-compatible.
import { FaLinkedinIn, FaInstagram, FaGithub } from "react-icons/fa";

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/akshat-kumar-singh-687107231/",
    icon: <FaLinkedinIn aria-hidden="true" />,
    label: "LinkedIn",
    bg: "bg-[#0A66C2]",
  },
  {
    href: "https://www.instagram.com/_ak.s.h.at_singh_",
    icon: <FaInstagram aria-hidden="true" />,
    label: "Instagram",
    bg: "bg-gradient-to-r from-pink-500 to-orange-500",
  },
  {
    href: "https://github.com/Akshatkumarsingh047",
    icon: <FaGithub aria-hidden="true" />,
    label: "GitHub",
    bg: "bg-black",
  },
];

export default function SocialLinks() {
  return (
    <div className="flex lg:justify-start gap-4 py-2 mb-4">
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className={`flex items-center justify-center w-11 h-11 rounded-full text-white text-lg transition-transform duration-200 hover:scale-110 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${link.bg}`}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}