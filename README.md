# Memories Studio V2.2 — Unified Edition (02 Dec 2026)
All formerly PRO editor features are now available to everyone. No fixed project duration cap. 118 tracks, 4 additional motions, 4 transitions, 2160p option. Device RAM, encoders and browser limitations still apply.

## Deploy
Upload all website files and folders from this directory to the root of the existing MEMORIES-STUDIO repository. Do not upload Windows or Android build sources. Preserve your saved projects before updating. The metadata points to the same square logo at preview/social-preview.png. Wait for Pages deployment; reload and close all older PWA windows so the new service worker can activate. WhatsApp cache is outside the app's control.

## Manual titles
Select a clip with visible title text. Click Edit title on preview, drag the dashed frame and its lower-right corner. This changes that clip only. Reset position restores its preset; Photo > Global resets size. All existing settings remain. Save .memories to preserve editable work.

## AI subject segmentation
Tries local ai/ assets first; otherwise loads pinned MediaPipe runtime and model via HTTPS. Internet is needed when assets are absent. Optionally run node setup-ai.mjs and deploy only the ai/ directory, not .ai-deps. Verify model/runtime licenses for redistribution. No guarantee of offline AI without assets.

## Testing
JS parsed and UI exercised with Chromium set_content; live service worker installation, Windows title-bar, native APK and WhatsApp behavior require testing after deployment/build.
