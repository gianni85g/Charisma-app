# Charisma30

A 30-day personal development mobile app built with React Native and Expo.

## Running locally

**Prerequisites:** Node 22+, npm, and either Expo Go (on your phone) or an iOS Simulator / Android emulator.

```bash
npm install          # only needed once, or after pulling changes
npx expo start       # starts Metro on http://localhost:8081
```

Then:
- Press **`i`** to open iOS Simulator
- Press **`a`** to open Android emulator
- Scan the QR code with **Expo Go** on your phone

> **Note:** `npm run dev` is Replit-specific and will fail locally — always use `npx expo start`.

## Type checking

```bash
npx tsc --noEmit
```

## Lint / format

```bash
npx expo lint
npm run format
```
