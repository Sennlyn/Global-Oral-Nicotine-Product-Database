export function OralNicotineMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="26"
        height="26"
        rx="8"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <rect
        x="9.5"
        y="10.25"
        width="13"
        height="11.5"
        rx="3.75"
        transform="rotate(-14 16 16)"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <line
        x1="12.6"
        y1="16.85"
        x2="19.4"
        y2="15.15"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="24" cy="8" r="1.9" fill="currentColor" />
    </svg>
  );
}
