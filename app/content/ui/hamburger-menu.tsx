export const HamburgerMenu = ({ open }: { open: boolean }) => (
  <button id="hamburger-menu" aria-label="Menu" aria-expanded={open}>
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      className="stroke-yellowishWhite"
    >
      <path d={open ? "M3 3L21 21M3 21L21 3" : "M0 9.5H24M0 14.5H15"} />
    </svg>
  </button>
);
