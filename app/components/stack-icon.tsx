import type { CSSProperties } from "react";
// Single-colour paths from Simple Icons 13.21.0 (CC0), https://simpleicons.org
import logos from "./svg/stack-logos.json";

const custom = {
  REST: {
    color: "#62C8EA",
    path: "M3 8h17m-5-5 5 5-5 5M21 16H4m5-5-5 5 5 5",
  },
  Playwright: {
    color: "#45BA4B",
    path: "M9 8q6 2 13-1v6c0 5-3 8-7 9-4-1-6-4-6-9z M12 12h1m5 0h1m-6 4q2.5 3 5 0 M6 16Q2 14 2 8V2q6 3 13 1v2 M5 7h1",
  },
};

export function StackIcon({
  title,
}: {
  title: keyof typeof logos | keyof typeof custom;
}) {
  const outlined = title === "REST" || title === "Playwright";
  const icon = outlined ? custom[title] : logos[title];
  if (!icon) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      style={{ "--brand": icon.color } as CSSProperties}
      className="h-9 w-9 text-grayishWhite/75 group-hover:text-[var(--brand)] motion-safe:transition-colors motion-safe:duration-300 sm:h-11 sm:w-11"
      stroke={outlined ? "currentColor" : "none"}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={outlined ? "none" : "currentColor"}
    >
      <path d={icon.path} />
    </svg>
  );
}
