import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const MOBILE_QUERY = "(max-width: 767px)";
/** Fixed site header (components/navigation.tsx); cards are hidden behind it. */
const HEADER_HEIGHT = 80;
/** The first card opens once its top rises above this share of the screen. */
const OPEN_TRIGGER = 0.6;
const SCROLL_IDLE_MS = 150;

/**
 * Mobile-only accordion driven by page scroll. A card opens when the one before
 * it has left the top of the screen, and closes once it is off screen itself.
 *
 * Cards are the direct children of `containerRef`; each one holds its
 * collapsible area in a `[data-accordion-panel]` element.
 */
export function useScrollAccordion() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const openRef = useRef<ReadonlySet<number>>(new Set());
  // Cards the visitor closed by hand: left alone until they go off screen.
  const dismissedRef = useRef(new Set<number>());
  const [openIndexes, setOpenIndexes] = useState(openRef.current);

  const commit = useCallback((next: ReadonlySet<number>) => {
    openRef.current = next;
    setOpenIndexes(next);
  }, []);

  const toggle = useCallback(
    (index: number) => {
      const next = new Set(openRef.current);
      if (next.delete(index)) {
        dismissedRef.current.add(index);
      } else {
        next.add(index);
        dismissedRef.current.delete(index);
      }
      commit(next);
    },
    [commit]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const media = window.matchMedia(MOBILE_QUERY);
    let lastY = window.scrollY;
    let frame = 0;
    let idleTimer = 0;
    let touching = false;

    const getCards = () => Array.from(container.children) as HTMLElement[];

    const update = () => {
      frame = 0;
      if (!media.matches) return;

      const scrollingUp = window.scrollY < lastY;
      lastY = window.scrollY;

      const rects = getCards().map((card) => card.getBoundingClientRect());
      const next = new Set(openRef.current);

      rects.forEach((rect, index) => {
        const isBelow = rect.top >= window.innerHeight;
        if (isBelow) next.delete(index);
        if (isBelow || rect.bottom <= HEADER_HEIGHT) {
          dismissedRef.current.delete(index);
        }
      });

      let current = rects.findIndex((rect) => rect.bottom > HEADER_HEIGHT);
      // Going up, a closed card still partly behind the header has to wait until
      // it is fully visible; until then the card below it is the current one.
      if (
        scrollingUp &&
        current !== -1 &&
        rects[current].top < HEADER_HEIGHT &&
        !next.has(current) &&
        !dismissedRef.current.has(current)
      ) {
        current += 1;
      }
      const rect = rects[current];
      if (rect && !dismissedRef.current.has(current)) {
        // Don't expand a card that is already mostly scrolled past, as that
        // would push the visible content down.
        const minTop = HEADER_HEIGHT - (scrollingUp ? 0 : rect.height / 2);
        if (
          rect.top >= minTop &&
          rect.top <= window.innerHeight * OPEN_TRIGGER
        ) {
          next.add(current);
        }
      }

      const previous = openRef.current;
      const changed =
        next.size !== previous.size ||
        Array.from(next).some((index) => !previous.has(index));
      if (changed) commit(next);
    };

    // Collapsing a card above the screen shortens the page, so wait until
    // scrolling has stopped and correct the scroll position in the same frame.
    const closePassedCards = () => {
      if (!media.matches || touching) return;

      const cards = getCards();
      const passed = Array.from(openRef.current).filter(
        (index) => cards[index].getBoundingClientRect().bottom <= HEADER_HEIGHT
      );
      if (passed.length === 0) return;

      const panels = passed.map(
        (index) =>
          cards[index].querySelector<HTMLElement>("[data-accordion-panel]")!
      );
      const root = document.documentElement;
      // Keep the browser's own scroll anchoring from correcting it twice.
      root.style.setProperty("overflow-anchor", "none");
      panels.forEach((panel) =>
        panel.style.setProperty("transition", "none")
      );

      const heightBefore = container.getBoundingClientRect().height;
      const next = new Set(openRef.current);
      passed.forEach((index) => next.delete(index));
      flushSync(() => commit(next));
      const removed = heightBefore - container.getBoundingClientRect().height;
      window.scrollBy({ top: -removed, behavior: "instant" });
      lastY = window.scrollY;

      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          root.style.removeProperty("overflow-anchor");
          panels.forEach((panel) => panel.style.removeProperty("transition"));
        })
      );
    };

    const scheduleIdle = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(closePassedCards, SCROLL_IDLE_MS);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
      scheduleIdle();
    };
    const onTouchStart = () => {
      touching = true;
    };
    const onTouchEnd = (event: TouchEvent) => {
      touching = event.touches.length > 0;
      scheduleIdle();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [commit]);

  return { containerRef, openIndexes, toggle };
}
