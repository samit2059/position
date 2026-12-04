import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function PrismaHero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#090a08] px-[3vw] text-[#e1e0cc]">
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1800px] flex-col overflow-hidden rounded-[1.5rem] bg-[#11130f] sm:rounded-[2rem]">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(197,140,83,.4),transparent_30%),radial-gradient(ellipse_at_20%_80%,rgba(116,133,79,.48),transparent_40%),linear-gradient(125deg,#18221c_0%,#493a2a_52%,#131816_100%)]">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,17,15,.1),rgba(14,17,15,.4)),radial-gradient(ellipse_at_60%_50%,transparent_10%,rgba(5,7,6,.4)_100%)]" />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(4,7,7,.62)_0%,rgba(4,7,7,.18)_60%,rgba(4,7,7,.08)_100%),linear-gradient(0deg,rgba(3,5,4,.88)_0%,transparent_72%),linear-gradient(180deg,rgba(3,5,4,.36),transparent_25%)]" />
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay" />

        <div className="relative z-10 mt-auto grid flex-1 grid-cols-1 items-end gap-6 px-5 pb-5 pt-24 sm:px-8 sm:pb-8 md:px-10 lg:grid-cols-12 lg:gap-8 lg:px-12">
          <div className="min-w-0 lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mb-3 text-[10px] font-medium uppercase tracking-[.22em] text-[#e1e0cc]/75 sm:text-xs"
            >
              Full-stack developer · Nepal
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(5rem,18vw,17rem)] font-medium leading-[.75] tracking-[-.085em] text-[#e1e0cc]"
            >
              Samit<span className="ml-[.04em] align-top text-[.38em]">*</span>
            </motion.h1>
          </div>

          <div className="flex min-w-0 flex-col items-start gap-5 pb-1 sm:pb-2 lg:col-span-4 lg:pb-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="w-full max-w-[18rem] break-words text-sm leading-snug text-[#e1e0cc]/75 sm:max-w-lg sm:text-base"
            >
              I build thoughtful digital experiences, from polished interfaces to the systems that bring them to life.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link to="/work" className="group inline-flex items-center gap-3 rounded-full bg-[#e1e0cc] py-1 pl-5 pr-1 text-sm font-medium text-black transition-all hover:gap-4 sm:text-base">
                View my work
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black transition-transform group-hover:scale-105">
                  <ArrowRight className="h-4 w-4 text-[#e1e0cc]" />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
