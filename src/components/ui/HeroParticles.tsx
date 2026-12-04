import { useCallback, useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { useReducedMotion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

export function HeroParticles() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const initParticles = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      background: {
        color: { value: "transparent" },
      },
      particles: {
        number: {
          value: isMobile ? 22 : 54,
          density: {
            enable: true,
            width: 1200,
            height: 800,
          },
        },
        color: {
          value: ["#FFFFFF", "#C084FC", "#E9D5FF"],
        },
        opacity: {
          value: { min: 0.4, max: 0.85 },
          animation: {
            enable: true,
            speed: 0.6,
            sync: false,
          },
        },
        size: {
          value: { min: 1.4, max: 2.8 },
        },
        links: {
          enable: true,
          distance: isMobile ? 120 : 155,
          color: "#C084FC",
          opacity: isMobile ? 0.16 : 0.24,
          width: 1,
        },
        move: {
          enable: true,
          speed: isMobile ? 0.32 : 0.52,
          direction: "none",
          random: true,
          straight: false,
          outModes: {
            default: "bounce",
          },
        },
      },
      interactivity: {
        detectsOn: "window",
        events: {
          onHover: {
            enable: !isMobile,
            mode: "grab",
          },
          resize: {
            enable: true,
          },
        },
        modes: {
          grab: {
            distance: 165,
            links: {
              opacity: 0.5,
              color: "#E9D5FF",
            },
          },
        },
      },
    }),
    [isMobile]
  );

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[3] overflow-hidden"
    >
      <ParticlesProvider init={initParticles}>
        <Particles
          id="hero-particles"
          options={options}
          className="h-full w-full"
        />
      </ParticlesProvider>
    </div>
  );
}
