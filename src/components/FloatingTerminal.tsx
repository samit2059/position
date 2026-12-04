import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Terminal } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { TerminalConsole } from "@/components/TerminalConsole";

export function FloatingTerminal() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const showWindow = isOpen && !isMinimized;

  useEffect(() => {
    if (!showWindow) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMinimized(true);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [showWindow]);

  const openTerminal = () => {
    setIsOpen(true);
    setIsMinimized(false);
  };

  const closeTerminal = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  return (
    <>
      <AnimatePresence>
        {!showWindow && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.9 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed bottom-5 right-5 z-[90]"
          >
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={openTerminal}
                  aria-label="Open portfolio terminal"
                  className="group flex h-12 items-center gap-2 rounded-full border border-white/15 bg-[#120E1E]/95 px-3.5 text-white shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C084FC]/50 hover:bg-[#1A132B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                >
                  <Terminal className="h-4 w-4 text-[#C084FC] transition-transform duration-200 group-hover:scale-110" />
                  {isMinimized && (
                    <span className="font-mono text-xs text-white/90">~</span>
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent
                side="left"
                className="border-white/15 bg-[#120E1E] text-xs text-white"
              >
                Explore my portfolio
              </TooltipContent>
            </Tooltip>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showWindow && (
          <motion.section
            role="dialog"
            aria-label="Interactive portfolio terminal"
            aria-modal="false"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 16, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, y: 16, scale: 0.97 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="fixed inset-x-3 bottom-3 z-[90] h-[70svh] max-h-[520px] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[430px] sm:w-[460px] sm:max-w-[calc(100vw-2.5rem)]"
          >
            <TerminalConsole
              autoFocus
              onMinimize={() => setIsMinimized(true)}
              onClose={closeTerminal}
              className="h-full w-full"
            />
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
