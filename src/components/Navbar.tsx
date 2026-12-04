import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Award, Briefcase, Cpu, GraduationCap, Home, Mail, Menu, UserRound, X } from "lucide-react";

const navItems = [
  { label: "Home", path: "/", icon: Home },
  { label: "About", path: "/about", icon: UserRound },
  { label: "Work", path: "/work", icon: Briefcase },
  { label: "Skills", path: "/skills", icon: Cpu },
  { label: "Education", path: "/education", icon: GraduationCap },
  { label: "Certificates", path: "/certificate", icon: Award },
  { label: "Contact", path: "/contact", icon: Mail },
];

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 sm:px-5 sm:pt-4">
      <nav className="mx-auto flex h-[3.65rem] max-w-[1440px] items-center justify-between rounded-full border border-[#e7e2cc]/10 bg-[#10110f]/85 px-3 shadow-[0_12px_40px_rgba(0,0,0,.3)] backdrop-blur-xl sm:px-5 lg:px-6">
        <Link to="/" aria-label="Samit Shrestha home" className="group flex shrink-0 items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#d9dfaa] font-display text-sm font-black text-[#171812] transition-transform group-hover:rotate-12">S</span>
          <span className="font-display text-sm font-bold tracking-[.12em] text-[#f1eedf] sm:text-base">SAMIT<span className="text-[#d9dfaa]">.</span></span>
        </Link>

        <ul className="hidden items-center gap-0.5 rounded-full bg-black/30 p-1 lg:flex">
          {navItems.map(({ label, path }) => {
            const active = location.pathname === path;
            return (
              <li key={path}>
                <Link to={path} aria-current={active ? "page" : undefined} className={`relative block rounded-full px-3 py-2 text-[11px] font-medium tracking-[.06em] transition-colors xl:px-3.5 xl:text-xs ${active ? "text-[#f1eedf]" : "text-[#c8c6b7]/65 hover:text-[#f1eedf]"}`}>
                  {active && <motion.span layoutId="shared-nav-active" className="absolute inset-0 -z-0 rounded-full border border-[#d9dfaa]/20 bg-[#d9dfaa]/[.08]" transition={{ type: "spring", bounce: 0.18, duration: 0.55 }} />}
                  <span className="relative z-10">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <Link to="/contact" className="hidden shrink-0 items-center gap-2 rounded-full bg-[#e7e4d3] py-2 pl-4 pr-2 text-[10px] font-semibold tracking-[.12em] text-[#171812] transition-transform hover:scale-[1.03] md:flex">
          LET’S TALK <span className="grid h-7 w-7 place-items-center rounded-full bg-[#171812] text-[#e7e4d3]"><ArrowUpRight size={14} /></span>
        </Link>

        <button type="button" className="grid h-10 w-10 place-items-center rounded-full text-[#e7e4d3] transition-colors hover:bg-white/10 lg:hidden" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-[-1] flex flex-col bg-[#11120f] px-6 pb-8 pt-24 lg:hidden">
            <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
              <p className="mb-5 text-[10px] font-medium uppercase tracking-[.24em] text-[#d9dfaa]/70">Navigate</p>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {navItems.map(({ label, path, icon: Icon }, index) => {
                  const active = location.pathname === path;
                  return (
                    <motion.li key={path} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.035 }}>
                      <Link to={path} onClick={() => setMobileOpen(false)} aria-current={active ? "page" : undefined} className={`flex items-center justify-between py-4 ${active ? "text-[#d9dfaa]" : "text-[#f1eedf]"}`}>
                        <span className="flex items-center gap-4"><Icon size={18} className="opacity-65" /><span className="text-2xl font-medium tracking-tight">{label}</span></span>
                        <ArrowUpRight size={18} className="opacity-45" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <p className="mt-7 text-sm text-[#c8c6b7]/65">Based in Nepal · Open to thoughtful collaborations</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
