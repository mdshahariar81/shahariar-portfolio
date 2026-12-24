
"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Send,
  Sparkles,
  Globe,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const CONTACT_EMAIL = "mdshahariarhossen81@gmail.com";

const SOCIAL_LINKS = [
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
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const subject = String(formData.get("subject") || "");
    const message = String(formData.get("message") || "");

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(
      `Hello Shahariar,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`
    );

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${mailBody}`;

    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#09090B] text-[#F4F4F5]"
    >
      {/* BACKGROUND ATMOSPHERE */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[15%] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#A78BFA]/[0.07] blur-[150px]" />
        <div className="absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[#C6FF4D]/[0.045] blur-[130px]" />
        <div className="absolute -right-40 top-1/2 h-[350px] w-[350px] rounded-full bg-[#A78BFA]/[0.05] blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
            maskImage:
              "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
          }}
        />
      </div>

      {/* CONTACT INTRO */}

      <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-28 sm:px-8 md:pb-24 md:pt-36">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="text-[10px] font-semibold tracking-[0.3em] text-[#C6FF4D]">
              LET&apos;S CONNECT
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-[1.12] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-[90px]">
            HAVE AN IDEA?
            <br />
            <span className="text-[#85858F]">LET&apos;S MAKE IT</span>
            <br />
            <span className="text-[#C6FF4D]">REAL.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-[#92929C] sm:text-base">
            Have a project, an interesting idea or an opportunity?
            I&apos;d love to hear about it. Let&apos;s create something
            meaningful together.
          </p>
        </motion.div>
        {/* CONTACT CONTENT */}

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* LEFT CONTACT INFORMATION */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="flex flex-col justify-between gap-9 rounded-[26px] border border-white/[0.09] bg-white/[0.025] p-6 backdrop-blur-xl sm:p-8 lg:p-10"
          >
            <div>
              <p className="text-[10px] font-semibold tracking-[0.25em] text-[#C6FF4D]">
                CONTACT INFORMATION
              </p>

              <h3 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Let&apos;s start a
                <br />
                <span className="text-[#85858F]">conversation.</span>
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-[#92929C]">
                I&apos;m interested in meaningful projects, creative
                collaborations and opportunities to build something
                impactful.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors hover:border-[#C6FF4D]/30 hover:bg-white/[0.045]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C6FF4D]/10 text-[#C6FF4D]">
                  <Mail size={19} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-[9px] tracking-[0.2em] text-[#85858F]">
                    EMAIL ME
                  </span>
                  <span className="mt-1 block truncate text-sm text-white">
                    {CONTACT_EMAIL}
                  </span>
                </span>

                <ArrowUpRight
                  size={17}
                  className="text-[#85858F] transition-colors group-hover:text-[#C6FF4D]"
                />
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A78BFA]/10 text-[#A78BFA]">
                  <Globe size={19} />
                </span>

                <span>
                  <span className="block text-[9px] tracking-[0.2em] text-[#85858F]">
                    BASED IN
                  </span>
                  <span className="mt-1 block text-sm text-white">
                    Tianjin, China
                  </span>
                </span>
              </div>
            </div>

            <div>
              <p className="mb-4 text-[9px] font-semibold tracking-[0.2em] text-[#85858F]">
                FIND ME ONLINE
              </p>

              <div className="flex flex-wrap gap-3">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-3 text-xs text-[#C4C4CC] transition-all hover:border-[#C6FF4D]/40 hover:text-[#C6FF4D]"
                    >
                      <Icon size={15} />
                      {social.name}
                      <ArrowUpRight size={13} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTACT FORM */}

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#101013] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.25)] sm:p-8 lg:p-10"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#A78BFA]/[0.07] blur-[90px]" />

            <div className="relative">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.23em] text-[#C6FF4D]">
                    SEND A MESSAGE
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                    Tell me about it.
                  </h3>
                </div>

                <div className="hidden h-12 w-12 items-center justify-center rounded-full border border-white/10 text-[#C6FF4D] sm:flex">
                  <Send size={19} />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs text-[#B4B4BD]"
                    >
                      Your Name
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      required
                      className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-[#62626D] focus:border-[#C6FF4D]/50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs text-[#B4B4BD]"
                    >
                      Email Address
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-[#62626D] focus:border-[#C6FF4D]/50"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-xs text-[#B4B4BD]"
                  >
                    Subject
                  </label>

                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What would you like to discuss?"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-[#62626D] focus:border-[#C6FF4D]/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs text-[#B4B4BD]"
                  >
                    Project Details
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your idea, project or opportunity..."
                    required
                    className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.035] px-4 py-4 text-sm leading-7 text-white outline-none transition-colors placeholder:text-[#62626D] focus:border-[#C6FF4D]/50"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#C6FF4D] px-6 py-4 text-sm font-bold text-[#09090B] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(198,255,77,0.2)]"
                >
                  {submitted ? "Opening your email app..." : "Send Message"}

                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                <p className="text-center text-[10px] leading-6 text-[#777780]">
                  Your default email application will open with your
                  message prepared.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
