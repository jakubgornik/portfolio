import { useEffect, useState, type RefObject } from "react";
import { useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

export function useCardStack(stackRef: RefObject<HTMLElement | null>) {
  const reducedMotion = usePrefersReducedMotion();
  const [layout, setLayout] = useState({
    height: 1,
    heights: [] as number[],
    gap: 0,
    stickyTop: 100,
  });
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: [`start ${layout.stickyTop}px`, `end ${layout.stickyTop}px`],
  });

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const cards = Array.from(stack.children);
    const measure = () => {
      setLayout({
        height: Math.max(1, stack.offsetHeight),
        heights: cards.map((card) => card.clientHeight).filter(Boolean),
        gap: parseFloat(getComputedStyle(stack).rowGap) || 0,
        stickyTop: parseFloat(getComputedStyle(stack).scrollMarginTop),
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stack);
    cards.forEach((card) => observer.observe(card));
    measure();

    return () => observer.disconnect();
  }, [stackRef]);

  return { layout, progress: scrollYProgress, reducedMotion };
}

export type CardStack = ReturnType<typeof useCardStack>;

export function useStackedCard(
  { layout, progress, reducedMotion }: CardStack,
  index: number,
) {
  // Start receding when the next card reaches this card's bottom edge,
  // and finish when it reaches the shared sticky position.
  const cardHeight = layout.heights[index] ?? 1;
  const nextTop = layout.heights
    .slice(0, index + 1)
    .reduce((sum, h) => sum + h + layout.gap, 0);
  const overlapStart = (nextTop - cardHeight) / layout.height;
  const overlapEnd = nextTop / layout.height;
  const scale = useTransform(progress, [overlapStart, overlapEnd], [1, 0.96]);
  const tilt = useTransform(progress, [overlapStart, overlapEnd], [0, -8]);
  const dimming = useTransform(progress, [overlapStart, overlapEnd], [0, 0.22]);
  const canRecede = !reducedMotion && index < layout.heights.length - 1;

  return {
    stickyStyle: {
      zIndex: index,
      top: `min(80px, calc(100svh - ${cardHeight + 16}px))`,
    },
    transformStyle: {
      transformPerspective: 1200,
      rotateX: canRecede ? tilt : 0,
      scale: canRecede ? scale : 1,
      transformOrigin: "center top",
    },
    opacity: canRecede ? dimming : 0,
  };
}
