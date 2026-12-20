export const HamburgerMenu = ({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: () => void;
}) => (
  <button
    id="hamburger-menu"
    aria-label="Menu"
    aria-controls="aside-menu"
    aria-expanded={open}
    onClick={onToggle}
    className="-mr-2 grid h-11 w-11 place-items-center"
  >
    <span aria-hidden="true" className="relative block w-6">
      <span
        className={`absolute left-0 block h-[2px] w-full rounded bg-yellowishWhite motion-safe:transition-transform motion-safe:duration-300 ${open ? "rotate-45" : "-translate-y-1"}`}
      />
      <span
        className={`absolute left-0 block h-[2px] rounded bg-yellowishWhite motion-safe:transition-all motion-safe:duration-300 ${open ? "w-full -rotate-45" : "w-4 translate-y-1"}`}
      />
    </span>
  </button>
);
