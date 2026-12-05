import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  Server,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  portfolioData,
  type PortfolioProject,
  type ProjectCategory,
} from "@/data/portfolioData";

type FilterCategory = "All" | ProjectCategory;

const CATEGORIES: FilterCategory[] = [
  "All",
  "Full-Stack",
  "Frontend & UI",
  "Backend",
  "ML & Data",
  "Interactive / 3D",
];

const Work = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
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
                Selected Works & Case Studies
              </p>
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] uppercase mb-5 sm:mb-6">
                Featured{" "}
                <span className="bg-gradient-to-r from-[#C084FC] to-[#A855F7] bg-clip-text text-transparent italic">
                  Projects.
                </span>
              </h1>
              <div className="flex items-center gap-4 text-[#A5A1B8] font-bold tracking-[0.2em] uppercase text-xs">
                <span>Case Studies</span>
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
            Select any project card to read its case study, architecture
            decisions, and my specific contribution.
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
            {filteredProjects.map((project, i) => {
              const primaryUrl = project.liveUrl ?? project.githubUrl;
              const isGithubOnly = !project.liveUrl && Boolean(project.githubUrl);

              return (
                <motion.article
                  layout
                  key={project.id}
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
                  {/* Project Image or Architecture Preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090710] border-b border-white/10">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : project.category === "ML & Data" ? (
                      <div className="flex h-full w-full flex-col justify-between bg-[radial-gradient(ellipse_at_top_right,rgba(192,132,252,0.22),transparent_60%),linear-gradient(135deg,#0D0A16_0%,#1C1033_100%)] p-5">
                        <div className="flex items-center gap-2 text-xs font-mono text-[#C084FC]">
                          <Activity className="h-4 w-4" />
                          <span>Python · Scikit-learn · Streamlit</span>
                        </div>
                        <div className="space-y-1 font-mono text-[11px] text-[#A5A1B8]">
                          <p>EDA · StandardScaler · Model Comparison</p>
                          <p className="text-[#C084FC]/90">
                            Logistic Regression Risk Assessment UI
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.22),transparent_60%),linear-gradient(135deg,#0D0A16_0%,#1A1030_100%)] p-5">
                        <div className="flex items-center gap-2 text-xs font-mono text-[#C084FC]">
                          <Server className="h-4 w-4" />
                          <span>REST API · Mock Providers</span>
                        </div>
                        <div className="space-y-1 font-mono text-[11px] text-[#A5A1B8]">
                          <p>POST /api/v1/sms/send</p>
                          <p className="text-[#C084FC]/90">
                            PostgreSQL · Row Lock · Failover & Refunds
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090710]/70 via-transparent to-transparent" />

                    <button
                      type="button"
                      aria-label={`Read ${project.title} case study`}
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
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C084FC]">
                        {project.category}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-[#A5A1B8]">
                        {project.collaborationLabel}
                      </span>
                    </div>

                    <h2 className="mb-2 text-xl font-black tracking-tight text-white">
                      {project.title}
                    </h2>

                    <p className="mb-5 text-sm font-medium leading-relaxed text-[#A5A1B8] line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="mt-auto flex flex-wrap gap-1.5 pb-5">
                      {project.technologies.map((tag) => (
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
                      className="border-t border-white/10 pt-4 flex items-center justify-between gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {primaryUrl ? (
                        project.isInternal ? (
                          <Link
                            to={primaryUrl}
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C084FC] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C084FC]"
                          >
                            Visit Page <ArrowUpRight size={13} />
                          </Link>
                        ) : (
                          <a
                            href={primaryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C084FC] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C084FC]"
                          >
                            {isGithubOnly ? (
                              <>
                                View Repository <Github size={12} />
                              </>
                            ) : (
                              <>
                                Live Demo <ExternalLink size={12} />
                              </>
                            )}
                          </a>
                        )
                      ) : (
                        <span className="text-xs font-medium text-[#A5A1B8]/70">
                          Case study
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-[11px] font-semibold text-[#A5A1B8] hover:text-[#C084FC] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C084FC]"
                      >
                        Read case study →
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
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
              href={portfolioData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C084FC] hover:underline"
            >
              GitHub
            </a>
          </div>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} case study`}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#090710]/85 p-3 sm:p-5 backdrop-blur-md"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.96, y: 16 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, scale: 0.96, y: 16 }
              }
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#120E1E] shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
            >
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setSelectedProject(null)}
                className="sticky right-4 top-4 z-20 float-right m-4 grid h-9 w-9 place-items-center rounded-full bg-[#090710]/80 border border-white/15 text-white hover:border-[#C084FC] hover:text-[#C084FC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
              >
                <X size={18} />
              </button>

              {selectedProject.image && (
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#090710] border-b border-white/10">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8 space-y-6">
                {/* Header & Status */}
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C084FC]">
                      {selectedProject.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-[#E2DFF0]">
                      {selectedProject.collaborationType === "collaborative" ? (
                        <Users className="h-3 w-3 text-[#C084FC]" />
                      ) : (
                        <UserCheck className="h-3 w-3 text-[#C084FC]" />
                      )}
                      {selectedProject.collaborationLabel}
                    </span>
                    <span className="rounded-full border border-[#C084FC]/25 bg-[#35006F]/40 px-2.5 py-0.5 text-[11px] font-medium text-[#C084FC]">
                      {selectedProject.status}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">
                    {selectedProject.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#A5A1B8] leading-relaxed">
                    {selectedProject.overview}
                  </p>
                </div>

                {/* Problem & Contribution Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-[#090710]/60 p-4">
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#C084FC]">
                      Problem Addressed
                    </p>
                    <p className="text-sm text-[#E2DFF0]/85 leading-relaxed">
                      {selectedProject.problemSolved}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#090710]/60 p-4">
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#C084FC]">
                      My Contribution
                    </p>
                    <p className="text-sm text-[#E2DFF0]/85 leading-relaxed">
                      {selectedProject.myContribution}
                    </p>
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#C084FC]">
                    Solution & Key Features
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#A5A1B8]">
                    {selectedProject.keyFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C084FC]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technical Challenges */}
                {selectedProject.technicalChallenges.length > 0 && (
                  <div>
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#C084FC]">
                      Technical Challenges & Decisions
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#A5A1B8]">
                      {selectedProject.technicalChallenges.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Stack */}
                <div>
                  <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#C084FC]">
                    Technology Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#1A132B] border border-[#C084FC]/25 text-xs font-medium text-[#E2DFF0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  {selectedProject.liveUrl &&
                    (selectedProject.isInternal ? (
                      <Link
                        to={selectedProject.liveUrl}
                        onClick={() => setSelectedProject(null)}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#35006F] to-[#A855F7] px-6 py-2.5 text-sm font-semibold text-white border border-[#C084FC]/40 hover:shadow-lg hover:shadow-[#A855F7]/25 transition-all"
                      >
                        Visit Page <ArrowUpRight size={15} />
                      </Link>
                    ) : (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#35006F] to-[#A855F7] px-6 py-2.5 text-sm font-semibold text-white border border-[#C084FC]/40 hover:shadow-lg hover:shadow-[#A855F7]/25 transition-all"
                      >
                        Open Live Demo <ExternalLink size={15} />
                      </a>
                    ))}

                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1A132B] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#C084FC] transition-colors"
                    >
                      <Github size={15} />
                      View GitHub Repo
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
