"use client";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const socialLinks = [
    { name: "LINKEDIN", href: "https://www.linkedin.com/in/samit-shrestha-539a0126a/" },
    { name: "GITHUB", href: "https://github.com/samit2059" },
    { name: "EMAIL", href: "mailto:shresthasamit40@gmail.com" },
];

const legalLinks = [
    { name: "PRIVACY POLICY", to: "/privacy-policy" },
    { name: "TERMS OF SERVICE", to: "/terms-of-service" },
];

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-[#090710] border-t border-white/[0.08] py-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-white/40 text-xs sm:text-sm tracking-tight font-light"
                >
                    <span>© {currentYear} Samit Shrestha.</span>
                    <div className="flex items-center gap-5">
                        {legalLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className="text-[#A5A1B8]/70 hover:text-[#C084FC] text-[10px] sm:text-xs font-semibold tracking-[0.16em] transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </motion.div>

                <motion.nav
                    aria-label="Social links"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="flex flex-wrap justify-center gap-6 sm:gap-10"
                >
                    {socialLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#A5A1B8] hover:text-[#C084FC] text-[10px] sm:text-xs font-bold tracking-[0.2em] transition-all duration-300 hover:tracking-[0.25em]"
                        >
                            {link.name}
                        </a>
                    ))}
                </motion.nav>
            </div>
        </footer>
    );
};

export default Footer;
