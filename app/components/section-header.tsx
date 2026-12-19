"use client";

import type { ReactNode } from "react";
import { useInView } from "react-intersection-observer";

export function HeadlineReveal({ children }: { children: ReactNode }) {
  const { ref, inView } = useInView({
    fallbackInView: true,
    triggerOnce: true,
  });
  return (
    <span
      ref={ref}
      className="headline-mask block overflow-hidden"
      data-visible={inView}
    >
      <span className="block">{children}</span>
    </span>
  );
}

export const SectionHeader = ({
  index,
  title,
}: {
  index: string;
  title: string;
}) => (
  <h2 className="flex items-center gap-2 whitespace-nowrap text-[22px] text-yellowishWhite sm:text-[32px]">
    <HeadlineReveal>
      <span className="text-lightGray">{index}.</span> {title}
    </HeadlineReveal>
    <span
      aria-hidden="true"
      className="section-rule h-px w-[30px] bg-lightGray mobile-lg:w-[60px] sm:w-[80px] md:w-[90px]"
    />
  </h2>
);
