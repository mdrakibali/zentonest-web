import { useEffect, useRef } from "react";

export function useScrollLinkedRail() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const content = contentRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!scene || !content || !viewport || !track) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visualViewport = window.visualViewport;
    let travel = 0;
    let frame: number | undefined;

    const syncScroll = () => {
      frame = undefined;

      if (travel > 0) {
        const offset = -scene.getBoundingClientRect().top;
        viewport.scrollLeft = Math.max(0, Math.min(offset, travel));
      }
    };

    const scheduleScroll = () => {
      if (travel > 0 && frame === undefined) {
        frame = window.requestAnimationFrame(syncScroll);
      }
    };

    const measure = () => {
      const overflow = viewport.scrollWidth - viewport.clientWidth;
      const visibleHeight = Math.min(
        window.innerHeight,
        visualViewport?.height ?? window.innerHeight,
      );
      const canPin =
        !reducedMotion.matches &&
        overflow > 1 &&
        content.offsetHeight <= visibleHeight;

      travel = canPin ? overflow : 0;
      scene.toggleAttribute("data-pinned", canPin);
      scene.style.setProperty("--rail-travel", `${travel}px`);
      viewport.tabIndex = canPin ? -1 : 0;
      scheduleScroll();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(content);
    observer.observe(viewport);
    observer.observe(track);
    window.addEventListener("scroll", scheduleScroll, { passive: true });
    window.addEventListener("resize", measure);
    visualViewport?.addEventListener("resize", measure);
    reducedMotion.addEventListener("change", measure);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleScroll);
      window.removeEventListener("resize", measure);
      visualViewport?.removeEventListener("resize", measure);
      reducedMotion.removeEventListener("change", measure);
      if (frame !== undefined) {
        window.cancelAnimationFrame(frame);
      }
      scene.removeAttribute("data-pinned");
      scene.style.removeProperty("--rail-travel");
      viewport.tabIndex = 0;
    };
  }, []);

  return { sceneRef, contentRef, viewportRef, trackRef };
}
