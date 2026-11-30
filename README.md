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

## Test on iPhone

Run `pnpm dev --host` and open the Network URL printed by Vite in Safari on an iPhone connected to the same Wi-Fi.
Use **Share → Add to Home Screen**, with **Open as Web App** enabled if shown.
The app manifest supplies standalone display, blue theme and launch colours, and home-screen icons.
After changing installation metadata, remove the old home-screen shortcut and add it again from Safari.

The page background and header are blue so iOS can match the status bar to the app.
The header respects safe-area insets and stays outside the scrolling receipt.
For installed WebKit apps, an empty fixed element supplies a blue background for the status-bar colour sampler.
Its 11px height exceeds WebKit's thin-border threshold; clipping its background to empty text keeps it from painting over controls, and `pointer-events: none` lets taps pass through.
It is hidden in ordinary browser tabs and browsers that lack the WebKit CSS capabilities.
This is an experimental workaround for the system's top-edge blur, based on [first-person device testing](https://tips.ojapp.app/en/ios-27-pwa-top-blur-workaround-2/) and [Nanobot's implementation notes](https://github.com/HKUDS/nanobot/blob/main/docs/guides/ios-pwa-status-bar.md), rather than a supported Apple API.
Check it on the installed iPhone app after a full relaunch, scrolling, rotating, and opening the keyboard; a desktop preview cannot verify the iOS system effect.
The [WebKit blur report](https://bugs.webkit.org/show_bug.cgi?id=301994#c20) remains open, so complete removal cannot be guaranteed across iOS versions.
The deprecated `black-translucent` status-bar setting is intentionally omitted, following [WebKit's guidance](https://bugs.webkit.org/show_bug.cgi?id=317153#c2).

## How it works

- **Two screens, one state.** `useReceiptConfig` holds the receipt and saves it to `localStorage`, so a reload keeps your edits. `useScreen` keeps the current screen in the URL hash (`#/preview`), so the browser's back button and the in-app back arrow both work.
- **Exact seconds on phones.** Choose the date, hour and minute in **Date & time**, then choose `00`–`59` in **Seconds**. Changing the date or minute preserves seconds. **Now** sets the whole timestamp, including seconds.
- **References are generated.** Wallet Ref, Transaction No. and JPay Ref No. are built from random seeds plus the receipt's date. Change the date and the references follow it. **Regenerate** draws new seeds.

  | Recipient | Wallet Ref                  | Transaction No.             |
  | --------- | --------------------------- | --------------------------- |
  | Person    | `<yyyymmdd><16 digits>`  | UUID v4                     |
  | Merchant  | `<yyyymmdd>QR<14 chars>` | `JBT<yyyymmdd>JPQ<12 digits>` (also the JPay Ref No.) |

- **Layout.** On a phone it fills the screen. On a wider screen it renders inside a 390 × 844 phone outline.

## Structure

```
src/
  assets/
    rewards-standees.png     # supplied rewards banner image with transparency
  app.tsx                    # picks the screen, wires state to it
  screens/
    configure-screen.tsx     # page 1: the form
    receipt-screen.tsx       # page 2: the Details screen
  components/
    form-fields.tsx          # FieldGroup, TextField, SelectField, ToggleField
    nav-bar.tsx              # themed top bar with centered title and back arrow
    phone-frame.tsx          # full screen on mobile, phone outline on desktop
    icons.tsx                # back arrow, JPay mark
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
