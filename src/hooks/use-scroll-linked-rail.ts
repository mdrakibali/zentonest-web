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
    const desktopRail = window.matchMedia("(min-width: 768px)");
    let travel = 0;
    let contentHeight = 0;
    let frame: number | undefined;

    const syncScroll = () => {
      frame = undefined;

      if (travel > 0) {
        const offset = Math.max(0, -scene.getBoundingClientRect().top);
        viewport.scrollLeft = Math.min(travel, offset);
      }
    };

    const scheduleScroll = () => {
      if (travel > 0 && frame === undefined) {
        frame = window.requestAnimationFrame(syncScroll);
      }
    };

    const keepFocusedCardVisible = (event: FocusEvent) => {
      const target = event.target;
      if (
        travel === 0 ||
        !(target instanceof HTMLElement) ||
        !target.matches(":focus-visible")
      ) {
        return;
      }

      const sceneTop = scene.getBoundingClientRect().top;
      const currentOffset = Math.min(travel, Math.max(0, -sceneTop));
      const card = target.getBoundingClientRect();
      const start = card.left - track.getBoundingClientRect().left;
      const end = start + card.width;
      if (
        start >= currentOffset &&
        end <= currentOffset + viewport.clientWidth
      ) {
        return;
      }

      const nextOffset =
        start < currentOffset ? start : end - viewport.clientWidth;
      window.scrollBy({
        top: sceneTop + Math.min(travel, Math.max(0, nextOffset)),
        behavior: "instant",
      });
    };

    const measure = () => {
      const overflow = track.scrollWidth - scene.clientWidth;
      contentHeight = content.offsetHeight;
      const canPin =
        desktopRail.matches &&
        !reducedMotion.matches &&
        overflow > 1 &&
        contentHeight <= window.innerHeight;

      travel = canPin ? overflow : 0;
      scene.toggleAttribute("data-pinned", canPin);
      scene.style.setProperty("--rail-travel", `${travel}px`);
      viewport.tabIndex = canPin ? -1 : 0;
      scheduleScroll();
    };

    const observer = new ResizeObserver((entries) => {
      if (
        entries.some(({ target }) => target === track) ||
        content.offsetHeight !== contentHeight
      ) {
        measure();
      }
    });
    observer.observe(content);
    observer.observe(track);
    window.addEventListener("scroll", scheduleScroll, { passive: true });
    viewport.addEventListener("focusin", keepFocusedCardVisible);
    window.addEventListener("resize", measure);
    desktopRail.addEventListener("change", measure);
    reducedMotion.addEventListener("change", measure);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleScroll);
      viewport.removeEventListener("focusin", keepFocusedCardVisible);
      window.removeEventListener("resize", measure);
      desktopRail.removeEventListener("change", measure);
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
