"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  TOOL_CATEGORIES,
  filterTools,
  type LarpeesTool,
  type ToolFilterCategory,
} from "@/data/tools";
import { ToolRow } from "./ToolRow";

interface ToolDirectoryProps {
  tools: readonly LarpeesTool[];
}

type DirectoryView = "carousel" | "list";

interface TrackItem {
  trackKey: string;
  tool: LarpeesTool;
  isClone: boolean;
}

const INDICATOR_BASE_WIDTH = 56;
const SETTLE_DEBOUNCE_MS = 100;
const SNAP_DURATION_MS = 300;
const TOUCH_RESUME_DELAY_MS = 1200;
const WHEEL_RESUME_DELAY_MS = 600;
const DRIFT_PX_PER_FRAME = 0.45;
const CLONE_SET_PREFIXES = ["before-0", "before-1"] as const;
const CLONE_SET_SUFFIXES = ["after-0", "after-1"] as const;

function centerOffsetFor(list: HTMLElement, el: HTMLElement): number {
  return el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2;
}

function getRenderedCards(list: HTMLElement): HTMLLIElement[] {
  return Array.from(list.querySelectorAll<HTMLLIElement>(".tool-row"));
}

function findNearestCard(
  list: HTMLElement,
  cards: HTMLLIElement[]
): { card: HTMLLIElement; domIndex: number } | null {
  if (!cards.length) return null;

  const viewMid = list.scrollLeft + list.clientWidth / 2;
  let bestCard = cards[0];
  let bestIndex = 0;
  let bestDist = Infinity;

  for (let i = 0; i < cards.length; i += 1) {
    const card = cards[i];
    const cardMid = card.offsetLeft + card.offsetWidth / 2;
    const dist = Math.abs(cardMid - viewMid);
    if (dist < bestDist) {
      bestDist = dist;
      bestCard = card;
      bestIndex = i;
    }
  }

  return { card: bestCard, domIndex: bestIndex };
}

export function ToolDirectory({ tools }: ToolDirectoryProps) {
  const [activeCat, setActiveCat] = useState<ToolFilterCategory>("all");
  const [query, setQuery] = useState("");
  const [activeView, setActiveView] = useState<DirectoryView>("carousel");
  const [activeIndex, setActiveIndex] = useState(0);
  const [driftPaused, setDriftPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const listRef = useRef<HTMLUListElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const tabRefs = useRef<
    Partial<Record<ToolFilterCategory, HTMLButtonElement | null>>
  >({});
  const indicatorRef = useRef<HTMLSpanElement | null>(null);

  const filteredTools = useMemo(
    () => filterTools(tools, activeCat, query),
    [tools, activeCat, query]
  );

  const isCarousel = activeView === "carousel";
  const shouldLoop = isCarousel && filteredTools.length >= 2;

  const trackItems = useMemo<TrackItem[]>(() => {
    if (!filteredTools.length) return [];

    const mainItems: TrackItem[] = filteredTools.map((tool) => ({
      trackKey: `main-${tool.slug}`,
      tool,
      isClone: false,
    }));

    if (!shouldLoop) {
      return mainItems;
    }

    const beforeItems = CLONE_SET_PREFIXES.flatMap((prefix) =>
      filteredTools.map((tool) => ({
        trackKey: `${prefix}-${tool.slug}`,
        tool,
        isClone: true,
      }))
    );

    const afterItems = CLONE_SET_SUFFIXES.flatMap((suffix) =>
      filteredTools.map((tool) => ({
        trackKey: `${suffix}-${tool.slug}`,
        tool,
        isClone: true,
      }))
    );

    return [...beforeItems, ...mainItems, ...afterItems];
  }, [filteredTools, shouldLoop]);

  const activeViewRef = useRef(activeView);
  activeViewRef.current = activeView;
  const shouldLoopRef = useRef(shouldLoop);
  shouldLoopRef.current = shouldLoop;
  const filteredToolsRef = useRef(filteredTools);
  filteredToolsRef.current = filteredTools;
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;
  const driftPausedRef = useRef(driftPaused);
  driftPausedRef.current = driftPaused;
  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  const pointerPausedRef = useRef(false);
  const wheelPausedRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isProgrammaticRef = useRef(false);
  const pendingTargetRef = useRef<number | null>(null);
  const snapRafRef = useRef<number | null>(null);
  const setWidthRef = useRef(0);
  const lastDriftLeftRef = useRef(0);
  const driftFloatRef = useRef(0);
  const driftReadyRef = useRef(false);

  const settleTimerRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);
  const touchResumeTimerRef = useRef<number | null>(null);
  const wheelResumeTimerRef = useRef<number | null>(null);

  const clearTimer = (ref: { current: number | null }) => {
    if (ref.current !== null) {
      window.clearTimeout(ref.current);
      ref.current = null;
    }
  };

  const isDriftActiveNow = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return false;
    }
    return (
      activeViewRef.current === "carousel" &&
      shouldLoopRef.current &&
      setWidthRef.current > 0 &&
      driftReadyRef.current &&
      !driftPausedRef.current &&
      !pointerPausedRef.current &&
      !wheelPausedRef.current &&
      !isTouchingRef.current &&
      !isProgrammaticRef.current &&
      !reducedMotionRef.current
    );
  }, []);

  const measureSetWidth = useCallback(
    (list: HTMLUListElement, itemCount: number): number => {
      if (itemCount < 2) return 0;
      const cards = getRenderedCards(list);
      const mainStart = cards[itemCount * CLONE_SET_PREFIXES.length];
      const afterStart = cards[itemCount * (CLONE_SET_PREFIXES.length + 1)];
      if (mainStart && afterStart) {
        return afterStart.offsetLeft - mainStart.offsetLeft;
      }
      return 0;
    },
    []
  );

  const normalizeLoop = useCallback((list: HTMLUListElement) => {
    const setWidth = setWidthRef.current;
    const items = filteredToolsRef.current;
    if (!setWidth || activeViewRef.current !== "carousel" || items.length < 2) {
      return;
    }

    const cards = getRenderedCards(list);
    const firstOriginal = cards[items.length * CLONE_SET_PREFIXES.length];
    if (!firstOriginal) return;

    const origin0 = centerOffsetFor(list, firstOriginal);
    const minAnchor = origin0 - setWidth * 0.75;
    const maxAnchor = origin0 + setWidth * 1.25;

    if (list.scrollLeft < minAnchor) {
      list.scrollLeft += setWidth;
      driftFloatRef.current += setWidth;
    } else if (list.scrollLeft > maxAnchor) {
      list.scrollLeft -= setWidth;
      driftFloatRef.current -= setWidth;
    }
  }, []);

  const updateCenterFocus = useCallback((list: HTMLUListElement) => {
    const cards = getRenderedCards(list);
    if (!cards.length) return;

    if (activeViewRef.current !== "carousel") {
      cards.forEach((card) => card.classList.remove("is-center"));
      return;
    }

    if (cards.length === 1) {
      cards[0].classList.add("is-center");
      if (activeIndexRef.current !== 0) {
        activeIndexRef.current = 0;
        setActiveIndex(0);
      }
      return;
    }

    const nearest = findNearestCard(list, cards);
    if (!nearest) return;

    cards.forEach((card) =>
      card.classList.toggle("is-center", card === nearest.card)
    );

    const matchedSlug = nearest.card.dataset.slug;
    const matchedIdx = filteredToolsRef.current.findIndex(
      (tool) => tool.slug === matchedSlug
    );
    if (matchedIdx !== -1 && matchedIdx !== activeIndexRef.current) {
      activeIndexRef.current = matchedIdx;
      setActiveIndex(matchedIdx);
    }
  }, []);

  const cancelSnapAnimation = useCallback(() => {
    if (snapRafRef.current !== null) {
      window.cancelAnimationFrame(snapRafRef.current);
      snapRafRef.current = null;
    }
  }, []);

  const finishProgrammaticScroll = useCallback(() => {
    cancelSnapAnimation();
    clearTimer(programmaticTimerRef);
    isProgrammaticRef.current = false;
    const list = listRef.current;
    const target = pendingTargetRef.current;
    pendingTargetRef.current = null;
    if (!list) return;
    if (target !== null && Math.abs(list.scrollLeft - target) > 1) {
      list.scrollLeft = target;
    }
    normalizeLoop(list);
    updateCenterFocus(list);
    lastDriftLeftRef.current = list.scrollLeft;
    driftFloatRef.current = list.scrollLeft;
  }, [cancelSnapAnimation, normalizeLoop, updateCenterFocus]);

  const scrollToOffset = useCallback(
    (list: HTMLUListElement, target: number) => {
      cancelSnapAnimation();
      clearTimer(settleTimerRef);
      clearTimer(programmaticTimerRef);
      isProgrammaticRef.current = true;
      pendingTargetRef.current = target;

      const start = list.scrollLeft;
      const distance = target - start;
      if (reducedMotionRef.current || Math.abs(distance) <= 1) {
        list.scrollLeft = target;
        finishProgrammaticScroll();
        return;
      }

      const startTime = performance.now();
      const step = (now: number) => {
        if (!isProgrammaticRef.current) return;
        const elapsed = Math.max(0, now - startTime);
        const t = Math.min(1, elapsed / SNAP_DURATION_MS);
        const eased = 1 - Math.pow(1 - t, 3);
        list.scrollLeft = start + distance * eased;
        updateCenterFocus(list);
        if (t < 1) {
          snapRafRef.current = window.requestAnimationFrame(step);
        } else {
          finishProgrammaticScroll();
        }
      };

      snapRafRef.current = window.requestAnimationFrame(step);
      programmaticTimerRef.current = window.setTimeout(
        finishProgrammaticScroll,
        SNAP_DURATION_MS + 50
      );
    },
    [cancelSnapAnimation, finishProgrammaticScroll, updateCenterFocus]
  );

  const snapToNearest = useCallback(() => {
    clearTimer(settleTimerRef);
    if (
      activeViewRef.current !== "carousel" ||
      !shouldLoopRef.current ||
      isTouchingRef.current ||
      isProgrammaticRef.current
    ) {
      return;
    }

    const list = listRef.current;
    if (!list) return;

    normalizeLoop(list);
    const cards = getRenderedCards(list);
    const nearest = findNearestCard(list, cards);
    if (!nearest) return;

    const target = centerOffsetFor(list, nearest.card);
    if (Math.abs(list.scrollLeft - target) <= 1) {
      updateCenterFocus(list);
      lastDriftLeftRef.current = list.scrollLeft;
      driftFloatRef.current = list.scrollLeft;
      return;
    }

    scrollToOffset(list, target);
  }, [normalizeLoop, scrollToOffset, updateCenterFocus]);

  const announceSlide = useCallback((index: number) => {
    const items = filteredToolsRef.current;
    const tool = items[index];
    if (!tool) return;
    setAnnouncement(`Showing ${index + 1} of ${items.length}: ${tool.name}`);
  }, []);

  const stepCarousel = useCallback(
    (delta: -1 | 1, announce: boolean) => {
      const list = listRef.current;
      const items = filteredToolsRef.current;
      if (!list || items.length < 2 || activeViewRef.current !== "carousel") {
        return;
      }

      normalizeLoop(list);
      const cards = getRenderedCards(list);
      const nearest = findNearestCard(list, cards);
      if (!nearest) return;

      const adjacentIndex = Math.max(
        0,
        Math.min(cards.length - 1, nearest.domIndex + delta)
      );
      const adjacentCard = cards[adjacentIndex];
      if (!adjacentCard) return;

      const nextToolIdx = items.findIndex(
        (tool) => tool.slug === adjacentCard.dataset.slug
      );
      if (nextToolIdx !== -1) {
        activeIndexRef.current = nextToolIdx;
        setActiveIndex(nextToolIdx);
        if (announce) {
          announceSlide(nextToolIdx);
        }
      }

      scrollToOffset(list, centerOffsetFor(list, adjacentCard));
    },
    [announceSlide, normalizeLoop, scrollToOffset]
  );

  const jumpToSlide = useCallback(
    (index: number, announce: boolean) => {
      const list = listRef.current;
      const items = filteredToolsRef.current;
      if (!list || !items[index]) return;

      activeIndexRef.current = index;
      setActiveIndex(index);
      if (announce) {
        announceSlide(index);
      }

      if (shouldLoopRef.current) {
        const cards = getRenderedCards(list);
        const targetCard =
          cards[items.length * CLONE_SET_PREFIXES.length + index];
        if (targetCard) {
          scrollToOffset(list, centerOffsetFor(list, targetCard));
        }
      }
    },
    [announceSlide, scrollToOffset]
  );

  const recenterCurrentCard = useCallback(() => {
    const list = listRef.current;
    const items = filteredToolsRef.current;
    if (!list || activeViewRef.current !== "carousel" || !items.length) return;

    if (items.length < 2) {
      setWidthRef.current = 0;
      list.scrollLeft = 0;
      updateCenterFocus(list);
      return;
    }

    setWidthRef.current = measureSetWidth(list, items.length);
    const cards = getRenderedCards(list);
    const clampedIndex = Math.min(activeIndexRef.current, items.length - 1);
    const targetCard =
      cards[items.length * CLONE_SET_PREFIXES.length + clampedIndex];
    if (targetCard) {
      list.scrollLeft = centerOffsetFor(list, targetCard);
      lastDriftLeftRef.current = list.scrollLeft;
      driftFloatRef.current = list.scrollLeft;
    }
    updateCenterFocus(list);
  }, [measureSetWidth, updateCenterFocus]);

  const updateIndicator = useCallback((category: ToolFilterCategory) => {
    const activeButton = tabRefs.current[category];
    const indicator = indicatorRef.current;
    if (!activeButton || !indicator) return;

    const scaleX = activeButton.offsetWidth / INDICATOR_BASE_WIDTH;
    indicator.style.transform = `translateX(${activeButton.offsetLeft}px) scaleX(${scaleX})`;
  }, []);

  // Track prefers-reduced-motion media query
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reducedMotionRef.current = media.matches;
      setReducedMotion(media.matches);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  // Delay starting drift briefly after initial mount so initial stage entrance settles centered
  useEffect(() => {
    const readyTimer = window.setTimeout(() => {
      driftReadyRef.current = true;
    }, 380);
    return () => window.clearTimeout(readyTimer);
  }, []);

  // Sync category tab indicator on activeCat change, resize, and font load
  useEffect(() => {
    updateIndicator(activeCat);

    const handleResize = () => {
      updateIndicator(activeCat);
      if (activeViewRef.current === "carousel") {
        clearTimer(settleTimerRef);
        clearTimer(programmaticTimerRef);
        isProgrammaticRef.current = false;
        recenterCurrentCard();
      }
    };
    window.addEventListener("resize", handleResize);

    let cancelled = false;
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          updateIndicator(activeCat);
        }
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("resize", handleResize);
    };
  }, [activeCat, recenterCurrentCard, updateIndicator]);

  // Position track whenever view or filtered tool list changes
  useLayoutEffect(() => {
    clearTimer(settleTimerRef);
    clearTimer(programmaticTimerRef);
    isProgrammaticRef.current = false;

    const list = listRef.current;
    if (!list) {
      setWidthRef.current = 0;
      return;
    }

    if (activeView !== "carousel" || filteredTools.length === 0) {
      setWidthRef.current = 0;
      updateCenterFocus(list);
      activeIndexRef.current = 0;
      setActiveIndex(0);
      return;
    }

    if (filteredTools.length === 1) {
      setWidthRef.current = 0;
      list.scrollLeft = 0;
      activeIndexRef.current = 0;
      setActiveIndex(0);
      updateCenterFocus(list);
      return;
    }

    setWidthRef.current = measureSetWidth(list, filteredTools.length);
    const cards = getRenderedCards(list);
    const firstOriginal =
      cards[filteredTools.length * CLONE_SET_PREFIXES.length];
    activeIndexRef.current = 0;
    setActiveIndex(0);
    if (firstOriginal) {
      list.scrollLeft = centerOffsetFor(list, firstOriginal);
      lastDriftLeftRef.current = list.scrollLeft;
      driftFloatRef.current = list.scrollLeft;
    }
    updateCenterFocus(list);
  }, [activeView, filteredTools, measureSetWidth, updateCenterFocus]);

  // Attach scroll, scrollend, wheel, and touch listeners to #tool-list
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const handleScroll = () => {
      if (activeViewRef.current !== "carousel" || !shouldLoopRef.current) {
        return;
      }

      if (isProgrammaticRef.current) {
        updateCenterFocus(list);
        return;
      }

      if (
        isDriftActiveNow() &&
        Math.abs(list.scrollLeft - lastDriftLeftRef.current) <= 2
      ) {
        return;
      }

      normalizeLoop(list);
      updateCenterFocus(list);

      if (!isTouchingRef.current) {
        clearTimer(settleTimerRef);
        settleTimerRef.current = window.setTimeout(
          snapToNearest,
          SETTLE_DEBOUNCE_MS
        );
      }
    };

    const handleScrollEnd = () => {
      if (activeViewRef.current !== "carousel" || !shouldLoopRef.current) {
        return;
      }

      if (isProgrammaticRef.current) {
        return;
      }

      if (
        isDriftActiveNow() &&
        Math.abs(list.scrollLeft - lastDriftLeftRef.current) <= 2
      ) {
        return;
      }

      if (!isTouchingRef.current) {
        clearTimer(settleTimerRef);
        settleTimerRef.current = window.setTimeout(snapToNearest, 16);
      }
    };

    const handleWheel = (event: WheelEvent) => {
      if (activeViewRef.current !== "carousel" || !shouldLoopRef.current) {
        return;
      }
      if (Math.abs(event.deltaX) > 0) {
        cancelSnapAnimation();
        isProgrammaticRef.current = false;
        pendingTargetRef.current = null;
        clearTimer(programmaticTimerRef);
        wheelPausedRef.current = true;
        clearTimer(wheelResumeTimerRef);
        wheelResumeTimerRef.current = window.setTimeout(() => {
          wheelPausedRef.current = false;
        }, WHEEL_RESUME_DELAY_MS);
      }
    };

    const handleTouchStart = () => {
      isTouchingRef.current = true;
      pointerPausedRef.current = true;
      cancelSnapAnimation();
      isProgrammaticRef.current = false;
      pendingTargetRef.current = null;
      clearTimer(programmaticTimerRef);
      clearTimer(settleTimerRef);
      clearTimer(touchResumeTimerRef);
    };

    const handleTouchEnd = () => {
      isTouchingRef.current = false;
      clearTimer(settleTimerRef);
      settleTimerRef.current = window.setTimeout(
        snapToNearest,
        SETTLE_DEBOUNCE_MS
      );
      clearTimer(touchResumeTimerRef);
      touchResumeTimerRef.current = window.setTimeout(() => {
        pointerPausedRef.current = false;
      }, TOUCH_RESUME_DELAY_MS);
    };

    list.addEventListener("scroll", handleScroll, { passive: true });
    list.addEventListener("scrollend", handleScrollEnd);
    list.addEventListener("wheel", handleWheel, { passive: true });
    list.addEventListener("touchstart", handleTouchStart, { passive: true });
    list.addEventListener("touchend", handleTouchEnd, { passive: true });
    list.addEventListener("touchcancel", handleTouchEnd, { passive: true });

    return () => {
      list.removeEventListener("scroll", handleScroll);
      list.removeEventListener("scrollend", handleScrollEnd);
      list.removeEventListener("wheel", handleWheel);
      list.removeEventListener("touchstart", handleTouchStart);
      list.removeEventListener("touchend", handleTouchEnd);
      list.removeEventListener("touchcancel", handleTouchEnd);
      cancelSnapAnimation();
      clearTimer(settleTimerRef);
      clearTimer(programmaticTimerRef);
      clearTimer(touchResumeTimerRef);
      clearTimer(wheelResumeTimerRef);
    };
  }, [
    cancelSnapAnimation,
    filteredTools.length,
    finishProgrammaticScroll,
    isDriftActiveNow,
    normalizeLoop,
    snapToNearest,
    updateCenterFocus,
  ]);

  // Continuous drift + scrollLeft change watcher so deliberate scrolls always settle dead-center
  useEffect(() => {
    if (!shouldLoop) {
      return;
    }

    let rafId = 0;
    const tick = () => {
      const list = listRef.current;
      if (list && activeViewRef.current === "carousel") {
        if (isDriftActiveNow()) {
          if (Math.abs(driftFloatRef.current - list.scrollLeft) > 2) {
            driftFloatRef.current = list.scrollLeft;
          }
          driftFloatRef.current += DRIFT_PX_PER_FRAME;
          const nextInt = Math.floor(driftFloatRef.current);
          if (nextInt !== Math.floor(list.scrollLeft)) {
            list.scrollLeft = nextInt;
            normalizeLoop(list);
            lastDriftLeftRef.current = list.scrollLeft;
            updateCenterFocus(list);
          }
        } else if (
          !isProgrammaticRef.current &&
          !isTouchingRef.current &&
          Math.abs(list.scrollLeft - lastDriftLeftRef.current) > 2
        ) {
          lastDriftLeftRef.current = list.scrollLeft;
          driftFloatRef.current = list.scrollLeft;
          normalizeLoop(list);
          updateCenterFocus(list);
          clearTimer(settleTimerRef);
          settleTimerRef.current = window.setTimeout(
            snapToNearest,
            SETTLE_DEBOUNCE_MS
          );
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    isDriftActiveNow,
    normalizeLoop,
    shouldLoop,
    snapToNearest,
    updateCenterFocus,
  ]);

  const handleToggleDrift = () => {
    const nextPaused = !driftPaused;
    driftPausedRef.current = nextPaused;
    setDriftPaused(nextPaused);

    if (nextPaused && listRef.current && shouldLoopRef.current) {
      const list = listRef.current;
      normalizeLoop(list);
      const cards = getRenderedCards(list);
      const nearest = findNearestCard(list, cards);
      if (nearest) {
        const target = centerOffsetFor(list, nearest.card);
        if (Math.abs(list.scrollLeft - target) > 0.5) {
          list.scrollLeft = target;
          lastDriftLeftRef.current = target;
          driftFloatRef.current = target;
          updateCenterFocus(list);
        }
      }
    }
  };

  const handleListClick = (event: MouseEvent<HTMLUListElement>) => {
    if (activeView !== "carousel" || !listRef.current) return;
    const target = event.target as HTMLElement | null;
    if (!target || target.closest("a, button")) return;

    const card = target.closest<HTMLLIElement>(".tool-row");
    if (!card || card.classList.contains("is-center")) return;

    scrollToOffset(listRef.current, centerOffsetFor(listRef.current, card));
  };

  const handleListBlur = (event: FocusEvent<HTMLUListElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      pointerPausedRef.current = false;
    }
  };

  const handleSectionKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (
      activeView !== "carousel" ||
      document.activeElement === searchRef.current
    ) {
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepCarousel(1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepCarousel(-1, true);
    }
  };

  const viewportClassName = [
    "carousel-viewport",
    isCarousel ? "is-carousel" : "",
    shouldLoop ? "is-loop" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const listClassName = [
    "tool-list",
    isCarousel ? "view-carousel" : "view-list",
    isCarousel && (driftPaused || reducedMotion) ? "is-snapping" : "",
    isCarousel && filteredTools.length === 1 ? "is-single" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id="tools"
      className="stage-section enter-5"
      aria-label="Published Larpees tools"
      onKeyDown={handleSectionKeyDown}
    >
      <div className="stage-bar">
        <div
          className="stage-tabs"
          id="stage-tabs"
          role="group"
          aria-label="Filter by category"
        >
          {TOOL_CATEGORIES.map((tab) => (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              className="tab-btn"
              type="button"
              data-cat={tab.id}
              aria-pressed={activeCat === tab.id}
              onClick={() => setActiveCat(tab.id)}
            >
              {tab.label}
            </button>
          ))}
          <span
            ref={indicatorRef}
            className="tab-indicator"
            id="tab-indicator"
            aria-hidden="true"
          />
        </div>

        <div className="stage-right">
          <input
            ref={searchRef}
            id="tool-search"
            className="search-input"
            type="search"
            placeholder="Filter tools..."
            aria-label="Filter Larpees tools"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <div
            className="view-switch"
            role="group"
            aria-label="Directory layout"
          >
            <button
              className="view-btn"
              type="button"
              data-view="carousel"
              aria-pressed={activeView === "carousel"}
              onClick={() => setActiveView("carousel")}
            >
              Carousel
            </button>
            <button
              className="view-btn"
              type="button"
              data-view="list"
              aria-pressed={activeView === "list"}
              onClick={() => setActiveView("list")}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {filteredTools.length > 0 && (
        <div className={viewportClassName} id="carousel-viewport">
          <ul
            ref={listRef}
            className={listClassName}
            id="tool-list"
            aria-label="Projects list"
            onClick={handleListClick}
            onMouseEnter={() => {
              pointerPausedRef.current = true;
            }}
            onMouseLeave={() => {
              pointerPausedRef.current = false;
            }}
            onFocus={() => {
              pointerPausedRef.current = true;
            }}
            onBlur={handleListBlur}
          >
            {trackItems.map((item) => (
              <ToolRow
                key={item.trackKey}
                tool={item.tool}
                isClone={item.isClone}
              />
            ))}
          </ul>
        </div>
      )}

      <script
        dangerouslySetInnerHTML={{
          __html:
            "(function(){var l=document.getElementById('tool-list');if(!l||!l.classList.contains('view-carousel'))return;var c=l.querySelector('.tool-row:not([data-clone=\"true\"])');if(!c)return;l.scrollLeft=c.offsetLeft-(l.clientWidth-c.offsetWidth)/2;})();",
        }}
      />

      <div
        className={filteredTools.length === 0 ? "empty-state" : "sr-only"}
        id="empty-state"
        role="status"
        aria-live="polite"
      >
        {filteredTools.length === 0
          ? "No published tools match that filter."
          : ""}
      </div>

      <div
        className="carousel-controls"
        id="carousel-controls"
        hidden={!isCarousel || filteredTools.length === 0}
      >
        <div
          className="carousel-dots"
          id="carousel-dots"
          role="group"
          aria-label="Choose project slide"
        >
          {filteredTools.map((tool, idx) => (
            <button
              key={tool.slug}
              type="button"
              className="dot-btn"
              aria-label={`Show ${tool.name}`}
              aria-current={idx === activeIndex ? "true" : undefined}
              onClick={() => jumpToSlide(idx, true)}
            >
              <span className="dot-bar" aria-hidden="true" />
            </button>
          ))}
        </div>

        <span className="sr-only" id="carousel-status" aria-live="polite">
          {announcement}
        </span>

        <div className="carousel-nav">
          <button
            className="btn btn-secondary btn-icon"
            id="toggle-drift"
            type="button"
            hidden={!shouldLoop || reducedMotion}
            aria-label="Pause continuous scroll"
            title={
              driftPaused
                ? "Resume continuous scroll"
                : "Pause continuous scroll"
            }
            aria-pressed={driftPaused}
            onClick={handleToggleDrift}
          >
            {driftPaused ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            )}
          </button>

          <button
            className="btn btn-secondary btn-icon"
            id="prev-slide"
            type="button"
            aria-label="Previous project"
            disabled={!shouldLoop}
            onClick={() => stepCarousel(-1, true)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            className="btn btn-secondary btn-icon"
            id="next-slide"
            type="button"
            aria-label="Next project"
            disabled={!shouldLoop}
            onClick={() => stepCarousel(1, true)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
