# SensorHub — Group 3: Native Device APIs

SDT 210 Declarative Frontend Programming — Project 10

## Team Roles

| Role | Responsibility |
|------|---------------|
| Setup & Scaffold | Project init, `App.tsx`, `src/types.ts`, navigation |
| Feature: Camera | `CameraScreen.tsx`, permission flow, capture logic |
| Feature: Location + Sensors | `LocationScreen.tsx`, `SensorsScreen.tsx`, live data |
| Polish & Presentation | `HapticButton`, `SensorBar`, demo prep, README |

## Device APIs Demonstrated

| API | Package | Screen |
|-----|---------|--------|
| Camera (live preview + capture) | `expo-camera` | Camera tab |
| GPS / real-time location | `expo-location` | Location tab |
| Accelerometer | `expo-sensors` | Sensors tab |
| Gyroscope | `expo-sensors` | Sensors tab |
| Haptic feedback (5 types) | `expo-haptics` | Every button |
| Platform detection | `react-native` `Platform` | Camera screen info bar |

## Setup

```bash
cd my-app
npm install
npx expo start
```

Scan the QR code with **Expo Go** on your phone, or press:
- `a` — Android emulator
- `i` — iOS simulator

## Architecture

```
App.tsx                      # Entry point — NavigationContainer + BottomTabNavigator
src/
  types.ts                   # Shared TypeScript interfaces (Vector3, LocationFix, …)
  screens/
    CameraScreen.tsx          # expo-camera: live preview, flip, capture
    LocationScreen.tsx        # expo-location: one-shot + watchPositionAsync
    SensorsScreen.tsx         # expo-sensors: Accelerometer + Gyroscope, tilt ball
  components/
    HapticButton.tsx          # Reusable button — always fires haptic on press
    SensorBar.tsx             # Animated axis bar for sensor visualization
```

### Key patterns

**Shared logic / pure React** — all sensor hooks use `useEffect` for subscriptions with
`return () => sub.remove()` cleanup. No platform-specific code in hooks.

**HapticButton** wraps every interactive element so the app meets the "haptics on every
button" requirement without repeating the `Haptics.*` call at each call site.

**Platform.select** in `CameraScreen` dynamically changes button labels per OS —
demonstrates the `Platform` API.

**watchPositionAsync vs getCurrentPositionAsync** — Location tab shows both patterns
side by side so the difference is immediately visible during the demo.
