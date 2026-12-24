
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/mdshahariar81",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: FaLinkedinIn,
  },
  {
    name: "Email",
    href: "mailto:your-email@example.com",
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#09090B]">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-[#C6FF4D]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-16 md:px-10 lg:px-16">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/[0.08] pb-14 md:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <Link
              href="#home"
              className="inline-flex items-center gap-1 text-2xl font-bold tracking-tight text-white"
            >
              SHAHARIAR
              <span className="text-[#C6FF4D]">.</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#85858F]">
              Building digital experiences through technology,
              creativity, and continuous learning.
            </p>

            {/* Availability */}
            <div className="mt-7 flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C6FF4D] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C6FF4D]" />
              </span>

              <span className="text-xs tracking-wide text-[#A1A1AA]">
                Always learning. Always building.
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Navigation
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="group flex w-fit items-center gap-1 text-sm text-[#85858F] transition-colors duration-300 hover:text-[#C6FF4D]"
                >
                  {link.name}

                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Connect
            </h3>

            <p className="mb-6 max-w-xs text-sm leading-6 text-[#85858F]">
              Have a project or an interesting idea?
              Let's connect and build something meaningful.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target={
                      social.name === "Email" ? undefined : "_blank"
                    }
                    rel={
                      social.name === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[#A1A1AA] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6FF4D]/50 hover:bg-[#C6FF4D] hover:text-black"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-start justify-between gap-5 pt-7 sm:flex-row sm:items-center">

          <p className="text-xs text-[#71717A]">
            © {new Date().getFullYear()} Shahariar.
            All rights reserved.
          </p>

          <p className="text-xs text-[#71717A]">
            Designed & built with{" "}
            <span className="text-[#C6FF4D]">creativity</span>.
          </p>

          {/* Back to Top */}
          <Link
            href="#home"
            className="group flex items-center gap-2 text-xs font-medium text-[#A1A1AA] transition-colors duration-300 hover:text-[#C6FF4D]"
          >
            Back to top

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:border-[#C6FF4D]/50 group-hover:bg-[#C6FF4D] group-hover:text-black">
              <ArrowUp size={14} />
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
