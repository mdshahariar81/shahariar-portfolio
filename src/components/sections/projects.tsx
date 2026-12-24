
"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
} from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Layers3,
  MoveRight,
  Sparkles,
} from "lucide-react";

const PROJECTS = [
  {
    number: "01",
    name: "PROZYN AI",
    category: "AI COMPANION",
    description:
      "An intelligent AI companion desktop experience designed for natural interaction, personalization and productivity.",
    image: "/prozyn-ai.png",
    technologies: ["React", "TypeScript", "Tauri", "AI"],
    color: "#A78BFA",
  },
  {
    number: "02",
    name: "JingCraft AI",
    category: "AI & CREATIVE TECHNOLOGY",
    description:
      "An AI-powered platform that explores traditional Chinese ceramic art through image analysis, pattern discovery and 3D visualization.",
    image: "/jingcraft-ai.png",
    technologies: ["React", "TypeScript", "Computer Vision", "3D"],
    color: "#C6FF4D",
  },
  {
    number: "03",
    name: "OpenCVMaker",
    category: "AI & PRODUCTIVITY",
    description:
      "An intelligent CV creation platform designed to help users build professional resumes with structured information and modern templates.",
    image: "/opencvmaker.png",
    technologies: ["Next.js", "TypeScript", "Prisma", "AI"],
    color: "#A78BFA",
  },
  {
    number: "04",
    name: "SkillMatch AI",
    category: "CAREER INTELLIGENCE",
    description:
      "An AI-powered career intelligence platform that helps users analyze skills, understand career opportunities and discover suitable jobs.",
    image: "/skillmatch-ai.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "AI"],
    color: "#C6FF4D",
  },
  {
    number: "05",
    name: "Movezora ERP",
    category: "BUSINESS & ERP",
    description:
      "A business management system for wholesale and retail operations, including purchasing, inventory, suppliers, sales and financial reporting.",
    image: "/movezora-erp.png",
    technologies: ["React", "TypeScript", "Prisma", "PostgreSQL"],
    color: "#A78BFA",
  },
  {
    number: "06",
    name: "Robotics & Embedded Systems",
    category: "ROBOTICS & ENGINEERING",
    description:
      "Exploring robotics, embedded systems, hardware integration and practical automation through engineering experiments.",
    image: "/robotics-embedded.png",
    technologies: ["Arduino", "C++", "IoT", "Embedded Systems"],
    color: "#C6FF4D",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const galleryViewportRef = useRef<HTMLDivElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);

  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const mobileViewportRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const [distance, setDistance] = useState(0);
  const [mobileDistance, setMobileDistance] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: mobileScrollRef,
    offset: ["start start", "end end"],
  });

  const mobileHorizontalX = useTransform(
    mobileScrollProgress,
    [0, 1],
    [0, reduceMotion ? 0 : -mobileDistance]
  );

  useLayoutEffect(() => {
    const measureGallery = () => {
      const track = galleryTrackRef.current;
      const viewport = galleryViewportRef.current;

      if (track && viewport) {
        setDistance(
          Math.max(0, track.scrollWidth - viewport.clientWidth)
        );
      }

      const mobileTrack = mobileTrackRef.current;
      const mobileViewport = mobileViewportRef.current;

      if (mobileTrack && mobileViewport) {
        setMobileDistance(
          Math.max(0, mobileTrack.scrollWidth - mobileViewport.clientWidth)
        );
      }
    };

    measureGallery();

    const observer = new ResizeObserver(measureGallery);

    [
      galleryTrackRef.current,
      galleryViewportRef.current,
      mobileTrackRef.current,
      mobileViewportRef.current,
    ].forEach((element) => {
      if (element) observer.observe(element);
    });

    window.addEventListener("resize", measureGallery);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureGallery);
    };
  }, []);

  const horizontalX = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduceMotion ? 0 : -distance]
  );

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    // On mobile/tablet, the swipe gallery controls the active project.
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;

    const nextIndex = Math.min(
      PROJECTS.length - 1,
      Math.max(0, Math.floor(progress * PROJECTS.length))
    );

    setActiveIndex(nextIndex);
  });

  useMotionValueEvent(mobileScrollProgress, "change", (progress) => {
    if (typeof window === "undefined" || window.innerWidth >= 1024) return;

    const nextIndex = Math.min(
      PROJECTS.length - 1,
      Math.max(0, Math.floor(progress * PROJECTS.length))
    );

    setActiveIndex(nextIndex);
  });

  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#09090B]"
    >
      {/* SECTION HEADING */}

      <div className="relative px-5 pb-12 pt-24 text-center sm:px-8 sm:pb-16 sm:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-5 text-[10px] font-semibold tracking-[0.32em] text-[#C6FF4D] sm:text-[11px]"
        >
          SELECTED WORKS & EXPERIMENTS
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold tracking-tight text-[#F4F4F5] sm:text-5xl md:text-7xl"
        >
          Things I&apos;ve Built
          <span className="text-[#C6FF4D]">.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#85858F]"
        >
          A journey through ideas, technology, creativity and innovation.
        </motion.p>
      </div>

      {/* DESKTOP SCROLL EXPERIENCE */}

      <div
        className="relative hidden lg:block"
        style={{
          height: reduceMotion ? "auto" : "350vh",
        }}
      >
        <div
            className={
                reduceMotion
                ? "relative"
                : "sticky top-0 flex h-screen w-full items-center"
            }
            >
          <div className="mx-auto grid w-full max-w-[1600px] grid-cols-[minmax(280px,0.82fr)_minmax(0,1.6fr)] items-center gap-5 px-6 py-8 xl:gap-7 xl:px-10">

            {/* LEFT INFORMATION PANEL */}

            <motion.aside
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative flex h-[min(72vh,650px)] flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.09] bg-[radial-gradient(ellipse_at_top_left,rgba(198,255,77,0.055),transparent_45%),#101013] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.3)] xl:p-8"
            >
              <div>
                {/* PANEL LABEL */}

                <div className="mb-10 flex items-center gap-3">
                  <Layers3
                    size={17}
                    className="text-[#C6FF4D]"
                  />

                  <span className="text-[10px] font-semibold tracking-[0.24em] text-[#85858F]">
                    PROJECT ARCHIVE
                  </span>
                </div>

                {/* PROJECT NUMBER */}

                <div className="mb-6">
                  <span className="inline-flex rounded-lg border border-white/10 bg-white/[0.035] px-3.5 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#C6FF4D]">
                    PROJECT {activeProject.number} / 06
                  </span>
                </div>

                {/* PROJECT NAME */}

                <motion.div
                  key={activeProject.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <h3 className="text-3xl font-bold leading-tight tracking-tight text-[#F4F4F5] xl:text-[40px]">
                    {activeProject.name}
                    <span style={{ color: activeProject.color }}>
                      .
                    </span>
                  </h3>

                  <p className="mt-3 text-[9px] font-semibold tracking-[0.23em] text-[#85858F]">
                    {activeProject.category}
                  </p>
                </motion.div>

                {/* PROJECT DETAILS */}

                <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5">
                  <p className="mb-4 text-[9px] font-semibold tracking-[0.22em] text-[#C6FF4D]">
                    PROJECT DETAILS
                  </p>

                  <motion.p
                    key={activeProject.description}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-[13px] leading-7 text-[#A1A1AA]"
                  >
                    {activeProject.description}
                  </motion.p>
                </div>
              </div>

              {/* TECHNOLOGIES AND PROGRESS */}

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5">
                <p className="mb-4 text-[9px] font-semibold tracking-[0.22em] text-[#C6FF4D]">
                  USED TECHNOLOGIES
                </p>

                <div className="flex flex-wrap gap-2">
                  {activeProject.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 text-[10px] text-[#B4B4BD]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-7">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[9px] font-semibold tracking-[0.2em] text-[#85858F]">
                      PROJECT PROGRESS
                    </span>

                    <span className="text-[10px] font-semibold text-[#C6FF4D]">
                      {activeProject.number} / 06
                    </span>
                  </div>

                  <div className="flex gap-1.5">
                    {PROJECTS.map((project, index) => (
                      <div
                        key={project.number}
                        className="h-[4px] flex-1 overflow-hidden rounded-full bg-white/10"
                      >
                        <motion.div
                          className="h-full rounded-full bg-[#C6FF4D]"
                          animate={{
                            width: index <= activeIndex ? "100%" : "0%",
                          }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* DECORATIVE GLOW */}

              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#A78BFA]/[0.06] blur-[70px]" />
            </motion.aside>

            {/* RIGHT HORIZONTAL GALLERY */}

            <div
              ref={galleryViewportRef}
              className="relative min-w-0 overflow-hidden"
            >
              <motion.div
                ref={galleryTrackRef}
                style={reduceMotion ? undefined : { x: horizontalX }}
                className="flex w-max items-center gap-6 py-5 xl:gap-8"
              >
                {PROJECTS.map((project, index) => (
                  <article
                    key={project.number}
                    className="group w-[clamp(340px,39vw,590px)] shrink-0"
                  >
                    {/* LANDSCAPE IMAGE */}

                    <div className="relative aspect-video overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#111114] shadow-[0_18px_55px_rgba(0,0,0,0.28)] transition-all duration-500 group-hover:border-[#C6FF4D]/25">
                      <Image
                        src={project.image}
                        alt={`${project.name} project preview`}
                        fill
                        priority={index === 0}
                        sizes="(min-width: 1280px) 590px, 39vw"
                        className="object-contain transition-transform duration-700 group-hover:scale-[1.025]"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/[0.04]" />

                      <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-2 backdrop-blur-md">
                        <span className="text-[9px] font-semibold tracking-[0.16em] text-white">
                          {project.category}
                        </span>
                      </div>

                      <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[#C6FF4D] group-hover:text-[#C6FF4D]">
                        <ArrowUpRight size={18} />
                      </div>

                      <div className="absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-2 backdrop-blur-md">
                        <span className="text-[10px] font-medium tracking-[0.16em] text-white">
                          {project.number} / 06
                        </span>
                      </div>
                    </div>

                    {/* IMAGE CAPTION */}

                    <div className="mt-5 flex items-start justify-between gap-4 border-b border-white/[0.09] pb-5">
                      <div>
                        <p className="mb-2 text-[9px] font-semibold tracking-[0.2em] text-[#85858F]">
                          FEATURED PROJECT
                        </p>

                        <h4 className="text-xl font-semibold tracking-tight text-[#F4F4F5] xl:text-2xl">
                          {project.name}
                          <span style={{ color: project.color }}>.</span>
                        </h4>
                      </div>

                      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#C6FF4D] transition-all duration-300 group-hover:border-[#C6FF4D]/40 group-hover:bg-[#C6FF4D]/10">
                        <MoveRight size={16} />
                      </span>
                    </div>
                  </article>
                ))}

                {/* END CARD */}

                <div className="flex w-[300px] shrink-0 flex-col justify-center px-5">
                  <span className="mb-5 text-4xl text-[#C6FF4D]">
                    ✳
                  </span>

                  <p className="text-[10px] font-semibold tracking-[0.25em] text-[#85858F]">
                    THE JOURNEY CONTINUES
                  </p>

                  <h3 className="mt-4 text-3xl font-bold text-[#F4F4F5]">
                    More to Build
                    <span className="text-[#C6FF4D]">.</span>
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#85858F]">
                    More ideas, experiments and meaningful products are on the way.
                  </p>

                  <ArrowDownRight
                    size={28}
                    className="mt-8 text-[#C6FF4D]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE: VERTICAL SCROLL DRIVES THE PINNED HORIZONTAL GALLERY */}

      <div
        ref={mobileScrollRef}
        className="relative lg:hidden"
        style={{
          height: `calc(100svh + ${reduceMotion ? 0 : mobileDistance}px)`,
        }}
      >
        <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-start overflow-hidden px-4 pb-4 pt-[88px] sm:px-8 sm:pt-[96px]">
          <div className="mx-auto flex h-full w-full max-w-2xl flex-col gap-3">
            {/* COMPACT PROJECT INFORMATION */}

            <motion.div
              key={activeProject.number + "-mobile-content"}
              initial={{ opacity: 0.85, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="relative shrink-0 overflow-hidden rounded-[22px] border border-white/[0.09] bg-[radial-gradient(ellipse_at_top_right,rgba(167,139,250,0.10),transparent_48%),#101013] p-4 shadow-[0_18px_55px_rgba(0,0,0,0.25)] sm:p-5"
            >
              <div className="pointer-events-none absolute -bottom-16 -left-12 h-36 w-36 rounded-full bg-[#C6FF4D]/[0.045] blur-[55px]" />

              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Layers3 size={15} className="text-[#C6FF4D]" />
                    <span className="text-[9px] font-semibold tracking-[0.2em] text-[#85858F]">
                      PROJECT ARCHIVE
                    </span>
                  </div>

                  <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] font-semibold tabular-nums text-[#C6FF4D]">
                    {activeProject.number} / 06
                  </span>
                </div>

                <h3 className="mt-4 text-[clamp(25px,6.5vw,36px)] font-bold leading-tight tracking-tight text-[#F4F4F5]">
                  {activeProject.name}
                  <span style={{ color: activeProject.color }}>.</span>
                </h3>

                <p className="mt-1.5 text-[8px] font-semibold tracking-[0.16em] text-[#85858F]">
                  {activeProject.category}
                </p>

                <div className="mt-3">
                  <p className="mb-1.5 text-[8px] font-semibold tracking-[0.2em] text-[#C6FF4D]">
                    PROJECT DETAILS
                  </p>
                  <p className="line-clamp-3 text-[11px] leading-[1.65] text-[#B4B4BD] sm:text-xs">
                    {activeProject.description}
                  </p>
                </div>

                <div className="mt-3">
                  <p className="mb-2 text-[8px] font-semibold tracking-[0.2em] text-[#C6FF4D]">
                    USED TECHNOLOGIES
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1.5 text-[9px] text-[#D4D4D8]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* HORIZONTAL TRACK - MOVED BY NORMAL VERTICAL PAGE SCROLL */}

            <div className="flex min-h-0 flex-1 flex-col justify-center">
              <div className="mb-2 flex shrink-0 items-center justify-between">
                <p className="text-[9px] font-semibold tracking-[0.2em] text-[#85858F]">
                  PROJECT GALLERY
                </p>
                <p className="text-[9px] tracking-wide text-[#C6FF4D]">
                  SCROLL DOWN ↓
                </p>
              </div>

              <div
                ref={mobileViewportRef}
                className="w-full overflow-hidden"
              >
                <motion.div
                  ref={mobileTrackRef}
                  style={{ x: mobileHorizontalX }}
                  className="flex w-max items-center gap-3 pr-4"
                >
                  {PROJECTS.map((project, index) => (
                    <article
                      key={project.number}
                      className="w-[min(76vw,330px)] shrink-0 sm:w-[min(58vw,390px)]"
                    >
                      <div
                        className={`relative aspect-video overflow-hidden rounded-[18px] border bg-[#111114] transition-colors duration-300 ${
                          activeIndex === index
                            ? "border-[#C6FF4D]/55 shadow-[0_0_24px_rgba(198,255,77,0.07)]"
                            : "border-white/10"
                        }`}
                      >
                        <Image
                          src={project.image}
                          alt={`${project.name} project preview`}
                          fill
                          sizes="(max-width: 640px) 76vw, 390px"
                          className="object-contain"
                        />

                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-3 pb-2.5 pt-7">
                          <span className="text-[9px] font-semibold text-white">
                            {project.number} / 06
                          </span>
                          {activeIndex === index && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF4D] shadow-[0_0_9px_rgba(198,255,77,0.8)]" />
                          )}
                        </div>
                      </div>

                      <p className="mt-2.5 truncate text-xs font-semibold text-[#F4F4F5]">
                        {project.name}
                      </p>
                      <p className="mt-1 truncate text-[8px] tracking-[0.12em] text-[#85858F]">
                        {project.category}
                      </p>
                    </article>
                  ))}

                  <div className="flex w-[min(65vw,270px)] shrink-0 flex-col justify-center pr-4">
                    <Sparkles size={26} className="text-[#C6FF4D]" />
                    <p className="mt-4 text-[9px] font-semibold tracking-[0.2em] text-[#85858F]">
                      THE JOURNEY CONTINUES
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-white">
                      More to Build<span className="text-[#C6FF4D]">.</span>
                    </h3>
                  </div>
                </motion.div>
              </div>

              {/* SCROLL PROGRESS */}

              <div className="mt-3 flex shrink-0 gap-1.5">
                {PROJECTS.map((project, index) => (
                  <div
                    key={project.number}
                    className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
                  >
                    <div
                      className="h-full rounded-full bg-[#C6FF4D] transition-all duration-200"
                      style={{
                        width: index <= activeIndex ? "100%" : "0%",
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION FOOTER */}

      <div className="flex items-center justify-center gap-3 pb-16">
        <span className="h-px w-8 bg-[#C6FF4D]/50" />

        <span className="text-[9px] font-semibold tracking-[0.25em] text-[#85858F]">
          ALWAYS LEARNING · ALWAYS BUILDING
        </span>

        <span className="h-px w-8 bg-[#C6FF4D]/50" />
      </div>
    </section>
  );
}
