import { useLayoutEffect, type RefObject } from "react";
import { useMotionPreferences } from "@/hooks/useMotionPreferences";
import { animationConfig } from "@/config/animations";

/** Progressive enhancement for the Home: GSAP is loaded after the initial content render. */
export function useHomeMotion(scope: RefObject<HTMLDivElement | null>) {
  const { canAnimate } = useMotionPreferences();

  useLayoutEffect(() => {
    if (!canAnimate || !scope.current) return undefined;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void import("@/motion/gsap").then(({ gsap, registerGsapPlugins }) => {
      if (cancelled || !scope.current) return;
      registerGsapPlugins();
      const root = scope.current;
      const context = gsap.context(() => {
        const heroItems = root.querySelectorAll<HTMLElement>("[data-hero-intro]");
        const heroVisual = root.querySelector<HTMLElement>("[data-hero-visual]");
        const timeline = gsap.timeline({
          defaults: { ease: animationConfig.eases.emphasized }
        });

        timeline.from(heroItems, {
          autoAlpha: 0,
          y: 20,
          duration: animationConfig.durations.slow,
          stagger: 0.08,
          clearProps: "transform,opacity,visibility"
        });
        if (heroVisual)
          timeline.from(
            heroVisual,
            {
              autoAlpha: 0,
              y: 24,
              duration: animationConfig.durations.slow,
              clearProps: "transform,opacity,visibility"
            },
            "<0.12"
          );

        root.querySelectorAll<HTMLElement>("section").forEach((section) => {
          if (section.id === "inicio") return;
          const heading = section.querySelector<HTMLElement>("h2");
          if (!heading) return;
          gsap.from(heading, {
            autoAlpha: 0,
            y: 18,
            duration: animationConfig.durations.slow,
            ease: animationConfig.eases.standard,
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: section,
              start: animationConfig.scrollTrigger.start,
              once: true
            }
          });
        });

        root.querySelectorAll<HTMLElement>("[data-motion-card]").forEach((card) => {
          gsap.from(card, {
            autoAlpha: 0,
            y: 18,
            duration: animationConfig.durations.base,
            ease: animationConfig.eases.standard,
            clearProps: "transform,opacity,visibility",
            scrollTrigger: { trigger: card, start: "top 88%", once: true }
          });
        });

        const methodLine = root.querySelector<HTMLElement>("[data-method-line]");
        if (methodLine)
          gsap.fromTo(
            methodLine,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: animationConfig.durations.slow,
              ease: animationConfig.eases.standard,
              scrollTrigger: {
                trigger: methodLine.closest("section"),
                start: animationConfig.scrollTrigger.start,
                once: true
              }
            }
          );

        const portfolioCards = root.querySelectorAll<HTMLElement>(
          "[data-portfolio-card]"
        );
        if (portfolioCards.length)
          gsap.from(portfolioCards, {
            autoAlpha: 0,
            y: 18,
            duration: animationConfig.durations.base,
            stagger: 0.1,
            ease: animationConfig.eases.standard,
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: portfolioCards[0].closest("section"),
              start: animationConfig.scrollTrigger.start,
              once: true
            }
          });

        const finalCta = root.querySelector<HTMLElement>("[data-final-cta]");
        if (finalCta)
          gsap.from(finalCta, {
            autoAlpha: 0,
            y: 18,
            duration: animationConfig.durations.slow,
            ease: animationConfig.eases.standard,
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: finalCta,
              start: animationConfig.scrollTrigger.start,
              once: true
            }
          });
      }, root);
      revert = () => context.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [canAnimate, scope]);
}
