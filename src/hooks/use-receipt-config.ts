import { useCallback, useEffect, useState } from 'react';
import { createDefaultConfig, switchRecipientType } from '../receipt/defaults';
import type { ReceiptConfig, RecipientType } from '../receipt/receipt-config';
import { createReferenceSeeds } from '../receipt/references';
import { loadConfig, saveConfig } from '../receipt/storage';

/**
 * The receipt being edited, remembered in this browser across reloads.
 *
 * @returns The config and the only ways to change it.
 */
export function useReceiptConfig() {
  const [config, setConfig] = useState<ReceiptConfig>(loadConfig);

  useEffect(() => {
    saveConfig(config);
  }, [config]);

  /** Merges edited fields into the config. */
  const updateConfig = useCallback((patch: Partial<ReceiptConfig>) => {
    setConfig((current) => ({ ...current, ...patch }));
  }, []);

  /** Switches between a transfer and a merchant payment, applying that type's defaults. */
  const setRecipientType = useCallback((type: RecipientType) => {
    setConfig((current) => switchRecipientType(current, type));
  }, []);

  /** Draws new random reference numbers. */
  const regenerateReferences = useCallback(() => {
    setConfig((current) => ({ ...current, seeds: createReferenceSeeds() }));
  }, []);

  /** Starts over from a new default receipt. */
  const resetConfig = useCallback(() => {
    setConfig(createDefaultConfig());
  }, []);

  return { config, updateConfig, setRecipientType, regenerateReferences, resetConfig };
}
