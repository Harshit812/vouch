# Vouch

An invite-only subletting app where every listing is reachable through a chain of
real-world trust — you can only book a home from a host you're connected to
through people who've vouched for each other.

Built with [Expo](https://expo.dev) + Expo Router, with a Skia-powered constellation
visualization of the trust network, booking and payment flows, and an invite-sharing
loop that mirrors the app's actual growth mechanic.

## Demo

[![Watch the demo](https://img.youtube.com/vi/4_zkNfpOlqM/maxresdefault.jpg)](https://www.youtube.com/shorts/4_zkNfpOlqM)

▶️ [Watch the full walkthrough on YouTube](https://www.youtube.com/shorts/4_zkNfpOlqM)

![Demo preview](docs/demo-preview.gif)

## Highlights

- **Invite-only onboarding** — enter an invite code, then a two-stage network
  reveal before entering the app.
- **Constellation network view** — a force-free, deterministic trust graph
  rendered with `@shopify/react-native-skia`, with pan/zoom-to-path on node
  selection.
- **Listings** — photo carousels, host trust-path badges, reviews, and a
  booking flow with a slide-to-confirm control.
- **Payment** — saved cards, a slide-to-pay control, and a confetti success
  screen.
- **Host profiles**, a **trips** history tab, and an **invite** screen to
  share your own code and see who you've vouched in.

All data is static mock data (`src/data/`) — there's no backend.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [Xcode](https://developer.apple.com/xcode/) (for iOS Simulator) and/or
  [Android Studio](https://developer.android.com/studio) (for an Android
  emulator) — optional if you only want to run in the browser or Expo Go.

### Install

```bash
git clone https://github.com/<your-username>/vouch.git
cd vouch
npm install
```

### Run it

```bash
npx expo start
```

This opens the Expo CLI. From there you can:

- Press `i` to open in the **iOS Simulator**
- Press `a` to open in an **Android emulator**
- Press `w` to open in your **browser**
- Scan the QR code with the **Expo Go** app on your phone

### Other useful commands

```bash
npx expo start --web     # go straight to the web version
npx expo lint            # lint
npx tsc --noEmit         # typecheck
npx expo export -p web   # produce a static web build in ./dist
```

### Try the invite code

The onboarding screen needs an invite code to get in — try `7F2K9X`
(Sam vouched you in).

## Project structure

```
src/
  app/            # Expo Router screens (file-based routing)
  components/     # UI components, grouped by feature
  data/           # Static mock data (people, listings, vouches, bookings...)
  lib/            # Pure logic (trust-path BFS, graph layout, host stats)
  constants/      # Theme (the "night sky" palette) and spacing scale
```
