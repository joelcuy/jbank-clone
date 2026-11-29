import { PhoneFrame } from './components/phone-frame';
import { useReceiptConfig } from './hooks/use-receipt-config';
import { useScreen } from './hooks/use-screen';
import { ConfigureScreen } from './screens/configure-screen';
import { ReceiptScreen } from './screens/receipt-screen';

/** Two screens over one receipt config: Configure, then the Details preview. */
export function App() {
  const { config, updateConfig, setRecipientType, regenerateReferences, resetConfig } =
    useReceiptConfig();
  const { screen, openPreview, closePreview } = useScreen();

  return (
    <PhoneFrame>
      {screen === 'preview' ? (
        <ReceiptScreen config={config} onBack={closePreview} />
      ) : (
        <ConfigureScreen
          config={config}
          onChange={updateConfig}
          onRecipientTypeChange={setRecipientType}
          onRegenerateReferences={regenerateReferences}
          onReset={resetConfig}
          onPreview={openPreview}
        />
      )}
    </PhoneFrame>
  );
}
