import type { ReactNode } from 'react';

/**
 * The app's viewport: full screen on a phone, a 390 × 844 phone outline on a
 * wider screen.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return <div className="device">{children}</div>;
}
