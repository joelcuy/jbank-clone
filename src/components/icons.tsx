/** Brand colours, kept in step with `--brand` and `--accent` in styles.css. */
const BRAND = '#0b7a5c';
const ACCENT = '#f2a516';

/** The JBank mark: a "J" with an amber dot, on a white tile. */
export function JBankLogo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" role="img" aria-label="JBank">
      <rect width="28" height="28" rx="8" fill="#fff" />
      <path
        d="M16 7.5v9.2a4.3 4.3 0 0 1-8.1 2"
        fill="none"
        stroke={BRAND}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="20.6" cy="8" r="2.2" fill={ACCENT} />
    </svg>
  );
}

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

// Modules of a stylised QR code on a 15 × 15 grid, around its three finder squares.
const QR_FINDERS = [
  [0, 0],
  [10, 0],
  [0, 10],
] as const;
const QR_DOTS = [
  [6, 0], [8, 1], [6, 2], [7, 3], [9, 4], [5, 6], [7, 6], [11, 6], [13, 5], [2, 6],
  [0, 7], [3, 8], [6, 8], [9, 7], [12, 8], [14, 9], [6, 10], [8, 11], [11, 11], [13, 12],
  [7, 13], [10, 14], [12, 14], [5, 12], [9, 9],
] as const;

function QrPattern({ x, y, size, color }: { x: number; y: number; size: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 15})`} fill={color}>
      {QR_FINDERS.map(([fx, fy]) => (
        <g key={`finder-${fx}-${fy}`}>
          <path d={`M${fx} ${fy}h5v5h-5zM${fx + 1} ${fy + 1}v3h3v-3z`} fillRule="evenodd" />
          <rect x={fx + 2} y={fy + 2} width="1" height="1" />
        </g>
      ))}
      {QR_DOTS.map(([dx, dy]) => (
        <rect key={`dot-${dx}-${dy}`} x={dx} y={dy} width="1" height="1" />
      ))}
    </g>
  );
}

/** Two JPay QR standees, for the rewards banner. */
export function RewardsIllustration() {
  return (
    <svg width="58" height="54" viewBox="0 0 58 54" aria-hidden="true">
      <path d="M6 3h24l3 46H3z" fill={BRAND} />
      <rect x="9" y="6" width="18" height="5" rx="1.5" fill="#fff" opacity="0.9" />
      <rect x="8.5" y="14" width="19" height="19" rx="2" fill="#fff" />
      <QrPattern x={10.5} y={16} size={15} color={BRAND} />
      <path d="M29 14h22l3 38H26z" fill={ACCENT} />
      <rect x="31" y="18" width="18" height="18" rx="2" fill="#fff" />
      <QrPattern x={32.5} y={19.5} size={15} color="#7a4d00" />
      <rect x="31" y="40" width="18" height="4" rx="1.5" fill="#fff" opacity="0.85" />
    </svg>
  );
}
