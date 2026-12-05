"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Terminal } from "lucide-react";
import { PrismaHero } from "@/components/ui/prisma-hero";
import CoreSkillsSection from "@/components/core";

const Home: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="relative z-20">
        <PrismaHero />

        <div className="relative z-10">
          <CoreSkillsSection />
        </div>

        {/* Compact Terminal Callout */}
        <section
          aria-label="Floating developer terminal guide"
          className="relative z-10 py-14 sm:py-16 px-4 sm:px-6"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto flex max-w-3xl flex-col items-start justify-between gap-5 rounded-2xl border border-white/10 bg-[#120E1E]/80 p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:p-7"
          >
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#C084FC]/30 bg-[#35006F]/50 text-[#C084FC]">
                <Terminal className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
                  Interactive CLI
                </p>
                <h2 className="mt-1 text-lg font-bold text-white sm:text-xl">
                  Explore via the Floating Terminal
                </h2>
                <p className="mt-1 text-sm text-[#A5A1B8]">
                  Click the <span className="font-mono text-white">&gt;_</span>{" "}
                  button in the bottom-right corner on any page to run commands
                  like <code className="text-[#C084FC]">about</code>,{" "}
                  <code className="text-[#C084FC]">projects</code>, or{" "}
                  <code className="text-[#C084FC]">skills</code>.
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
};

export default Home;
