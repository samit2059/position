"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PrismaHero } from "@/components/ui/prisma-hero";
import CoreSkillsSection from "@/components/core";
import { TerminalConsole } from "@/components/TerminalConsole";

const Home: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="relative z-20">
        <PrismaHero />

        <div className="relative z-10">
          <CoreSkillsSection />
        </div>

        {/* Inline Interactive Galaxy Terminal Section */}
        <section
          aria-label="Interactive developer terminal"
          className="relative z-10 py-14 sm:py-16 md:py-24 px-4 sm:px-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-[24rem] w-[42rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(53,0,111,0.38),rgba(168,85,247,0.12)_50%,transparent_72%)] blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-4xl">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="mb-8 text-center"
            >
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C084FC]">
                Interactive CLI
              </p>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3">
                Explore via{" "}
                <span className="bg-gradient-to-r from-[#C084FC] to-[#A855F7] bg-clip-text text-transparent">
                  Terminal
                </span>
              </h2>
              <p className="mx-auto max-w-lg text-sm sm:text-base text-[#A5A1B8]">
                Type commands like <code className="text-[#C084FC]">about</code>,{" "}
                <code className="text-[#C084FC]">projects</code>, or{" "}
                <code className="text-[#C084FC]">skills</code> to explore my
                portfolio directly.
              </p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <TerminalConsole className="h-[380px] sm:h-[420px] w-full" />
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Home;
