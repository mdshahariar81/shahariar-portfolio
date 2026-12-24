
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  BrainCircuit,
  Megaphone,
  PanelsTopLeft,
  Wrench,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const SKILL_GROUPS = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive and interactive digital experiences.",
    icon: Code2,
    accent: "#C6FF4D",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    number: "02",
    title: "Backend Development",
    description: "Developing application logic, APIs and data systems.",
    icon: Database,
    accent: "#A78BFA",
    skills: [
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "REST APIs",
    ],
  },
  {
    number: "03",
    title: "AI & Machine Learning",
    description: "Exploring intelligent applications and AI-powered solutions.",
    icon: BrainCircuit,
    accent: "#C6FF4D",
    skills: [
      "Python",
      "AI Integration",
      "Computer Vision",
      "LLM APIs",
      "Prompt Engineering",
    ],
  },
  {
    number: "04",
    title: "CMS & E-commerce",
    description: "Creating websites and online commerce experiences.",
    icon: PanelsTopLeft,
    accent: "#A78BFA",
    skills: [
      "WordPress",
      "Elementor",
      "WooCommerce",
      "Website Optimization",
    ],
  },
  {
    number: "05",
    title: "Digital Marketing",
    description: "Improving online visibility and marketing performance.",
    icon: Megaphone,
    accent: "#C6FF4D",
    skills: [
      "SEO",
      "Technical SEO",
      "Facebook Ads",
      "Google Analytics",
      "Conversion Optimization",
    ],
  },
  {
    number: "06",
    title: "Tools & Technologies",
    description: "Working with tools for development and collaboration.",
    icon: Wrench,
    accent: "#A78BFA",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Figma",
      "VS Code",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#09090B] px-5 py-24 sm:px-8 md:py-32"
    >
      {/* Background glow */}

      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#A78BFA]/[0.045] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-[#C6FF4D]/[0.035] blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px]">
        {/* Section heading */}

        <div className="mb-14 max-w-3xl md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#C6FF4D]" />
            <span className="text-[10px] font-semibold tracking-[0.3em] text-[#C6FF4D]">
              SKILLS & EXPERTISE
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold leading-tight tracking-tight text-[#F4F4F5] sm:text-5xl md:text-7xl"
          >
            My Technical
            <br />
            <span className="text-[#85858F]">Arsenal</span>
            <span className="text-[#C6FF4D]">.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-6 max-w-xl text-sm leading-7 text-[#92929C] sm:text-base"
          >
            A growing collection of technologies, creative tools and
            problem-solving skills that I use to turn ideas into
            meaningful digital products.
          </motion.p>
        </div>

        {/* Skill category grid */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.08,
                }}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#101013] p-6 transition-colors duration-300 hover:border-white/[0.16] sm:p-7"
              >
                {/* Card glow */}

                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-[0.07] blur-[65px] transition-opacity duration-500 group-hover:opacity-20"
                  style={{ backgroundColor: group.accent }}
                />

                <div className="relative">
                  {/* Card header */}

                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.035]"
                      style={{ color: group.accent }}
                    >
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    <span className="text-[10px] font-medium tracking-[0.2em] text-[#666670]">
                      {group.number}
                    </span>
                  </div>

                  {/* Title */}

                  <h3 className="mt-7 text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl">
                    {group.title}
                    <span style={{ color: group.accent }}>.</span>
                  </h3>

                  <p className="mt-3 min-h-[48px] text-[13px] leading-6 text-[#92929C]">
                    {group.description}
                  </p>

                  {/* Divider */}

                  <div className="my-6 h-px bg-white/[0.08]" />

                  {/* Skills */}

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3 py-2 text-[11px] text-[#C4C4CC] transition-colors duration-300 group-hover:border-white/[0.15] group-hover:bg-white/[0.045]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Bottom indicator */}

                  <div className="mt-8 flex items-center justify-between">
                    <span className="text-[9px] font-semibold tracking-[0.2em] text-[#686873]">
                      AREA OF EXPERTISE
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-[#777780] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      style={{ color: undefined }}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom statement */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="flex items-center gap-3">
            <p className="text-sm text-[#B4B4BD]">
              Always learning. Always experimenting. Always building.
            </p>
          </div>
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[#C6FF4D]">
            GROWTH IN PROGRESS
          </span>
        </motion.div>
      </div>
    </section>
  );
}
