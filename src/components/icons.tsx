/** Accent colour, kept in step with `--accent` in styles.css. */
const ACCENT = '#f2a516';

/** The JPay QR mark shown beside a merchant payment's transaction type. */
export function JPayIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden="true">
      <rect width="22" height="22" rx="6" fill={ACCENT} />
      <g fill="#fff">
        <rect x="4" y="4" width="6" height="6" rx="1.5" />
        <rect x="12" y="4" width="6" height="6" rx="1.5" />
        <rect x="4" y="12" width="6" height="6" rx="1.5" />
        <rect x="12" y="12" width="2.5" height="2.5" />
        <rect x="15.5" y="15.5" width="2.5" height="2.5" />
        <rect x="15.5" y="12" width="2.5" height="2.5" />
        <rect x="12" y="15.5" width="2.5" height="2.5" />
      </g>
    </svg>
  );
}

/** A left arrow for the navigation bar's back button. */
export function BackArrowIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20 12H5M11 5l-7 7 7 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
