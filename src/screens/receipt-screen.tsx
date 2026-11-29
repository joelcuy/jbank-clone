import rewardsIllustration from '../assets/rewards-standees.png';
import { JPayIcon } from '../components/icons';
import { NavBar } from '../components/nav-bar';
import { formatAmount, formatPoints } from '../receipt/format';
import type { ReceiptConfig } from '../receipt/receipt-config';
import { buildReceiptRows } from '../receipt/receipt-rows';

interface ReceiptScreenProps {
  config: ReceiptConfig;
  onBack: () => void;
}

/** Page 2: the transaction's Details screen, rendered from the config. */
export function ReceiptScreen({ config, onBack }: ReceiptScreenProps) {
  const rows = buildReceiptRows(config);

  return (
    <section className="screen" aria-labelledby="receipt-title">
      <NavBar title="Details" titleId="receipt-title" onBack={onBack} />

      <div className="scroll receipt">
        <div className="receipt-amount">
          <span className="receipt-amount-value">{formatAmount(config.amount)}</span>
          {config.showPoints && <span className="points-pill">{formatPoints(config.points)}</span>}
        </div>

        <dl className="receipt-rows">
          {rows.map((row) => (
            <div className="receipt-row" key={row.label}>
              <dt>{row.label}</dt>
              <dd className={row.isReference ? 'is-reference' : undefined}>
                {row.icon === 'jpay' ? (
                  <span className="receipt-type">
                    <JPayIcon />
                    {row.value}
                  </span>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        {config.showRewardsBanner && (
          <aside className="rewards" aria-label="Rewards">
            <img
              className="rewards-illustration"
              src={rewardsIllustration}
              alt=""
              width={58}
              height={54}
            />
            <div>
              <p className="rewards-title">Want to earn points?</p>
              <p className="rewards-body">
                Ask your merchant for a <strong>DuitNow QR issued by TNG eWallet</strong> to earn points next
                time.
              </p>
              <button type="button" className="btn btn-outline rewards-cta">
                Learn more
              </button>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
