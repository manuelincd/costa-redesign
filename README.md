# De La Costa — App Redesign Concept

> Unsolicited redesign concept — not affiliated with Cervecería de la Costa.

A functional prototype redesigning the **Compas de la Costa** mobile app — the loyalty program for Cervecería de la Costa (Colima, México). The app covers points (Leguas), digital wallet, coupons, and store locator.

This redesign was self-initiated to practice mobile UX/UI and solve real usability problems I identified as a user of the app.

---

## What I improved

### Navigation
- Persistent bottom navbar with 5 tabs always visible
- Codigo tab elevated as the primary CTA — the most frequent in-store action, always reachable
- Logout moved to Profile where users expect it

### Information clarity
- Leguas split into "Current cycle" vs "Previous cycle" with explicit labels
- Progress bar showing current goal and remaining Leguas to next benefit
- Each section (Leguas, Wallet, Coupons) in its own distinct visual container
- Expiration dates highlighted in orange when a coupon is about to expire
- Wallet history with color legend — yellow for Recharge, blue for Redemption

---

## Tech stack

- React Native + Expo SDK 54
- Expo Router with Bottom Tab Navigator
- Zustand for global state
- React Native SVG for backgrounds
- React Native Reanimated for animations
- React Native Maps for the store locator

---

## Screens

| Tab | Description |
|---|---|
| Home | Dashboard with Leguas, wallet balance, and active coupons |
| Wallet | Balance, recharges, and transaction history |
| Codigo | Barcode for payments and Leguas accumulation |
| Stores | Map and list of locations with hours |
| Profile | User details and account settings |

---

## Color palette

| Token | Hex |
|---|---|
| Teal | `#5AADA8` |
| Dark Teal | `#2D6460` |
| Orange | `#E8855A` |
| Yellow | `#F0DC5A` |
| Code Blue | `#4B9FD6` |

---

## Getting started

```bash
npm install
npm start
```

Scan the QR with Expo Go or use an emulator:

```bash
npm run android   # Android
npm run ios       # iOS (requires macOS)
npm run web       # Web
```

---

## Project structure

```
app/
  (tabs)/         # Main screens (Expo Router)
assets/images/    # Backgrounds and graphic assets
components/       # Reusable components (WaveBackground, etc.)
store/            # Global state with Zustand
theme/            # Color palette
```