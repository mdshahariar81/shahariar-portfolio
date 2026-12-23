
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Detect page scroll.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Prevent background scrolling while mobile menu is open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = menuOpen ? "hidden" : previousOverflow;

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // Close mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-x-0 top-0 z-[100] px-3 sm:px-6 lg:px-10"
    >
      <nav
        aria-label="Main navigation"
        className={`
          relative mx-auto mt-3 flex w-full max-w-[1440px]
          items-center justify-between gap-4
          rounded-2xl border px-4 py-3.5
          transition-all duration-300
          sm:px-6
          ${
            scrolled
              ? "border-white/10 bg-[#15151B]/95 shadow-2xl shadow-black/40 backdrop-blur-xl"
              : "border-white/10 bg-[#09090B]/95 backdrop-blur-xl"
          }
        `}
      >
        {/* Logo */}
        <Link
          href="#home"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
          aria-label="Shahariar - Home"
        >
          <span className="font-heading text-xl font-bold tracking-[-0.06em] text-white sm:text-2xl">
            SHAHARIAR
            <span className="text-[#C6FF4D]">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.15 + index * 0.08,
                duration: 0.4,
              }}
            >
              <Link
                href={link.href}
                className="
                  group relative py-2
                  text-[13px] font-medium
                  text-[#B0B0BA]
                  transition-colors duration-300
                  hover:text-white
                "
              >
                {link.name}

                <span
                  className="
                    absolute -bottom-0.5 left-0
                    h-[2px] w-0 rounded-full
                    bg-[#C6FF4D]
                    transition-all duration-300
                    group-hover:w-full
                  "
                />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="#contact"
          className="
            hidden items-center gap-2
            rounded-full bg-[#C6FF4D]
            px-5 py-3 text-sm font-bold
            text-[#09090B]
            transition-all duration-300
            hover:-translate-y-0.5
            hover:bg-[#D5FF7B]
            hover:shadow-[0_0_25px_rgba(198,255,77,0.2)]
            lg:flex
          "
        >
          Let's Talk
          <ArrowUpRight size={17} />
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="
            flex size-11 shrink-0 items-center justify-center
            rounded-xl border border-white/15
            bg-white/[0.06] text-white
            transition-all duration-300
            hover:border-[#C6FF4D]/50
            hover:text-[#C6FF4D]
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-[#C6FF4D]
            lg:hidden
          "
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-center"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{
              opacity: 0,
              y: -12,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -12,
              scale: 0.98,
            }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
            className="
              relative z-[101]
              mx-auto mt-2 w-full max-w-[1440px]
              overflow-hidden rounded-2xl
              border border-white/10
              bg-[#15151B]
              p-5 text-[#F4F4F5]
              shadow-2xl shadow-black/50
              backdrop-blur-2xl
              lg:hidden
            "
          >
            {/* Mobile Links */}
            <div className="flex flex-col">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.25,
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="
                      flex min-h-14 items-center justify-between
                      border-b border-white/[0.08]
                      py-4 text-base font-medium
                      text-[#F4F4F5]
                      transition-colors duration-200
                      hover:text-[#C6FF4D]
                    "
                  >
                    {link.name}

                    <ArrowUpRight
                      size={18}
                      className="text-[#C6FF4D]"
                    />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Mobile CTA */}
            <Link
              href="#contact"
              onClick={closeMenu}
              className="
                mt-5 flex min-h-12 items-center
                justify-center gap-2
                rounded-xl bg-[#C6FF4D]
                px-5 py-3.5
                text-sm font-bold text-[#09090B]
                transition-all duration-300
                hover:bg-[#D5FF7B]
              "
            >
              Let's Talk
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
