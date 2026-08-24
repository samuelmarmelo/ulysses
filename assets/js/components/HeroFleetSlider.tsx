import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import { LazyMotion, domAnimation, m, useAnimationControls, useInView, useReducedMotion } from "framer-motion";
import { sections, type LandingSection } from "../data/landing-content";

const heroFleet = sections.filter((section) => section.kind === "vessel").slice(0, 8);

function usePageVisibility(): boolean {
  const [isVisible, setIsVisible] = useState(document.visibilityState === "visible");

  useEffect(() => {
    const syncVisibility = (): void => setIsVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  return isVisible;
}

function FleetGroup({ decorative = false }: { decorative?: boolean }) {
  return (
    <ul
      className="hero-fleet-slider__group"
      aria-label={decorative ? undefined : "Embarcações da frota Ulysses"}
      aria-hidden={decorative || undefined}
    >
      {heroFleet.map((vessel: LandingSection, index: number) => (
        <li
          className="hero-fleet-slider__card"
          key={`${decorative ? "duplicate" : "primary"}-${vessel.id}`}
          style={{ "--card-rotation": index % 2 === 0 ? "-2deg" : "5deg" } as CSSProperties}
        >
          <figure>
            <img
              src={vessel.image}
              alt={decorative ? "" : `Embarcação ${vessel.title}`}
              width="842"
              height="458"
              loading={decorative || index > 3 ? "lazy" : "eager"}
              decoding="async"
            />
            <figcaption>{vessel.title}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function HeroFleetSlider() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const isInView = useInView(viewportRef, { amount: 0.1 });
  const shouldReduceMotion = useReducedMotion();
  const isPageVisible = usePageVisibility();
  const shouldAnimate = isInView && isPageVisible && !shouldReduceMotion;

  useEffect(() => {
    if (!shouldAnimate) {
      controls.stop();
      return;
    }

    void controls.start({
      x: ["-50%", "0%"],
      transition: { ease: "linear", duration: 40, repeat: Infinity },
    });

    return () => controls.stop();
  }, [controls, shouldAnimate]);

  return (
    <div className="hero-fleet-slider__viewport" ref={viewportRef}>
      <LazyMotion features={domAnimation} strict>
        <m.div className="hero-fleet-slider__track" initial={{ x: "-50%" }} animate={controls}>
          <FleetGroup />
          {!shouldReduceMotion && <FleetGroup decorative />}
        </m.div>
      </LazyMotion>
    </div>
  );
}

export function mountHeroFleetSlider(container: HTMLElement): void {
  createRoot(container).render(<HeroFleetSlider />);
}
