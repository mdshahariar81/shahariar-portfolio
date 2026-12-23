
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Search,
  BriefcaseBusiness,
  Rocket,
} from "lucide-react";

const highlights = [
  {
    value: "AI",
    title: "Artificial Intelligence",
    description: "Exploring intelligent technologies and AI-powered solutions.",
    Icon: BrainCircuit,
  },
  {
    value: "1",
    title: "Businesses Founded",
    description: "Building and managing entrepreneurial ventures.",
    Icon: Rocket,
  },
  {
    value: "SEO",
    title: "Digital Marketing",
    description: "International experience in SEO and digital marketing.",
    Icon: Search,
  },
  {
    value: "Robotics",
    title: "Embedded Systems",
    description: "Hands-on experimentation with Arduino and electronics.",
    Icon: BriefcaseBusiness,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#09090B] px-5 py-20 sm:py-24 md:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-[#A78BFA]/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#C6FF4D]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center md:mb-14 md:text-left"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#C6FF4D] sm:text-sm">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-[#F4F4F5] sm:text-5xl md:text-6xl">
            About <span className="text-[#C6FF4D]">Me.</span>
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          {/* Profile Card: Mobile first, Desktop right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 mx-auto w-full max-w-[440px] lg:order-2"
          >
            <div className="group relative overflow-hidden rounded-[28px] border border-white/[0.12] bg-[#111113] p-2 shadow-2xl shadow-black/50">

              {/* Portrait */}
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-[21px] bg-[#18181B]">
                <Image
                  src="/shahariar-avatar.png"
                  alt="Md Shahariar Hossen"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 440px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-transparent to-transparent opacity-90" />


                {/* Desktop Identity */}
                <div className="absolute bottom-0 left-0 right-0 hidden p-7 md:block">
                  <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.25em] text-[#C6FF4D]">
                    The person behind the projects
                  </p>

                  <h3 className="text-3xl font-bold tracking-tight text-white">
                    Md Shahariar Hossen
                  </h3>

                  <p className="mt-2 text-sm text-white/65">
                    AI & Software Developer
                  </p>
                </div>
              </div>

              {/* Mobile Identity */}
              <div className="px-4 pb-5 pt-5 md:hidden">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6FF4D]">
                  The person behind the projects
                </p>

                <h3 className="text-2xl font-bold leading-tight tracking-tight text-[#F4F4F5]">
                  Md Shahariar Hossen
                </h3>

                <p className="mt-2 text-sm text-[#A1A1AA]">
                  AI & Software Developer
                </p>
              </div>

              {/* Desktop Education */}
              <div className="hidden items-center justify-between gap-3 px-5 py-4 md:flex">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
                    Education
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#E4E4E7]">
                    Tiangong University
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
                    Specialization
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#C6FF4D]">
                    Artificial Intelligence
                  </p>
                </div>
              </div>

              {/* Mobile Education */}
              <div className="mx-4 mb-4 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-4 md:hidden">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-[#71717A]">
                    Education
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#E4E4E7]">
                    Tiangong University
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.15em] text-[#71717A]">
                    Specialization
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#C6FF4D]">
                    Artificial Intelligence
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Introduction: Mobile after image, Desktop left */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <p className="mb-6 text-xl font-semibold leading-relaxed text-[#F4F4F5] sm:text-2xl md:text-3xl">
              Building at the intersection of{" "}
              <span className="text-[#C6FF4D]">AI, technology</span> & business.
            </p>

            <p className="mb-6 text-sm leading-8 text-[#A1A1AA] sm:text-base">
              I&apos;m Md Shahariar Hossen, an Artificial Intelligence student
              at Tiangong University in China. My journey combines academic
              learning, entrepreneurship, technology, digital marketing, and
              hands-on experimentation.
            </p>

            <p className="mb-8 text-sm leading-8 text-[#A1A1AA] sm:text-base">
              Alongside my academic journey, I founded GrowRiar Impact and
              Movezora, worked with international clients, and explored web
              development, SEO, robotics, Arduino, and AI-powered workflows.
              I enjoy turning ideas into practical solutions and continuously
              learning through real-world projects.
            </p>

            <div className="flex flex-wrap gap-3">
              {[
                "AI & Technology",
                "Entrepreneurship",
                "Web Development",
                "Digital Marketing",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-[#D4D4D8] transition-colors hover:border-[#C6FF4D]/50 hover:text-[#C6FF4D] sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Highlights */}
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {highlights.map(({ value, title, description, Icon }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#C6FF4D]/30 hover:bg-white/[0.045]"
            >
              <div className="mb-6 flex items-center justify-between">
                <Icon
                  size={23}
                  className="text-[#C6FF4D] transition-transform group-hover:scale-110"
                />
                <span className="text-xs text-[#71717A]">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mb-2 text-2xl font-bold text-[#F4F4F5]">
                {value}
              </h3>

              <p className="mb-3 text-sm font-medium text-[#C6FF4D]">
                {title}
              </p>

              <p className="text-sm leading-6 text-[#85858F]">
                {description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
