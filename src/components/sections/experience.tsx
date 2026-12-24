
"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Rocket,
  Search,
  Megaphone,
  Globe2,
  CalendarDays,
  MapPin,
} from "lucide-react";

const experiences = [
  {
    company: "Movezora",
    role: "Founder",
    period: "2026 — Present",
    location: "E-commerce & Business",
    type: "Entrepreneurship",
    icon: Rocket,
    description:
      "Building and managing an e-commerce business focused on product sourcing and wholesale operations.",
    responsibilities: [
      "Managing e-commerce operations and business development",
      "Product research and sourcing",
      "Supplier communication and coordination",
      "Customer service and business operations",
    ],
  },
  {
    company: "GrowRiar Impact",
    role: "Founder",
    period: "2023 — Present",
    location: "Digital Marketing Agency",
    type: "Entrepreneurship",
    icon: Globe2,
    description:
      "Founded and manage a digital marketing agency delivering digital growth solutions to local and international clients.",
    responsibilities: [
      "SEO and WordPress development services",
      "Digital marketing strategy and execution",
      "Client communication and relationship management",
      "Project planning and delivery",
    ],
  },
  {
    company: "Nile River Travel",
    role: "Social Media Marketer",
    period: "Mar 2024 — Sep 2025",
    location: "Egypt",
    type: "International Experience",
    icon: Megaphone,
    description:
      "Worked on social media marketing and brand promotion for a travel and tourism business.",
    responsibilities: [
      "Social media marketing",
      "Content planning and strategy",
      "Audience engagement",
      "Brand promotion",
    ],
  },
  {
    company: "Great Egypt Travel",
    role: "SEO Executive",
    period: "Feb 2024 — Mar 2024",
    location: "Egypt",
    type: "International Experience",
    icon: Search,
    description:
      "Worked on improving website search visibility through strategic and technical SEO activities.",
    responsibilities: [
      "On-page, Off-page and Technical SEO",
      "Keyword research",
      "Backlink building",
      "Organic traffic growth",
    ],
  },
  {
    company: "Travel Trend",
    role: "SEO Specialist",
    period: "Sep 2023 — Jan 2024",
    location: "SEO & Website Optimization",
    type: "Professional Experience",
    icon: BriefcaseBusiness,
    description:
      "Worked on complete website SEO and optimization to improve search engine visibility.",
    responsibilities: [
      "Complete website SEO",
      "Technical SEO",
      "Website optimization",
      "Search engine visibility improvement",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#09090B] px-5 pt-20 pb-12 sm:px-8 md:px-10 md:pt-24 md:pb-14 lg:px-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-[-180px] top-40 h-[350px] w-[350px] rounded-full bg-[#C6FF4D]/[0.04] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-20 right-[-150px] h-[350px] w-[350px] rounded-full bg-[#A78BFA]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:mb-20"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-[#C6FF4D]">
            MY PROFESSIONAL JOURNEY
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-[#F4F4F5] sm:text-5xl md:text-6xl">
            Experience<span className="text-[#C6FF4D]">.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#85858F] sm:text-base">
            My journey through entrepreneurship, digital marketing,
            and building technology-driven solutions.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute bottom-8 left-[15px] top-8 w-px bg-gradient-to-b from-[#C6FF4D]/70 via-white/10 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-8 md:space-y-10">
            {experiences.map((item, index) => {
              const Icon = item.icon;
              const isRight = index % 2 === 0;

              return (
                <motion.div
                  key={item.company}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: 0.08 }}
                  className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-4 md:grid-cols-2 md:gap-12"
                >
                  {/* Timeline marker */}
                  <div className="absolute left-[7px] top-7 z-10 flex h-[17px] w-[17px] items-center justify-center rounded-full border border-[#C6FF4D] bg-[#09090B] shadow-[0_0_15px_rgba(198,255,77,0.25)] md:left-1/2 md:-translate-x-1/2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF4D]" />
                  </div>

                  {/* Desktop date side */}
                  <div
                    className={`hidden md:flex ${
                      isRight
                        ? "col-start-1 justify-end pr-2 text-right"
                        : "col-start-2 row-start-1 justify-start pl-2 text-left"
                    }`}
                  >
                    <div className="pt-7">
                      <p className="flex items-center gap-2 text-sm font-medium text-[#C6FF4D]">
                        {isRight && <CalendarDays size={15} />}
                        {item.period}
                        {!isRight && <CalendarDays size={15} />}
                      </p>
                      <p className="mt-2 text-xs tracking-wide text-[#85858F]">
                        {item.type}
                      </p>
                    </div>
                  </div>

                  {/* Experience card */}
                  <div
                    className={`col-start-2 ${
                      isRight
                        ? "md:col-start-2 md:row-start-1"
                        : "md:col-start-1 md:row-start-1"
                    }`}
                  >
                    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6FF4D]/30 hover:bg-[#141419] sm:p-7">
                      <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-[#C6FF4D]/[0.04] blur-3xl transition-all duration-500 group-hover:bg-[#C6FF4D]/[0.09]" />

                      <div className="relative">
                        {/* Mobile date */}
                        <div className="mb-5 flex flex-wrap items-center gap-2 md:hidden">
                          <CalendarDays
                            size={14}
                            className="text-[#C6FF4D]"
                          />
                          <span className="text-xs font-medium text-[#C6FF4D]">
                            {item.period}
                          </span>
                        </div>

                        {/* Company header */}
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C6FF4D]/15 bg-[#C6FF4D]/[0.07] text-[#C6FF4D]">
                            <Icon size={22} strokeWidth={1.7} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="text-lg font-bold text-[#F4F4F5] sm:text-xl">
                              {item.company}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-[#C6FF4D]">
                              {item.role}
                            </p>
                          </div>
                        </div>

                        {/* Location */}
                        <div className="mt-5 flex items-center gap-2 text-xs text-[#85858F]">
                          <MapPin size={13} />
                          {item.location}
                        </div>

                        {/* Description */}
                        <p className="mt-5 text-sm leading-7 text-[#A1A1AA]">
                          {item.description}
                        </p>

                        {/* Responsibilities */}
                        <div className="mt-6 border-t border-white/[0.07] pt-5">
                          <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[#85858F]">
                            KEY RESPONSIBILITIES
                          </p>

                          <ul className="space-y-3">
                            {item.responsibilities.map((responsibility) => (
                              <li
                                key={responsibility}
                                className="flex items-start gap-3 text-sm leading-6 text-[#A1A1AA]"
                              >
                                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6FF4D]" />
                                {responsibility}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-[#85858F]">
            Always learning. Always building.{" "}
            <span className="font-medium text-[#C6FF4D]">
              Always moving forward.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
