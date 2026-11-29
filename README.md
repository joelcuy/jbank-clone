# JBank Receipt Builder

A mobile UI clone exercise: a two-screen React app for a **fictional** e-wallet, JBank.

1. **Configure**: pick the recipient type (a person's wallet or a merchant's JPay QR), then set the name, amount, payment method, status, date and time, and what the receipt shows.
2. **Details**: the transaction details screen, rendered from those values.

JBank, JPay, JPoints and every bank name in the dropdowns are made up. The app isn't affiliated with, and doesn't imitate, any real bank or e-wallet.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:5173
```

| Script           | What it does                            |
| ---------------- | --------------------------------------- |
| `pnpm dev`       | Dev server with hot reload              |
| `pnpm typecheck` | TypeScript check, no output             |
| `pnpm build`     | Typecheck, then a production build to `dist/` |
| `pnpm preview`   | Serves the production build             |

The build uses relative asset paths, so `dist/` works from any sub-path (GitHub Pages, for example).

## How it works

- **Two screens, one state.** `useReceiptConfig` holds the receipt and saves it to `localStorage`, so a reload keeps your edits. `useScreen` keeps the current screen in the URL hash (`#/preview`), so the browser's back button and the in-app back arrow both work.
- **References are generated.** Wallet Ref, Transaction No. and JPay Ref No. are built from random seeds plus the receipt's date. Change the date and the references follow it. **Regenerate** draws new seeds.

  | Recipient | Wallet Ref                  | Transaction No.             |
  | --------- | --------------------------- | --------------------------- |
  | Person    | `JBW<yyyymmdd><16 digits>`  | UUID v4                     |
  | Merchant  | `JBW<yyyymmdd>QR<14 chars>` | `JBT<yyyymmdd>JPQ<12 digits>` (also the JPay Ref No.) |

- **Layout.** On a phone it fills the screen. On a wider screen it renders inside a 390 × 844 phone outline.

## Structure

```
src/
  app.tsx                    # picks the screen, wires state to it
  screens/
    configure-screen.tsx     # page 1: the form
    receipt-screen.tsx       # page 2: the Details screen
  components/
    form-fields.tsx          # FieldGroup, TextField, SelectField, ToggleField
    nav-bar.tsx              # themed top bar with centered title and back arrow
    phone-frame.tsx          # full screen on mobile, phone outline on desktop
    icons.tsx                # back arrow, JPay mark, rewards illustration
  hooks/
    use-receipt-config.ts    # receipt state + persistence
    use-screen.ts            # hash-based screen switching
  receipt/
    receipt-config.ts        # the config type and dropdown options
    defaults.ts              # default receipt, per-recipient defaults
    references.ts            # random seeds → reference numbers
    receipt-rows.ts          # config → the Details rows, in order
    format.ts                # amount, date/time and points formatting
    storage.ts               # localStorage load/save, field by field
  styles.css
```

Stack: React 19, Vite 8, TypeScript 6. No other runtime dependencies.
