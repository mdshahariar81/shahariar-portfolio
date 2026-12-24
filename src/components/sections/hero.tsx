
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import Lanyard from "../Lanyard";

export default function Hero() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    const updateScreen = () => setIsDesktop(media.matches);

    updateScreen();
    media.addEventListener("change", updateScreen);

    return () => media.removeEventListener("change", updateScreen);
  }, []);

  return (
    <section
      id="home"
      className="
        relative isolate min-h-[100svh]
        overflow-hidden bg-[#09090B]
        px-5 pb-16 pt-28
        sm:px-8 sm:pt-32
        lg:px-12 lg:pb-12 lg:pt-28
      "
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/3 h-72 w-72 rounded-full bg-[#C6FF4D]/[0.035] blur-[130px]" />

        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#A78BFA]/[0.035] blur-[140px]" />
      </div>

      {/* Lanyard Layer */}
      <div
        className="
          pointer-events-none
          absolute left-0 right-0 top-[76px]
          z-10 h-[360px]
          sm:top-[84px] sm:h-[420px]
          lg:inset-0 lg:h-full
        "
      >
        <div className="pointer-events-auto h-full w-full">
          <Lanyard
            frontImage="/Shahariar.png"
            strapImage="/shahariar-lanyard.png"
            imageFit="cover"
            cardColor="#ffffff"
            orientation="portrait"
            finish="glossy"
            cornerRadius={0.3}
            size={0.5}
            anchor={isDesktop ? "right" : "center"}
            strapLength={0.43}
            strapColor="#111111"
            strapWidth={0.55}
            metal="silver"
            gravity={1}
            damping={0.62}
            elasticity={0.45}
            breeze={0.12}
            interactive={true}
            intro={true}
            className="pointer-events-auto h-full w-full"
            />
        </div>
      </div>

      {/* Hero Content Wrapper */}
      <div
        className="
          pointer-events-none
          relative z-20 mx-auto
          flex w-full max-w-[1440px]
          items-center
          pt-[365px]
          sm:pt-[425px]
          lg:min-h-[calc(100svh-10rem)]
          lg:pt-0
        "
      >
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.85,
            ease: "easeOut",
          }}
          className="
            pointer-events-auto
            relative z-20
            mx-auto w-full max-w-[760px]
            select-text text-center
            lg:mx-0 lg:w-[58%]
            lg:max-w-[760px]
            lg:text-left
          "
        >
          {/* Intro */}
          <div className="mb-5 flex items-center justify-center gap-3 lg:justify-start">
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#85858F] sm:text-xs">
              HELLO, I'M SHAHARIAR
            </span>
          </div>

          {/* Heading */}
          <h1
            className="
              whitespace-nowrap
              font-heading font-bold
              text-[clamp(2.5rem,7.2vw,6.5rem)]
              leading-[0.98]
              tracking-[-0.075em]
              text-[#F4F4F5]
            "
          >
            SHAHARIAR<span className="text-[#C6FF4D]">.</span>
          </h1>

          {/* Role */}
          <h2
            className="
              mx-auto mt-6 max-w-xl
              text-lg font-medium leading-relaxed
              text-[#85858F]
              sm:text-2xl
              lg:mx-0 lg:text-[28px]
            "
          >
            Turning ideas into{" "}
            <span className="text-white">
              meaningful digital experiences
            </span>{" "}
            through{" "}
            <span className="text-[#C6FF4D]">creativity</span>{" "}
            and technology.
          </h2>

          {/* Description */}
          <p
            className="
              mx-auto mt-5 max-w-lg
              text-sm leading-7 text-[#85858F]
              sm:text-base sm:leading-8
              lg:mx-0
            "
          >
            I am a Software Developer passionate about creating thoughtful
            digital products, building intelligent applications, and developing
            experiences that make a meaningful difference in people's lives.
          </p>

          {/* Skills */}
          <div
            className="
              mt-5 flex flex-wrap items-center
              justify-center gap-x-2 gap-y-2
              font-mono text-[10px]
              tracking-wide text-[#85858F]
              sm:text-xs lg:justify-start
            "
          >
            <span>React</span>
            <span className="text-[#C6FF4D]">•</span>
            <span>Next.js</span>
            <span className="text-[#C6FF4D]">•</span>
            <span>TypeScript</span>
            <span className="text-[#C6FF4D]">•</span>
            <span>Python</span>
            <span className="text-[#C6FF4D]">•</span>
            <span>Web Development</span>
          </div>

          {/* CTA */}
          <div
            className="
              mt-8 flex flex-wrap items-center
              justify-center gap-3
              sm:gap-4 lg:justify-start
            "
          >
            <Link
              href="#projects"
              className="
                group inline-flex items-center gap-3
                rounded-full bg-[#C6FF4D]
                px-6 py-3.5
                text-sm font-bold text-[#09090B]
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_0_35px_rgba(198,255,77,0.2)]
                sm:px-7 sm:py-4
              "
            >
              Explore My Work

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="#contact"
              className="
                group inline-flex items-center gap-3
                rounded-full border border-white/15
                bg-[#09090B]
                px-6 py-3.5
                text-sm font-semibold text-white
                transition-all
                hover:border-[#C6FF4D]/50
                sm:px-7 sm:py-4
              "
            >
              Let's Connect

              <ArrowUpRight
                size={17}
                className="text-[#C6FF4D] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Social Links */}
          <div
            className="
              mt-9 flex items-center
              justify-center gap-5
              lg:justify-start
            "
          >
            <span className="font-mono text-[10px] tracking-[0.15em] text-[#85858F]">
              FIND ME ON
            </span>

            <div className="h-px w-8 bg-white/10" />

            <a
              href="https://github.com/mdshahariar81"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#85858F] transition-colors hover:text-[#C6FF4D]"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#85858F] transition-colors hover:text-[#C6FF4D]"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <Link
        href="#about"
        aria-label="Scroll to About"
        className="
          absolute bottom-6 left-1/2 z-30
          hidden -translate-x-1/2
          flex-col items-center gap-3
          text-[#85858F] transition-colors
          hover:text-[#C6FF4D] md:flex
        "
      >
        <span className="font-mono text-[10px] tracking-[0.2em]">
          SCROLL TO EXPLORE
        </span>

        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </Link>
    </section>
  );
}
