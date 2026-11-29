import { formatDateTime } from './format';
import type { ReceiptConfig } from './receipt-config';
import { buildReferences } from './references';

export interface ReceiptRow {
  label: string;
  value: string;
  /** Long unbroken values (references) may wrap at any character. */
  isReference?: boolean;
  /** An icon shown before the value. */
  icon?: 'jpay';
}

/** The recipient's name as the receipt shows it: in capitals, with a placeholder when empty. */
export function displayName(config: ReceiptConfig): string {
  const name = config.name.trim().toUpperCase();
  if (name) return name;
  return config.recipientType === 'merchant' ? 'MERCHANT NAME' : 'RECIPIENT NAME';
}

/** The Payment Details row when the user hasn't overridden it. */
export function defaultPaymentDetails(config: ReceiptConfig): string {
  const name = displayName(config);
  return config.recipientType === 'merchant' ? `DuitNow QR - ${name}` : name;
}

/** The Details screen's rows, in display order, for either recipient type. */
export function buildReceiptRows(config: ReceiptConfig): ReceiptRow[] {
  const name = displayName(config);
  const paymentDetails = config.paymentDetails.trim() || defaultPaymentDetails(config);
  const references = buildReferences(config);
  const dateTime = formatDateTime(config.dateTime);

  if (config.recipientType === 'merchant') {
    return [
      { label: 'Transaction Type', value: 'JPay QR', icon: 'jpay' },
      { label: 'Merchant', value: name },
      { label: 'Pay Via', value: config.payVia },
      { label: 'Payment Details', value: paymentDetails },
      { label: 'Payment Method', value: config.paymentMethod },
      { label: 'Date/Time', value: dateTime },
      { label: 'Wallet Ref', value: references.walletRef, isReference: true },
      { label: 'Status', value: config.status },
      { label: 'Transaction No.', value: references.transactionNo, isReference: true },
      { label: 'JPay Ref No.', value: references.jpayRefNo ?? '', isReference: true },
    ];
  }

  return [
    { label: 'Transaction Type', value: 'Transfer to Wallet' },
    { label: 'Transfer To', value: name },
    { label: 'Payment Details', value: paymentDetails },
    { label: 'Payment Method', value: config.paymentMethod },
    { label: 'Date/Time', value: dateTime },
    { label: 'Wallet Ref', value: references.walletRef, isReference: true },
    { label: 'Status', value: config.status },
    { label: 'Transaction No.', value: references.transactionNo, isReference: true },
  ];
}
