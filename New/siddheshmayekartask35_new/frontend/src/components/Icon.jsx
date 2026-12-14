const shapes = {
  dumbbell: <>
    <rect x="3" y="7" width="4" height="10" rx="1" />
    <rect x="17" y="7" width="4" height="10" rx="1" />
    <path d="M7 12h10M1 12h2m18 0h2" />
  </>,
  history: <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </>,
  plus: <path d="M12 5v14M5 12h14" />,
  arrow: <path d="M5 12h13m-5-5 5 5-5 5" />,
  trash: <path d="M4 7h16M9 7V4h6v3m3 0-.75 12a1 1 0 0 1-1 .95h-8.5a1 1 0 0 1-1-.95L6 7m4 4v5m4-5v5" />,
  alert: <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4m0 4h.01" />
  </>,
  check: <path d="m5 12 4 4L19 6" />,
};

export default function Icon({ name, size = 20, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  );
}
