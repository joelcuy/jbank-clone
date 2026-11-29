import { nowLocalDateTime } from './format';
import {
  PAY_VIA_OPTIONS,
  PAYMENT_METHODS,
  TRANSACTION_STATUSES,
  type ReceiptConfig,
  type RecipientType,
} from './receipt-config';
import { createReferenceSeeds } from './references';

type RecipientDefaults = Pick<ReceiptConfig, 'name' | 'showPoints' | 'showRewardsBanner'>;

/**
 * What changes with the recipient type. A transfer shows the points badge and
 * the rewards banner; a merchant payment shows neither.
 */
export const RECIPIENT_DEFAULTS: Record<RecipientType, RecipientDefaults> = {
  transfer: { name: 'Alex Tan Wei Ming', showPoints: true, showRewardsBanner: true },
  merchant: { name: 'Sunrise Noodle House', showPoints: false, showRewardsBanner: false },
};

/** A new receipt: a transfer, timed now, with fresh references. */
export function createDefaultConfig(): ReceiptConfig {
  return {
    recipientType: 'transfer',
    ...RECIPIENT_DEFAULTS.transfer,
    paymentDetails: '',
    payVia: PAY_VIA_OPTIONS[0],
    amount: '329.44',
    paymentMethod: PAYMENT_METHODS[0],
    status: TRANSACTION_STATUSES[0],
    dateTime: nowLocalDateTime(),
    points: '0',
    seeds: createReferenceSeeds(),
  };
}

/**
 * Switches the recipient type and applies that type's display defaults. A
 * name the user typed is kept; the other type's sample name is swapped out.
 */
export function switchRecipientType(config: ReceiptConfig, type: RecipientType): ReceiptConfig {
  if (config.recipientType === type) return config;
  const previous = RECIPIENT_DEFAULTS[config.recipientType];
  const next = RECIPIENT_DEFAULTS[type];
  const keepName = config.name.trim() !== '' && config.name !== previous.name;
  return {
    ...config,
    recipientType: type,
    name: keepName ? config.name : next.name,
    showPoints: next.showPoints,
    showRewardsBanner: next.showRewardsBanner,
  };
}
