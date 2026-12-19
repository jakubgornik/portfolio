const email = "jakub.gornikk@outlook.com";

export const ButtonContact = () => (
  <a
    className="email-link inline-block border-b border-current text-yellowishWhite"
    href={`mailto:${email}`}
  >
    <span className="flex items-center gap-3 pb-2">
      {email}
      <svg
        aria-hidden="true"
        width="1em"
        height="1em"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M4 20 20 4M4 4h16v16" />
      </svg>
    </span>
  </a>
);
