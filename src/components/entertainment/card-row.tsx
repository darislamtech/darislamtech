"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

type CardRowProps = {
  items: { key: string; node: React.ReactNode }[];
  labels: { previous: string; next: string };
  /** Width of each card at each screen size, which sets how many show at a time. */
  itemClassName: string;
  /** Space between the cards; the widths in `itemClassName` count it. */
  gapClassName: string;
  /** Where the arrows sit: over the middle of the cards' picture, worked out from the card width (`100cqw` is the row). */
  arrowTopClassName: string;
  /** Changing it shows the row again from its first card (the videos sort reorders the row). */
  resetKey?: string;
};

/**
 * Cards in a single row, scrolled sideways: previous/next arrows on tablets and larger when the row has more than
 * fits, and swiped on phones, with a peek of the next card. Shared by the videos and the books of the Entertainment
 * pages; each passes its own card widths.
 */
export function CardRow({ items, labels, itemClassName, gapClassName, arrowTopClassName, resetKey }: CardRowProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const startArrow = useRef<HTMLButtonElement>(null);
  const endArrow = useRef<HTMLButtonElement>(null);
  // The arrow last pressed while it had keyboard focus. When the row then stops at that end, the arrow gets disabled
  // and would drop focus, so focus moves to the other arrow instead.
  const pressedArrow = useRef<"start" | "end" | null>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const pressed = pressedArrow.current;
    if (!pressed) return;
    const other = pressed === "start" ? "end" : "start";
    const active = document.activeElement;
    const pressedElement = (pressed === "start" ? startArrow : endArrow).current;
    if (edges[pressed] && !edges[other] && (active === pressedElement || active === document.body)) {
      (other === "start" ? startArrow : endArrow).current?.focus();
      pressedArrow.current = null;
    }
  });

  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    // scrollLeft is negative in right-to-left pages, so compare its distance from the start.
    const update = () => {
      const position = Math.abs(element.scrollLeft);
      const max = element.scrollWidth - element.clientWidth;
      setEdges({ start: position <= 1, end: position >= max - 1 });
    };
    update();
    element.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => {
      element.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [items]);

  useEffect(() => {
    scroller.current?.scrollTo({ left: 0 });
  }, [resetKey]);

  function move(direction: 1 | -1) {
    const element = scroller.current;
    if (!element) return;
    const side = direction === 1 ? "end" : "start";
    pressedArrow.current = document.activeElement === (side === "end" ? endArrow : startArrow).current ? side : null;
    const rtl = getComputedStyle(element).direction === "rtl";
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: direction * element.clientWidth * (rtl ? -1 : 1), behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <div className="relative @container">
      {/* A sideways scroller clips whatever is drawn outside it, such as the random pick's gold outline and focus
          rings, so it gets 8px of room on every side, cancelled by a negative margin: the cards' widths and the
          arrows (placed from the outer box) stay as they are. */}
      <div
        ref={scroller}
        className={cn(
          "-m-2 flex snap-x snap-mandatory scroll-px-2 overflow-x-auto p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          gapClassName,
        )}
      >
        {items.map((item) => (
          <div key={item.key} className={cn("shrink-0 snap-start", itemClassName)}>
            {item.node}
          </div>
        ))}
      </div>
      {!(edges.start && edges.end) && (
        <>
          <RowArrow ref={startArrow} label={labels.previous} disabled={edges.start} onClick={() => move(-1)} side="start" top={arrowTopClassName} />
          <RowArrow ref={endArrow} label={labels.next} disabled={edges.end} onClick={() => move(1)} side="end" top={arrowTopClassName} />
        </>
      )}
    </div>
  );
}

// Arrows show from tablets up; phones swipe instead.
type RowArrowProps = {
  ref: React.Ref<HTMLButtonElement>;
  label: string;
  disabled: boolean;
  onClick: () => void;
  side: "start" | "end";
  top: string;
};

function RowArrow({ ref, label, disabled, onClick, side, top }: RowArrowProps) {
  const Icon = side === "start" ? ChevronLeft : ChevronRight;
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "absolute z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-ink shadow-lift transition-opacity hover:bg-paper-2 disabled:pointer-events-none disabled:opacity-0 sm:grid",
        top,
        side === "start" ? "-start-3" : "-end-3",
      )}
    >
      <Icon aria-hidden="true" className="size-5 rtl:rotate-180" />
    </button>
  );
}
