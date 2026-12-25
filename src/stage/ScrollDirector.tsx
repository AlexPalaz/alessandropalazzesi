"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { stage } from "./state";

/**
 * Turns scroll into scene progress. Every element with `data-scene="n"` (n ≥ 1)
 * opens scene n while its top edge crosses the viewport; the stage reads the
 * result from `stage.t`. A page whose first section is not scene 0 starts from that
 * section's scene. The set-up runs again for every page. Scrolling is free (smoothed, never locked). Renders nothing.
 */
export function ScrollDirector() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stage.reduced = reduced;

    let lenis: Lenis | undefined;
    const tick = (time: number) => lenis?.raf(time * 1000);
    if (!reduced) {
      lenis = new Lenis({ anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    let removeRouteListener = () => {};
    const context = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>("[data-scene]");
      const progress = sections.map(() => 0);
      const scenes = sections.map((element) => Number(element.dataset.scene));
      const base = scenes[0] ?? 0;
      // A page may skip scenes: each section carries the stage from the previous section's scene to its own.
      const steps = scenes.map((scene, index) => (index === 0 ? 0 : scene - scenes[index - 1]));
      // The scene value chases the scroll with a short ease, so flights feel filmed.
      const chase = reduced ? null : gsap.quickTo(stage, "t", { duration: 0.7, ease: "power3" });
      const publish = () => {
        const t = progress.reduce((sum, value, index) => sum + value * steps[index], base);
        if (chase) chase(t);
        else stage.t = t;
      };

      sections.forEach((element, index) => {
        if (index === 0) return;
        ScrollTrigger.create({
          trigger: element,
          start: "top 90%",
          end: "top 20%",
          onUpdate: (self) => {
            progress[index] = self.progress;
            publish();
          },
          onRefresh: (self) => {
            progress[index] = self.progress;
            publish();
          },
        });
      });

      publish();

      // Lab route: read where the captions' markers sit, so the 3D stops stand above them.
      const measureRoute = () => {
        const anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-route-anchor]")).map((anchor) =>
          anchor.getBoundingClientRect(),
        );
        const inOneRow = anchors.length > 1 && anchors.every((rect) => Math.abs(rect.top - anchors[0].top) < 4);
        if (!inOneRow) {
          stage.route.x0 = -0.72;
          stage.route.step = 0.48;
          return;
        }
        const centre = (rect: DOMRect) => ((rect.left + rect.width / 2) / window.innerWidth) * 2 - 1;
        const first = centre(anchors[0]);
        stage.route.x0 = first;
        stage.route.step = (centre(anchors[anchors.length - 1]) - first) / (anchors.length - 1);
      };
      measureRoute();
      ScrollTrigger.addEventListener("refresh", measureRoute);
      document.fonts?.ready.then(measureRoute);
      removeRouteListener = () => ScrollTrigger.removeEventListener("refresh", measureRoute);

      // Opening move: only on the first page, and only when it loads at the top.
      if (reduced || stage.intro === 1 || window.scrollY > 10) stage.intro = 1;
      else gsap.fromTo(stage, { intro: 0 }, { intro: 1, duration: 2.6, ease: "power1.out", delay: 0.15 });
    });

    // Opening a use case changes the page's height, which moves every scene below it.
    let height = document.body.offsetHeight;
    const resize = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return;
      height = document.body.offsetHeight;
      ScrollTrigger.refresh();
    });
    resize.observe(document.body);

    return () => {
      resize.disconnect();
      removeRouteListener();
      // Reverting rewinds the stage; put it back, so the next page flies on from here.
      const { t, intro } = stage;
      context.revert();
      stage.t = t;
      stage.intro = intro;
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, [pathname]);

  return null;
}
