import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { HeroParticles } from "@/components/ui/HeroParticles";

export function PrismaHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-transparent text-white">
      {/* Full-bleed atmospheric gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_28%,rgba(53,0,111,0.68),transparent_50%),radial-gradient(ellipse_at_22%_78%,rgba(168,85,247,0.28),transparent_50%),linear-gradient(135deg,#0B0814_0%,#1C0D33_52%,#090710_100%)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,7,16,0.1),rgba(9,7,16,0.45)),radial-gradient(ellipse_at_60%_50%,transparent_15%,rgba(9,7,16,0.42)_100%)]" />
      </div>

      {/* Subtle bottom blend into the rest of the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(90deg,rgba(9,7,16,0.45)_0%,rgba(9,7,16,0.12)_55%,rgba(9,7,16,0.06)_100%),linear-gradient(0deg,rgba(9,7,16,0.85)_0%,transparent_45%),linear-gradient(180deg,rgba(9,7,16,0.3),transparent_22%)]"
      />
      <div className="noise-overlay pointer-events-none absolute inset-0 z-[2] opacity-35 mix-blend-overlay" />

      <HeroParticles />

      {/* Responsive full-width inner container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-24 sm:px-8 sm:py-28 md:px-12 lg:grid-cols-12 lg:gap-10 lg:px-16">
        <div className="min-w-0 lg:col-span-8">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              delay: prefersReducedMotion ? 0 : 0.15,
            }}
            className="mb-4 text-[10px] font-medium uppercase tracking-[.22em] text-[#C084FC] sm:text-xs"
          >
            Samit Shrestha · Full-stack developer · Nepal
          </motion.p>
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.9,
              delay: prefersReducedMotion ? 0 : 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-display text-[clamp(3.75rem,13vw,12.5rem)] font-medium leading-[.84] tracking-[-.065em] text-white"
          >
            Samit
            <span className="ml-[.04em] align-top text-[.38em] text-[#C084FC]">
              *
            </span>
          </motion.h1>
        </div>

        <div className="flex min-w-0 flex-col items-start gap-6 lg:col-span-4 lg:pt-6">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              delay: prefersReducedMotion ? 0 : 0.45,
            }}
            className="w-full max-w-[22rem] break-words text-sm leading-relaxed text-[#A5A1B8] sm:max-w-md sm:text-base"
          >
            I build thoughtful digital experiences, from polished interfaces to
            the systems that bring them to life.
          </motion.p>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              delay: prefersReducedMotion ? 0 : 0.6,
            }}
            className="flex flex-wrap items-center gap-3"
          >
            <Link
              to="/work"
              className="group inline-flex items-center gap-3 rounded-full bg-white py-1 pl-5 pr-1 text-sm font-medium text-[#090710] transition-all hover:gap-4 hover:bg-[#F3E8FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC] sm:text-base"
            >
              View my work
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#35006F] transition-transform group-hover:scale-105">
                <ArrowRight className="h-4 w-4 text-white" />
              </span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-12 items-center rounded-full border border-white/20 bg-[#090710]/60 px-5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-[#C084FC]/60 hover:bg-[#1A132B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC] sm:text-base"
            >
              Contact me
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
