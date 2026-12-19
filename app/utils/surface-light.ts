import type { PointerEvent } from "react";

// Measure the stationary wrapper so the tilted face never shifts its own hit area.
export const surfaceLight = {
  onPointerMove({
    currentTarget,
    clientX,
    clientY,
    pointerType,
  }: PointerEvent<HTMLElement>) {
    if (
      pointerType === "touch" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const rect = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty(
      "--px",
      String((2 * (clientX - rect.left)) / rect.width - 1),
    );
    currentTarget.style.setProperty(
      "--py",
      String((2 * (clientY - rect.top)) / rect.height - 1),
    );
  },
  onPointerLeave({ currentTarget }: PointerEvent<HTMLElement>) {
    currentTarget.style.removeProperty("--px");
    currentTarget.style.removeProperty("--py");
  },
};
