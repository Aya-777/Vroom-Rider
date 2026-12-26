# Vroom Rider 🚕

The passenger app of **Vroom**, a ride-hailing platform built as a university team project.

## Screenshots
<p>
  <img src="screenshots/home.png" width="220" alt="Home" />
  <img src="screenshots/ride.png" width="220" alt="Ride" />
  <img src="screenshots/profile.png" width="220" alt="Profile" />
  <img src="screenshots/wallet.png" width="220" alt="Wallet" />
</p>

## Features
- Phone-based sign up and login with OTP verification
- Ride flow from selection to trip end
- Real-time ride updates
- Scheduled rides and saved places
- Favorite drivers
- In-app wallet and transaction history
- Ratings and reviews
- SOS and safety tools
- Push notifications
- Arabic and English (RTL support), light and dark mode

## Tech Stack
React Native · TypeScript · Zustand · Axios · i18next · Pusher · Stripe · Firebase Cloud Messaging · MMKV

## Architecture
Feature-based modules with Clean Architecture ideas and an MVVM-style pattern.

```
src/
├── core/        # theme, storage, i18n, network, realtime, stores
├── modules/     # auth, home, ride, payments, profile, notifications, ...
├── navigation/  # stacks, tabs, drawer, deep linking
└── shared/      # reusable components and hooks
```
## Team
### (Masa Hammoud)
- **Authentication:** built the complete auth flow
- **Profile:** built the profile module, including editing, photo upload and phone number change with OTP
- **Wallet:** built the wallet feature
- **Notifications:** integrated push notifications and the notifications feature
- **History:** built the ride history
- **Home:** built the recent rides section
- **Theming:** implemented light and dark mode switching
- **Ratings:** built the rating and review feature

### (Aya Yassien)
- Her part of the work

## Getting Started
You need the React Native environment, the Vroom backend,
and your own Firebase `google-services.json` in `android/app/`.

```bash
npm install
npm run android
```
