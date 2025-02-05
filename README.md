# RoomPlan Expo App

A React Native app built with Expo that demonstrates room scanning functionality using the device camera.

## Prerequisites

- Node.js (LTS version)
- npm or yarn
- iOS device with Expo Go app installed
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

## Installation

1. Clone the repository and navigate to the project directory:

```bash
cd RoomPlanExpoApp
```

2. Clean install dependencies with legacy peer deps:

```bash
# Remove existing dependencies
rm -rf node_modules package-lock.json

# Install with legacy peer deps
npm install --legacy-peer-deps
```

## Running the App

1. Start the development server:

```bash
# Start with tunnel connection (recommended)
npx expo start --tunnel

# Or start normally
npx expo start

# If you encounter cache issues, clear cache and restart
npx expo start -c
```

2. Scan the QR code with your iOS device's camera app or Expo Go app

## Features

- Room scanning interface
- Camera permission handling
- Real-time camera preview
- Processing state simulation
- Dark mode support

## Project Structure

```
RoomPlanExpoApp/
├── app/                    # Expo Router app directory
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # Entry redirect
│   ├── onboarding.tsx     # Onboarding screen
│   ├── room-capture.tsx   # Room scanning screen
│   └── +not-found.tsx     # 404 screen
├── assets/                 # Images and icons
└── components/            # Reusable components
```

## Dependencies

- expo ~49.0.0
- expo-camera ~13.4.4
- expo-router ^2.0.0
- react 18.2.0
- react-native 0.72.10

## Development

- Built with TypeScript for type safety
- Uses Expo Router for navigation
- Implements camera functionality with expo-camera

## EAS Development Build Setup

1. Install EAS CLI (if not installed):
```bash
npm install -g eas-cli
```

2. Login to Expo:
```bash
eas login
```
If you don't have an account, create one at [https://expo.dev/signup](https://expo.dev/signup)

3. Configure your project for EAS:
```bash
eas build:configure
```
This will generate an `eas.json` file.

4. Build the Development Client for iOS:
```bash
eas build --profile development --platform ios
```
Note: You will need an Apple Developer Account (if you don't have one, you must register).

5. Install the Build on Your iPhone:
Once the build is done, install it using TestFlight or a direct link from Expo.

6. Start Your Expo Server:
```bash
expo start --dev-client
```

Then, scan the QR code with your custom dev build instead of Expo Go.

## Development with EAS

- The development build allows access to native modules
- Provides better debugging capabilities
- Supports custom native code
- Required for using camera features on iOS

## Troubleshooting

If you encounter dependency or build issues:
1. Clean install dependencies:
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

If you encounter connection issues:
1. Ensure your device and computer are on the same network
2. Try using the tunnel connection with `--tunnel` flag
3. Clear cache with `npx expo start -c`
