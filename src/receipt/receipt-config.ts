/**
 * The receipt's configuration: every value the Configure screen edits and the
 * Details screen renders. JBank, JPay and every bank name here are fictional.
 */

/** Who received the money: a person's wallet, or a merchant through a JPay QR. */
export const RECIPIENT_TYPES = ['transfer', 'merchant'] as const;
export type RecipientType = (typeof RECIPIENT_TYPES)[number];

/** Dropdown labels for {@link RECIPIENT_TYPES}. */
export const RECIPIENT_TYPE_LABELS: Record<RecipientType, string> = {
  transfer: 'Person (Transfer to Wallet)',
  merchant: 'Merchant (JPay QR)',
};

/** Where the money came from. */
export const PAYMENT_METHODS = ['JBank Balance', 'JBank Debit Card', 'JCredit'] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

/** The transaction's outcome, shown in the Status row. */
export const TRANSACTION_STATUSES = ['Successful', 'Pending', 'Failed'] as const;
export type TransactionStatus = (typeof TRANSACTION_STATUSES)[number];

/** The merchant's acquiring bank, shown in the Pay Via row (merchant payments only). */
export const PAY_VIA_OPTIONS = [
  'JBank Berhad JPay QR',
  'Harbourline Bank Berhad JPay QR',
  'Tasik Mutual Bank JPay QR',
  'Kayu Manis Bank JPay QR',
] as const;
export type PayVia = (typeof PAY_VIA_OPTIONS)[number];

/**
 * The random parts of the reference numbers. The date part is not stored: it is
 * read from {@link ReceiptConfig.dateTime} when the references are built, so a
 * reference never disagrees with the receipt's date.
 */
export interface ReferenceSeeds {
  /** 16 digits: the tail of a transfer's Wallet Ref. */
  walletDigits: string;
  /** 14 letters and digits: the tail of a merchant payment's Wallet Ref. */
  walletQrCode: string;
  /** A transfer's Transaction No. */
  transferUuid: string;
  /** 12 digits: the tail of a merchant payment's Transaction No. */
  merchantDigits: string;
}

export interface ReceiptConfig {
  recipientType: RecipientType;
  /** The person's or merchant's name, as typed (the receipt shows it in capitals). */
  name: string;
  /** Overrides the Payment Details row; empty means the default for the recipient type. */
  paymentDetails: string;
  payVia: PayVia;
  /** The amount as typed in the input, in RM. */
  amount: string;
  paymentMethod: PaymentMethod;
  status: TransactionStatus;
  /** Local wall-clock time, `YYYY-MM-DDTHH:mm:ss` (the `datetime-local` input's format). */
  dateTime: string;
  showPoints: boolean;
  /** Points earned, as typed. */
  points: string;
  showRewardsBanner: boolean;
  seeds: ReferenceSeeds;
}
