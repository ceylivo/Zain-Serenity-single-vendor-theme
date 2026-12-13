# STILL app icon set

## iOS
- `ios-app-icon.svg` — square vector master (1024 × 1024).
- `png/ios-app-icon-*.png` — common size exports, including 1024, 512, 180, 167, 152, 120, 87, 80 and 60 px.
- `ios-rounded-preview.svg` and `png/ios-rounded-preview-*.png` — rounded-corner visual preview only. Do not submit the rounded preview as the iOS master; iOS applies its own mask.
- `ios/AppIcon.appiconset/` — starter Xcode asset catalog with the 1024 px master.

## Android adaptive
- `android-adaptive-foreground.svg` / PNG — transparent foreground layer.
- `android-adaptive-background.svg` / PNG — separate Deep Forest background layer.
- `png/android-adaptive-composite-432.png` — visual check of the two layers composed.
- `still-pwa-maskable.svg` / PNG — standalone maskable web/PWA icon.

## watchOS
- `watchos-icon.svg` — vector master.
- `png/watchos-icon-*.png` — 1024 px master plus common smaller size exports.

## Web / PWA
- `manifest.webmanifest` at package root points to the PWA icon PNGs.
- `apple-touch-icon.png` is also supplied at package root.
- `safari-pinned-tab.svg` is the monochrome pinned-tab mask.

Platform icon slots vary with OS and build-tool versions. Treat these as clean source masters and size exports; confirm the final asset-catalog slots during the native app build.
