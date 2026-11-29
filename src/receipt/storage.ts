import { createDefaultConfig } from './defaults';
import {
  PAY_VIA_OPTIONS,
  PAYMENT_METHODS,
  RECIPIENT_TYPES,
  TRANSACTION_STATUSES,
  type ReceiptConfig,
} from './receipt-config';

const STORAGE_KEY = 'jbank-clone:receipt-config:v1';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const stringOr = (value: unknown, fallback: string): string =>
  typeof value === 'string' ? value : fallback;

const booleanOr = (value: unknown, fallback: boolean): boolean =>
  typeof value === 'boolean' ? value : fallback;

function oneOf<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return allowed.find((option) => option === value) ?? fallback;
}

/**
 * The receipt saved in this browser, or a new one. Each saved field is checked
 * on its own, so a value from an older version falls back to its default
 * without losing the rest. Storage that is blocked or empty gives a new receipt.
 */
export function loadConfig(): ReceiptConfig {
  const fallback = createDefaultConfig();
  let saved: unknown;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    saved = JSON.parse(raw);
  } catch {
    return fallback;
  }
  if (!isRecord(saved)) return fallback;

  const seeds = isRecord(saved.seeds) ? saved.seeds : {};
  return {
    recipientType: oneOf(saved.recipientType, RECIPIENT_TYPES, fallback.recipientType),
    name: stringOr(saved.name, fallback.name),
    paymentDetails: stringOr(saved.paymentDetails, fallback.paymentDetails),
    payVia: oneOf(saved.payVia, PAY_VIA_OPTIONS, fallback.payVia),
    amount: stringOr(saved.amount, fallback.amount),
    paymentMethod: oneOf(saved.paymentMethod, PAYMENT_METHODS, fallback.paymentMethod),
    status: oneOf(saved.status, TRANSACTION_STATUSES, fallback.status),
    dateTime: stringOr(saved.dateTime, fallback.dateTime),
    showPoints: booleanOr(saved.showPoints, fallback.showPoints),
    points: stringOr(saved.points, fallback.points),
    showRewardsBanner: booleanOr(saved.showRewardsBanner, fallback.showRewardsBanner),
    seeds: {
      walletDigits: stringOr(seeds.walletDigits, fallback.seeds.walletDigits),
      walletQrCode: stringOr(seeds.walletQrCode, fallback.seeds.walletQrCode),
      transferUuid: stringOr(seeds.transferUuid, fallback.seeds.transferUuid),
      merchantDigits: stringOr(seeds.merchantDigits, fallback.seeds.merchantDigits),
    },
  };
}

/** Saves the receipt in this browser. A full or blocked storage is ignored. */
export function saveConfig(config: ReceiptConfig): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Private mode or a full quota: the receipt still works, it just isn't remembered.
  }
}
