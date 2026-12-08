type IconProps = { size?: number; className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: "false" as const,
};

export function SearchIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} {...base} className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}

export function SortIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} {...base} className={className}>
      <path d="M8 4v16" />
      <path d="m4 8 4-4 4 4" />
      <path d="M16 20V4" />
      <path d="m12 16 4 4 4-4" />
    </svg>
  );
}

export function StarIcon({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} {...base} fill="currentColor" className={className}>
      <path d="M12 3.5 14.6 9l6 .8-4.4 4.3 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.8l6-.8z" />
    </svg>
  );
}
