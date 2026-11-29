import { compactDate } from './format';
import type { ReceiptConfig, ReferenceSeeds } from './receipt-config';

const DIGITS = '0123456789';
// No I or O, so a reference never looks like it holds a 1 or a 0.
const LETTERS_AND_DIGITS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';

function randomString(length: number, alphabet: string): string {
  const values = crypto.getRandomValues(new Uint32Array(length));
  return Array.from(values, (value) => alphabet[value % alphabet.length]).join('');
}

/** A random version 4 UUID (works without a secure context, unlike `crypto.randomUUID`). */
function randomUuid(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/** Fresh random parts for every reference number. */
export function createReferenceSeeds(): ReferenceSeeds {
  return {
    walletDigits: randomString(16, DIGITS),
    walletQrCode: randomString(14, LETTERS_AND_DIGITS),
    transferUuid: randomUuid(),
    merchantDigits: randomString(12, DIGITS),
  };
}

export interface ReceiptReferences {
  walletRef: string;
  transactionNo: string;
  /** Merchant payments only; the same number as {@link transactionNo}. */
  jpayRefNo?: string;
}

/**
 * The receipt's reference numbers, built from the seeds and the receipt's date.
 *
 * - Transfer: Wallet Ref `JBW<yyyymmdd><16 digits>`, Transaction No. a UUID.
 * - Merchant: Wallet Ref `JBW<yyyymmdd>QR<14 chars>`, Transaction No. and
 *   JPay Ref No. `JBT<yyyymmdd>JPQ<12 digits>`.
 */
export function buildReferences(config: ReceiptConfig): ReceiptReferences {
  const date = compactDate(config.dateTime);
  const { seeds } = config;

  if (config.recipientType === 'merchant') {
    const transactionNo = `JBT${date}JPQ${seeds.merchantDigits}`;
    return {
      walletRef: `JBW${date}QR${seeds.walletQrCode}`,
      transactionNo,
      jpayRefNo: transactionNo,
    };
  }

  return {
    walletRef: `JBW${date}${seeds.walletDigits}`,
    transactionNo: seeds.transferUuid,
  };
}
