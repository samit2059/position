// "use client";

// import React from "react";
// import HeroGeometric from "@/components/ui/shape-landing-hero";
// import SkillsSection from "@/components/SkillsSection";
// import { motion } from "framer-motion";

// const Home: React.FC = () => {
//     return (
//         <main className="bg-[#11120f] min-h-screen relative overflow-hidden">
//             {/* Signature Glow Background for Home */}
//             <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] blur-3xl pointer-events-none">
//                 <div className="absolute -top-[10%] -right-[10%] w-[60%] h-[60%] bg-[#77583a] rounded-full" />
//                 <div className="absolute top-[40%] -left-[10%] w-[50%] h-[50%] bg-[#78834e] rounded-full" />
//             </div>

//             {/* Hero Section */}
//             <div className="relative z-20">
//                 <HeroGeometric
//                     badge="Full-Stack Developer"
//                     title1="Samit"
//                     title2="Shrestha"
//                 />
//             </div>

//             {/* Skills & Radial Orbital Timeline Section */}
//             <div className="relative z-10 -mt-12 md:-mt-24 lg:-mt-32">
//                 <SkillsSection />
//             </div>

//             {/* Extra breathing room at bottom */}
//             <div className="pb-32" />
//         </main>
//     );
// };

// export default Home;"use client";

import React from "react";
import { PrismaHero } from "@/components/ui/prisma-hero";
import CoreSkillsSection from "@/components/core";
import { motion } from "framer-motion";

const Home: React.FC = () => {
    return (
        <main className="min-h-screen relative overflow-hidden">
            {/* Main Content */}
            <div className="relative z-20">
                <PrismaHero />

                {/* <motion.div
                    className="relative z-10 py-12 md:py-16"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="h-px bg-gradient-to-r from-transparent via-[#c4ce8c]/30 to-transparent" />
                    </div>
                </motion.div> */}

                <div className="relative z-10">
                    <CoreSkillsSection />
                </div>
            </div>
        </main>
    );
};

export default Home;
