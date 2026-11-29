import { FieldGroup, SelectField, TextField, ToggleField } from '../components/form-fields';
import { NavBar } from '../components/nav-bar';
import { nowLocalDateTime } from '../receipt/format';
import {
  PAY_VIA_OPTIONS,
  PAYMENT_METHODS,
  RECIPIENT_TYPE_LABELS,
  RECIPIENT_TYPES,
  TRANSACTION_STATUSES,
  type ReceiptConfig,
  type RecipientType,
} from '../receipt/receipt-config';
import { defaultPaymentDetails } from '../receipt/receipt-rows';
import { buildReferences } from '../receipt/references';

interface ConfigureScreenProps {
  config: ReceiptConfig;
  onChange: (patch: Partial<ReceiptConfig>) => void;
  onRecipientTypeChange: (type: RecipientType) => void;
  onRegenerateReferences: () => void;
  onReset: () => void;
  onPreview: () => void;
}

const FORM_ID = 'configure-form';

/** Page 1: every editable detail of the receipt, then a Preview button. */
export function ConfigureScreen({
  config,
  onChange,
  onRecipientTypeChange,
  onRegenerateReferences,
  onReset,
  onPreview,
}: ConfigureScreenProps) {
  const isMerchant = config.recipientType === 'merchant';
  const references = buildReferences(config);

  return (
    <section className="screen" aria-labelledby="configure-title">
      <NavBar title="Configure" titleId="configure-title" />

      <div className="scroll scroll-grouped">
        <form
          id={FORM_ID}
          className="form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            onPreview();
          }}
        >
          <FieldGroup title="Recipient">
            <SelectField
              label="Recipient type"
              value={config.recipientType}
              options={RECIPIENT_TYPES}
              optionLabels={RECIPIENT_TYPE_LABELS}
              onChange={onRecipientTypeChange}
            />
            <TextField
              label={isMerchant ? 'Merchant name' : 'Recipient name'}
              value={config.name}
              onChange={(name) => onChange({ name })}
              uppercase
              autoComplete="off"
              autoCapitalize="characters"
            />
            {isMerchant && (
              <SelectField
                label="Pay via"
                value={config.payVia}
                options={PAY_VIA_OPTIONS}
                onChange={(payVia) => onChange({ payVia })}
              />
            )}
            <TextField
              label="Payment details"
              hint="optional"
              value={config.paymentDetails}
              onChange={(paymentDetails) => onChange({ paymentDetails })}
              placeholder={defaultPaymentDetails(config)}
              autoComplete="off"
            />
          </FieldGroup>

          <FieldGroup title="Transaction">
            <TextField
              label="Amount (RM)"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={config.amount}
              onChange={(amount) => onChange({ amount })}
            />
            <SelectField
              label="Payment method"
              value={config.paymentMethod}
              options={PAYMENT_METHODS}
              onChange={(paymentMethod) => onChange({ paymentMethod })}
            />
            <SelectField
              label="Status"
              value={config.status}
              options={TRANSACTION_STATUSES}
              onChange={(status) => onChange({ status })}
            />
            <TextField
              label="Date & time"
              type="datetime-local"
              step="1"
              value={config.dateTime}
              onChange={(dateTime) => onChange({ dateTime })}
              trailing={
                <button
                  type="button"
                  className="btn btn-outline btn-small"
                  onClick={() => onChange({ dateTime: nowLocalDateTime() })}
                >
                  Now
                </button>
              }
            />
          </FieldGroup>

          <FieldGroup title="Display">
            <ToggleField
              label="Show points badge"
              checked={config.showPoints}
              onChange={(showPoints) => onChange({ showPoints })}
            />
            {config.showPoints && (
              <TextField
                label="Points"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                value={config.points}
                onChange={(points) => onChange({ points })}
              />
            )}
            <ToggleField
              label="Show rewards banner"
              checked={config.showRewardsBanner}
              onChange={(showRewardsBanner) => onChange({ showRewardsBanner })}
            />
          </FieldGroup>

          <FieldGroup title="References" hint="auto-generated">
            <dl className="refs">
              <div>
                <dt>Wallet Ref</dt>
                <dd>{references.walletRef}</dd>
              </div>
              <div>
                <dt>Transaction No.</dt>
                <dd>{references.transactionNo}</dd>
              </div>
              {references.jpayRefNo && (
                <div>
                  <dt>DuitNow Ref No.</dt>
                  <dd>{references.jpayRefNo}</dd>
                </div>
              )}
            </dl>
            <div className="card-actions">
              <button
                type="button"
                className="btn btn-outline btn-small"
                onClick={onRegenerateReferences}
              >
                Regenerate
              </button>
            </div>
          </FieldGroup>

          <button
            type="button"
            className="btn-text"
            onClick={() => {
              if (window.confirm('Reset every field to its default?')) onReset();
            }}
          >
            Reset all fields
          </button>
        </form>
      </div>

      <div className="bottom-bar">
        <button type="submit" form={FORM_ID} className="btn btn-primary">
          Preview
        </button>
      </div>
    </section>
  );
}
