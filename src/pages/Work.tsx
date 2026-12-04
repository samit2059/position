import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers, X } from "lucide-react";
import { Link } from "react-router-dom";

type ProjectCategory = "All" | "Full-Stack" | "Frontend & UI" | "Interactive / 3D";

interface ProjectItem {
  title: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  image: string;
  span: string;
  link: string;
  isInternal?: boolean;
  color: string;
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Frontend & UI",
  "Interactive / 3D",
];

const projects: ProjectItem[] = [
  {
    title: "Travel Discovery",
    description:
      "Geo-fenced travel platform with real-time map integration and dynamic destination cards.",
    category: "Full-Stack",
    tags: ["Next.js", "Firebase", "Leaflet"],
    image: "/travelApp.jpeg.png",
    span: "md:col-span-2 md:row-span-2",
    link: "https://travel.kritishsainju.com.np/",
    color: "from-[#35006F]/30",
  },
  {
    title: "Vibe Couture",
    description:
      "An experimental 3D product showcase using Three.js to solve spatial awareness issues in online fashion retail.",
    category: "Interactive / 3D",
    tags: ["Three.js", "React", "React Spring"],
    image: "/vibeCouture.jpeg.png",
    span: "md:col-span-1 md:row-span-1",
    link: "https://vibecouture.web.app/",
    color: "from-[#A855F7]/25",
  },
  {
    title: "I-Space Store",
    description:
      "A flagship MERN e-commerce architecture with multi-level RBAC (Admin/Super Admin), real-world CRUD, and secure JWT-based identity management.",
    category: "Full-Stack",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    span: "md:col-span-1 md:row-span-1",
    image: "/E-commerce.jpeg.png",
    link: "https://github.com/samit2059/iNoteBook",
    color: "from-[#C084FC]/25",
  },
  {
    title: "Hult Prize Hub",
    description:
      "The global entrepreneurship center for Samriddhi College, showcasing winners, mentors, and local impact.",
    category: "Frontend & UI",
    tags: ["React", "Framer Motion", "Postman"],
    span: "md:col-span-1 md:row-span-1",
    image: "/hultprizeatsamriddhi.jpeg.png",
    link: "https://hultprizeatsamriddhi.web.app/",
    color: "from-[#A855F7]/20",
  },
  {
    title: "Eventra System",
    description:
      "End-to-end event management featuring ticketing, organizer dashboards, and real-time attendee tracking.",
    category: "Full-Stack",
    tags: ["Bootstrap", "JS", "Firebase"],
    span: "md:col-span-2 md:row-span-1",
    image: "/eventra.jpeg.png",
    link: "https://eventsme-me.web.app/",
    color: "from-[#35006F]/25",
  },
  {
    title: "Elite Portfolio",
    description:
      "The very experience you are browsing now — built for maximum performance and visual impact.",
    category: "Interactive / 3D",
    tags: ["TypeScript", "Tailwind", "Vite"],
    span: "md:col-span-1 md:row-span-1",
    image: "/portfolio.jpeg.png",
    link: "/",
    isInternal: true,
    color: "from-[#C084FC]/20",
  },
];

const Work = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <main className="min-h-screen pt-24 sm:pt-32 pb-24 sm:pb-32 px-4 sm:px-6 bg-transparent relative overflow-hidden text-white selection:bg-[#A855F7]/30">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Content */}
        <header className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 sm:pb-12 gap-6 sm:gap-8">
          <div>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C084FC]">
                Selected Works
              </p>
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] uppercase mb-5 sm:mb-6">
                Featured{" "}
                <span className="bg-gradient-to-r from-[#C084FC] to-[#A855F7] bg-clip-text text-transparent italic">
                  Projects.
                </span>
              </h1>
              <div className="flex items-center gap-4 text-[#A5A1B8] font-bold tracking-[0.2em] uppercase text-xs">
                <span>Showcase</span>
                <div className="w-12 h-px bg-white/15" />
                <span>2023 – 2026</span>
              </div>
            </motion.div>
          </div>

          <motion.p
            className="text-[#A5A1B8] text-base md:text-lg max-w-sm font-medium leading-relaxed"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Turning complex technical requirements into clean, high-performance
            digital solutions.
          </motion.p>
        </header>

        {/* Category Filter Pills */}
        <div
          className="mb-10 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC] ${
                  active
                    ? "bg-gradient-to-r from-[#35006F] to-[#A855F7] text-white border border-[#C084FC]/50 shadow-lg shadow-[#35006F]/30"
                    : "border border-white/10 bg-[#120E1E]/80 text-[#A5A1B8] hover:border-[#C084FC]/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.article
                layout
                key={project.title}
                onClick={() => setSelectedProject(project)}
                className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#120E1E]/85 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#C084FC]/50 hover:shadow-[0_20px_50px_rgba(53,0,111,0.25)]"
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, scale: 0.95 }
                }
                transition={{ delay: i * 0.05, duration: 0.35 }}
              >
                {/* Project Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090710] border-b border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090710]/70 via-transparent to-transparent`}
                  />

                  <button
                    type="button"
                    aria-label={`Inspect ${project.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#090710]/75 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[#C084FC] group-hover:bg-[#C084FC] group-hover:text-[#090710]"
                  >
                    <ArrowUpRight size={17} />
                  </button>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C084FC]">
                    {project.category}
                  </span>

                  <h2 className="mb-2 text-xl font-black tracking-tight text-white">
                    {project.title}
                  </h2>

                  <p className="mb-5 text-sm font-medium leading-relaxed text-[#A5A1B8] line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="mt-auto flex flex-wrap gap-1.5 pb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-[#1A132B] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E2DFF0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Footer */}
                  <div
                    className="border-t border-white/10 pt-4 flex items-center justify-between"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.isInternal ? (
                      <Link
                        to={project.link}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C084FC] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C084FC]"
                      >
                        Visit Page <ArrowUpRight size={13} />
                      </Link>
                    ) : (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C084FC] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C084FC]"
                      >
                        View Project <ExternalLink size={12} />
                      </a>
                    )}
                    <span className="text-[11px] font-medium text-[#A5A1B8]/70">
                      Click for details
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer CTA */}
        <motion.div
          className="mt-24 text-center"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#120E1E]/85 border border-white/10 text-[#A5A1B8] text-xs font-semibold tracking-widest uppercase">
            <Layers className="h-3.5 w-3.5 text-[#C084FC]" />
            More projects on{" "}
            <a
              href="https://github.com/samit2059"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C084FC] hover:underline"
            >
              GitHub
            </a>
          </div>
        </motion.div>
      </div>

      {/* Project Quick-View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} details`}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#090710]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.95, y: 16 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, scale: 0.95, y: 16 }
              }
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#120E1E] shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full bg-[#090710]/75 border border-white/15 text-white hover:border-[#C084FC] hover:text-[#C084FC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
              >
                <X size={18} />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#090710]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C084FC] mb-2">
                  {selectedProject.category}
                </p>
                <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
                  {selectedProject.title}
                </h2>
                <p className="text-sm sm:text-base text-[#A5A1B8] leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#1A132B] border border-[#C084FC]/25 text-xs font-medium text-[#E2DFF0]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.isInternal ? (
                    <Link
                      to={selectedProject.link}
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#35006F] to-[#A855F7] px-6 py-2.5 text-sm font-semibold text-white border border-[#C084FC]/40 hover:shadow-lg hover:shadow-[#A855F7]/25 transition-all"
                    >
                      Visit Page <ArrowUpRight size={15} />
                    </Link>
                  ) : (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#35006F] to-[#A855F7] px-6 py-2.5 text-sm font-semibold text-white border border-[#C084FC]/40 hover:shadow-lg hover:shadow-[#A855F7]/25 transition-all"
                    >
                      Open Live Project <ExternalLink size={15} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#A5A1B8] hover:text-white hover:border-white/30 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Work;
