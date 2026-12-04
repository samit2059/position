"use client";

import { useState } from "react";
import {
    Brain,
    Zap,
    ArrowRight,
    Monitor,
    Server,
    Database,
    type LucideIcon
} from "lucide-react";
import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { Link } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";

interface Skill {
    id: number;
    title: string;
    description: string;
    category: string;
    icon: LucideIcon;
    color: string;
    ringColor: string;
    angle: number;
    orbitRadius: number;
    status: string;
    content: string;
    date: string;
    relatedIds: number[];
}

const skills: Skill[] = [
    {
        id: 1,
        title: "React & Next.js",
        description: "Building responsive, component-driven web applications with modern React patterns.",
        category: "Frontend",
        icon: Monitor,
        color: "from-[#7C3AED] to-[#C084FC]",
        ringColor: "rgba(192, 132, 252, 0.45)",
        angle: 0,
        orbitRadius: 135,
        status: "active",
        content: "Advanced engineering with Next.js App Router, Server Components, and optimized client-side state management systems.",
        date: "Current Focus",
        relatedIds: [2, 3],
    },
    {
        id: 2,
        title: "Node.js & Express",
        description: "Developing scalable REST APIs, authentication systems, and backend services.",
        category: "Backend",
        icon: Server,
        color: "from-[#4F46E5] to-[#818CF8]",
        ringColor: "rgba(129, 140, 248, 0.45)",
        angle: 90,
        orbitRadius: 95,
        status: "active",
        content: "Building decoupled microservices, implementing robust JWT authentication, and structuring middleware logic pipelines.",
        date: "Continuous Development",
        relatedIds: [1, 3],
    },
    {
        id: 3,
        title: "MongoDB & Firebase",
        description: "Designing secure cloud databases and implementing real-time data solutions.",
        category: "Database",
        icon: Database,
        color: "from-[#9333EA] to-[#E879F9]",
        ringColor: "rgba(232, 121, 249, 0.45)",
        angle: 180,
        orbitRadius: 135,
        status: "maintained",
        content: "Structuring non-relational database models, optimizing indexing structures, and integrating real-time document change streams.",
        date: "Production Ready",
        relatedIds: [1, 2],
    },
    {
        id: 4,
        title: "Problem Solving",
        description: "Analyzing complex requirements, debugging efficiently, and delivering maintainable solutions.",
        category: "Professional",
        icon: Brain,
        color: "from-[#6D28D9] to-[#A855F7]",
        ringColor: "rgba(168, 85, 247, 0.45)",
        angle: 270,
        orbitRadius: 95,
        status: "core",
        content: "Applying optimal algorithmic approaches, profiling operational runtimes, and systematically resolving edge-case production performance bugs.",
        date: "Core Foundation",
        relatedIds: [1, 2, 3],
    },
];

interface OrbitingSkillProps {
    skill: Skill;
    rotation: MotionValue<number>;
    radiusScale: number;
    isSelected: boolean;
    onSelect: (id: number) => void;
}

function OrbitingSkill({ skill, rotation, radiusScale, isSelected, onSelect }: OrbitingSkillProps) {
    const Icon = skill.icon;
    const effectiveRadius = skill.orbitRadius * radiusScale;
    const x = useTransform(rotation, (value) => Math.cos((skill.angle + value) * (Math.PI / 180)) * effectiveRadius);
    const y = useTransform(rotation, (value) => Math.sin((skill.angle + value) * (Math.PI / 180)) * effectiveRadius);

    return (
        <motion.button
            type="button"
            onClick={() => onSelect(skill.id)}
            aria-label={`Select ${skill.title}`}
            className="absolute cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
            style={{
                left: "50%",
                top: "50%",
                x,
                y,
                marginLeft: "-26px",
                marginTop: "-26px",
            }}
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.25 }}
        >
            <motion.div
                className={`relative flex h-[52px] w-[52px] items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ${
                    isSelected
                        ? "border-[#C084FC] bg-[#1D1533]/90"
                        : "border-white/20 bg-[#120E1E]/80 hover:border-[#C084FC]/60 hover:bg-[#1A132B]"
                }`}
                animate={{
                    boxShadow: isSelected
                        ? [
                            `0 0 18px ${skill.ringColor}`,
                            `0 0 32px ${skill.ringColor}`,
                            `0 0 18px ${skill.ringColor}`,
                        ]
                        : "0 0 0px rgba(0,0,0,0)",
                }}
                transition={{
                    duration: 2.2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                }}
            >
                {isSelected && (
                    <span className="pointer-events-none absolute -inset-2 rounded-full border border-[#C084FC]/35" />
                )}
                <div className={`rounded-full bg-gradient-to-br ${skill.color} p-2 shadow-inner`}>
                    <Icon className="h-4 w-4 text-white" />
                </div>
            </motion.div>
        </motion.button>
    );
}

interface DecorativeMoonProps {
    radius: number;
    angleOffset: number;
    speedFactor: number;
    sizeClass: string;
    rotation: MotionValue<number>;
}

function DecorativeMoon({ radius, angleOffset, speedFactor, sizeClass, rotation }: DecorativeMoonProps) {
    const x = useTransform(rotation, (value) => Math.cos((angleOffset + value * speedFactor) * (Math.PI / 180)) * radius);
    const y = useTransform(rotation, (value) => Math.sin((angleOffset + value * speedFactor) * (Math.PI / 180)) * radius);

    return (
        <motion.span
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 top-1/2 rounded-full ${sizeClass}`}
            style={{ x, y, marginLeft: "-3px", marginTop: "-3px" }}
        />
    );
}

export default function CoreSkillsSection() {
    const [selectedSkillId, setSelectedSkillId] = useState<number>(4);
    const rotation = useMotionValue(0);
    const prefersReducedMotion = useReducedMotion();
    const isMobile = useIsMobile();
    const radiusScale = isMobile ? 0.72 : 1;

    useAnimationFrame((_, delta) => {
        if (!prefersReducedMotion) {
            rotation.set((rotation.get() + delta * 0.012) % 360);
        }
    });

    const selectedSkill = skills.find((s) => s.id === selectedSkillId);

    return (
        <section className="relative py-20 md:py-32 overflow-hidden">
            {/* Subtle Galaxy Nebula Backdrop */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute inset-x-0 top-0 h-[28rem] bg-gradient-to-b from-[#35006F]/25 via-[#A855F7]/[0.06] to-transparent" />
                <div className="absolute top-1/3 right-[6%] h-[28rem] w-[34rem] rounded-full bg-[#35006F]/25 blur-[130px]" />
                <div className="absolute bottom-10 left-[8%] h-[20rem] w-[24rem] rounded-full bg-[#A855F7]/[0.08] blur-[120px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    className="mb-14 md:mb-18"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C084FC]">
                        Capabilities
                    </p>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 tracking-tighter">
                        Core <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#C084FC] to-[#A855F7]">Competencies</span>
                    </h2>
                    <div className="h-1 w-16 bg-gradient-to-r from-[#C084FC] to-[#35006F] rounded-full mb-4" />
                    <p className="text-[#A5A1B8] max-w-md font-light text-base leading-relaxed">
                        A blend of technical expertise and strategic thinking that drives innovative solutions.
                    </p>
                </motion.div>

                {/* Main Grid: Left Sliding Details + Right Planetary Orbit */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
                    {/* LEFT SIDE: Sliding Information Panel */}
                    <div className="order-2 lg:order-1">
                        <div className="relative">
                            <div className="pointer-events-none absolute -left-16 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#35006F]/30 to-[#A855F7]/20 blur-3xl" />

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedSkillId}
                                    className="relative rounded-2xl border border-white/[0.14] bg-[#120E1E]/80 p-5 sm:p-8 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
                                    initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={prefersReducedMotion ? undefined : { opacity: 0, x: 24 }}
                                    transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <div className="flex items-start justify-between mb-6">
                                        <div className={`p-3.5 rounded-xl bg-gradient-to-br ${selectedSkill?.color} shadow-lg shadow-[#35006F]/40`}>
                                            {selectedSkill && <selectedSkill.icon className="h-7 w-7 text-white" />}
                                        </div>
                                        <span className="text-xs px-3 py-1.5 rounded-full bg-white/[0.06] text-[#C084FC] font-semibold border border-[#C084FC]/25">
                                            {selectedSkill?.category}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl sm:text-3xl font-black text-white mb-1.5 tracking-tight">
                                        {selectedSkill?.title}
                                    </h3>
                                    <p className="text-sm text-[#A5A1B8] mb-5">
                                        {selectedSkill?.date}
                                    </p>

                                    <p className="text-base text-[#E2DFF0]/85 leading-relaxed mb-7">
                                        {selectedSkill?.content}
                                    </p>

                                    <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                                        <Zap className="h-4 w-4 text-[#C084FC]" />
                                        <span className="text-sm text-[#A5A1B8]">
                                            Status: <span className="font-semibold text-white capitalize">{selectedSkill?.status}</span>
                                        </span>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Related Skills Selector */}
                            <div className="mt-6 flex items-center gap-3">
                                <span className="text-xs text-[#A5A1B8] font-semibold uppercase tracking-wider">Explore:</span>
                                <div className="flex gap-2">
                                    {skills.map((skill) => {
                                        const Icon = skill.icon;
                                        const active = skill.id === selectedSkillId;
                                        return (
                                            <motion.button
                                                key={skill.id}
                                                type="button"
                                                onClick={() => setSelectedSkillId(skill.id)}
                                                aria-label={skill.title}
                                                className={`p-2.5 rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC] ${
                                                    active
                                                        ? "bg-[#35006F]/60 border-[#C084FC]/60 text-white"
                                                        : "bg-[#120E1E]/80 border-white/10 text-[#A5A1B8] hover:border-[#C084FC]/40 hover:text-white"
                                                }`}
                                                whileHover={{ scale: 1.08 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <Icon className="h-4 w-4" />
                                            </motion.button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE: Galaxy & Planetary Orbit */}
                    <motion.div
                        className="order-1 lg:order-2 flex justify-center"
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative w-full aspect-square max-w-[290px] sm:max-w-[400px]">
                            {/* Soft Galaxy Nebula Core Glow */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.22)_0%,rgba(53,0,111,0.25)_45%,transparent_72%)] blur-2xl"
                            />

                            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 340 340">
                                <defs>
                                    <linearGradient id="ringOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#C084FC" stopOpacity="0.45" />
                                        <stop offset="50%" stopColor="#35006F" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="#A855F7" stopOpacity="0.45" />
                                    </linearGradient>
                                    <linearGradient id="ringMid" x1="100%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="#A855F7" stopOpacity="0.4" />
                                        <stop offset="100%" stopColor="#C084FC" stopOpacity="0.2" />
                                    </linearGradient>
                                </defs>

                                {/* Outer Dashed Constellation Ring */}
                                <circle
                                    cx="170"
                                    cy="170"
                                    r="158"
                                    fill="none"
                                    stroke="#C084FC"
                                    strokeWidth="1"
                                    strokeDasharray="3 7"
                                    opacity="0.22"
                                />
                                {/* Planet Orbits */}
                                <circle cx="170" cy="170" r="135" fill="none" stroke="url(#ringOuter)" strokeWidth="1.2" opacity="0.55" />
                                <circle cx="170" cy="170" r="95" fill="none" stroke="url(#ringMid)" strokeWidth="1.2" opacity="0.45" />
                                <circle cx="170" cy="170" r="54" fill="none" stroke="#C084FC" strokeWidth="1" opacity="0.22" />
                            </svg>

                            {/* Decorative Orbiting Moons */}
                            <DecorativeMoon
                                radius={158 * radiusScale}
                                angleOffset={35}
                                speedFactor={1.4}
                                sizeClass="h-1.5 w-1.5 bg-[#E9D5FF] shadow-[0_0_8px_#C084FC]"
                                rotation={rotation}
                            />
                            <DecorativeMoon
                                radius={54 * radiusScale}
                                angleOffset={200}
                                speedFactor={-1.8}
                                sizeClass="h-1.5 w-1.5 bg-[#C084FC] shadow-[0_0_8px_#A855F7]"
                                rotation={rotation}
                            />

                            {/* Central Violet Star */}
                            <motion.div
                                className="absolute left-1/2 top-1/2 w-16 h-16 -ml-8 -mt-8 rounded-full bg-gradient-to-br from-[#35006F] to-[#A855F7]/70 border border-[#C084FC]/45 backdrop-blur-md flex items-center justify-center"
                                animate={
                                    prefersReducedMotion
                                        ? undefined
                                        : {
                                              scale: [1, 1.08, 1],
                                              boxShadow: [
                                                  "0 0 24px rgba(168, 85, 247, 0.35)",
                                                  "0 0 44px rgba(192, 132, 252, 0.55)",
                                                  "0 0 24px rgba(168, 85, 247, 0.35)",
                                              ],
                                          }
                                }
                                transition={{
                                    duration: 3.2,
                                    repeat: Number.POSITIVE_INFINITY,
                                    ease: "easeInOut"
                                }}
                            >
                                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-white via-[#E9D5FF] to-[#C084FC] shadow-[0_0_16px_rgba(255,255,255,0.65)]" />
                            </motion.div>

                            {/* Orbiting Skill Planets */}
                            <div className="absolute inset-0">
                                {skills.map((skill) => (
                                    <OrbitingSkill
                                        key={skill.id}
                                        skill={skill}
                                        rotation={rotation}
                                        radiusScale={radiusScale}
                                        isSelected={selectedSkillId === skill.id}
                                        onSelect={setSelectedSkillId}
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Mobile Skill Selector */}
                <motion.div
                    className="lg:hidden mt-12"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                    viewport={{ once: true }}
                >
                    <p className="text-sm text-[#A5A1B8] text-center mb-4">Tap a planet or select below:</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {skills.map((skill) => {
                            const Icon = skill.icon;
                            return (
                                <motion.button
                                    key={skill.id}
                                    type="button"
                                    onClick={() => setSelectedSkillId(skill.id)}
                                    className={`p-3 rounded-xl backdrop-blur-md border transition-all ${
                                        selectedSkillId === skill.id
                                            ? "bg-[#35006F]/50 border-[#C084FC]/60 text-white"
                                            : "bg-[#120E1E]/80 border-white/10 text-[#A5A1B8] hover:border-[#C084FC]/30"
                                    }`}
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.96 }}
                                >
                                    <Icon className="h-5 w-5 mx-auto" />
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    className="mt-16 md:mt-20 text-center"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.35 }}
                    viewport={{ once: true }}
                >
                    <p className="text-[#A5A1B8] mb-6 text-sm md:text-base">
                        Ready to see these skills in action?
                    </p>
                    <Link
                        to="/work"
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#35006F] to-[#A855F7] border border-[#C084FC]/35 text-white font-semibold hover:shadow-lg hover:shadow-[#A855F7]/25 transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                    >
                        View My Projects
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
