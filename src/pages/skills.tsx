"use client";

import { motion } from "framer-motion";

const skillsData = {
    languages: [
        { name: "HTML", icon: "https://skillicons.dev/icons?i=html" },
        { name: "CSS", icon: "https://skillicons.dev/icons?i=css" },
        { name: "JavaScript", icon: "https://skillicons.dev/icons?i=js" },
        { name: "TypeScript", icon: "https://skillicons.dev/icons?i=ts" },
        { name: "C", icon: "https://skillicons.dev/icons?i=c" },
        { name: "C++", icon: "https://skillicons.dev/icons?i=cpp" },
    ],
    tools: [
        { name: "ReactJS", icon: "https://skillicons.dev/icons?i=react" },
        { name: "NextJS", icon: "https://skillicons.dev/icons?i=nextjs" },
        { name: "Tailwind CSS", icon: "https://skillicons.dev/icons?i=tailwind" },
        { name: "shadcn/ui", icon: "https://avatars.githubusercontent.com/u/139895814?s=200&v=4" },
        { name: "Framer Motion", icon: "https://svgl.app/library/framer.svg" },
        { name: "NodeJS", icon: "https://skillicons.dev/icons?i=nodejs" },
        { name: "ExpressJS", icon: "https://skillicons.dev/icons?i=express" },
        { name: "MongoDB", icon: "https://skillicons.dev/icons?i=mongodb" },
        { name: "Firebase", icon: "https://skillicons.dev/icons?i=firebase" },
        { name: "BootStrap", icon: "https://skillicons.dev/icons?i=bootstrap" },
        { name: "Git", icon: "https://skillicons.dev/icons?i=git" },
        { name: "Postman", icon: "https://skillicons.dev/icons?i=postman" },
        { name: "Figma", icon: "https://skillicons.dev/icons?i=figma" },
    ],
};

const SkillPill = ({ name, icon, index }: { name: string; icon: string; index: number }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -5, scale: 1.05 }}
        className="flex items-center gap-3 bg-[#120E1E]/40 backdrop-blur-sm px-5 py-3 rounded-2xl border border-[#292140] hover:border-[#C084FC]/50 hover:bg-[#120E1E]/70 hover:shadow-[0_0_25px_-5px_rgba(45,212,191,0.25)] transition-all duration-300 group cursor-default shadow-xl"
    >
        <img
            src={icon}
            alt={name}
            loading="lazy"
            className="w-6 h-6 object-contain transition-transform duration-300 group-hover:scale-110"
        />
        <span className="text-[#E2DFF0] group-hover:text-white text-xs font-black tracking-widest uppercase transition-colors">
            {name}
        </span>
    </motion.div>
);

const SectionHeader = ({ label, count }: { label: string; count: number }) => (
    <div className="flex items-center gap-4 mb-10">
        <h3 className="text-white text-sm font-black tracking-[0.4em] uppercase italic bg-[#120E1E] border border-[#292140] px-4 py-1.5 rounded-lg">
            {label}
        </h3>
        <div className="h-px flex-1 bg-[#292140]/50" />
        <span className="text-neutral-600 text-xs font-bold tracking-widest">
            {String(count).padStart(2, "0")}
        </span>
    </div>
);

const Skills = () => {
    return (
        <main className="relative min-h-screen bg-transparent overflow-hidden pt-24 sm:pt-32 md:pt-40 pb-20 sm:pb-24">
            {/* Background Glows: Consistent with Samit Theme */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.04] blur-3xl pointer-events-none">
                <div className="absolute -top-1/4 -right-1/2 w-[80%] h-[80%] bg-[#35006F] rounded-full" />
                <div className="absolute -bottom-1/4 -left-1/2 w-[80%] h-[80%] bg-[#A855F7] rounded-full" />
            </div>

            <div className="relative z-10 px-4 sm:px-6 max-w-6xl mx-auto">
                {/* Header Section */}
                <header className="mb-14 sm:mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] tracking-tighter mb-4">
                            Skills & <br />
                            <span className="text-[#C084FC] italic">Tools.</span>
                        </h1>
                        <div className="h-1.5 w-32 bg-gradient-to-r from-[#C084FC] to-[#A855F7] rounded-full mb-8" />
                        <p className="text-neutral-500 max-w-xl font-medium text-lg leading-relaxed">
                            A specialized stack for building scalable web applications with a focus on high-performance architecture and polished user experiences.
                        </p>
                    </motion.div>
                </header>

                {/* Languages Section */}
                <div className="mb-24">
                    <SectionHeader label="Languages" count={skillsData.languages.length} />
                    <div className="flex flex-wrap gap-4 md:gap-6">
                        {skillsData.languages.map((skill, i) => (
                            <SkillPill key={skill.name} name={skill.name} icon={skill.icon} index={i} />
                        ))}
                    </div>
                </div>

                {/* Frameworks & Tools Section */}
                <div>
                    <SectionHeader label="Tech Stack" count={skillsData.tools.length} />
                    <div className="flex flex-wrap gap-4 md:gap-6">
                        {skillsData.tools.map((skill, i) => (
                            <SkillPill key={skill.name} name={skill.name} icon={skill.icon} index={i} />
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Skills;