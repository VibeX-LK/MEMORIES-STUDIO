# MEMORIES STUDIO V2.1 — PWA icon and sharing update r3
Upload contents to existing repository root (main branch) with folder paths preserved. Do not delete existing server/license files. The editor and pwa.js are unchanged. Existing manifest identity remains stable. All launcher icons use the original header logo artwork.

After Pages deploys, open https://vibex-lk.github.io/MEMORIES-STUDIO/social-preview-r3.jpg directly. If it does not load, inspect Pages deployment and file paths. Test sharing https://vibex-lk.github.io/MEMORIES-STUDIO/?share=r3 in WhatsApp. Preview generation and cache are controlled by WhatsApp; no guarantee of refresh. Close all old app windows, reload online, and if the old icon persists, back up projects and reinstall the PWA without clearing site data.

MEMORIES STUDIO V2.1 – Mobile compatibility update

Upload the contents of this folder to the existing GitHub Pages repository, replacing the older files. The mobile fullscreen fallback uses an in-page fullscreen overlay. Mobile Import Video opens a video-specific picker. Trimming now stores the original source file and the selected in/out points; only the selected range is rendered. Project files can therefore be larger. Previously trimmed project files are supported (start defaults to zero). MP4 H.264 is recommended; MOV/HEVC/WebM depend on your device decoder. No video transcoding at import. All original features and the under-60-second limit remain.

Tests: Chromium mobile viewport 390px, 5s H.264 sample -> 1.0s start + 2.5s length, 480p WebM export; no JS page errors. Real iOS/Android and refresh persistence not tested.

Previous documentation follows (older trimming details superseded):
# MEMORIES STUDIO V7 — Photo Motion Lab

Upload index.html, favicon.png, favicon.ico, social-preview.jpg and the remaining public assets to the root of your GitHub Pages repository. The editor works independently of the optional server. Use current Chrome or Edge for reliable export. The 60-second limit and editable .memories projects remain.

## New
- Import video: change clip duration in the trim popup, choose start/end or the current playhead. Trim is bounded by video duration and available project time. Video source audio is not retained. No templates menu.
- Global and per-photo title size: slider and number field (20–250%). Dark backdrop always off. Appearance controls grouped by Fill, Outline and Shadow. Larger subject editor, centered themed dialogs.
- 50 colour filters plus original; all-photo defaults or per-photo overrides; Automated colours gives varied photo filters. Timeline F opens the selected filter controls. Filters are applied in Canvas rendering and do not edit the source. Only photos support filters in V7. For separate subject/background grading, trace/apply a subject mask first; the local face/outline tools are approximate. The same mask is used for Depth and region filters. Manual refinement may be needed. Region controls do not work on video clips.
- New app icon and updated share preview.

## Visitor counts & contact form
By default counts are labelled **This browser only · active tabs** (local page loads and active tabs, not worldwide visitors). The Contact form opens the visitor's mail client with a prefilled message to vibex@gmail.com; they must press Send. No email has been sent automatically.

To enable **site-wide statistics and direct contact delivery**, host stats-server.mjs separately on a Node.js 18+ HTTPS server, using persistent storage. GitHub Pages cannot run it. Run `npm install` then `npm start`. Environment variables: `ALLOWED_ORIGIN=https://vibex-lk.github.io`, `PORT=8787`, `STATS_FILE=/persistent/memories-stats.json`, and for direct email `SMTP_HOST`, `SMTP_PORT` (587 or 465), `SMTP_USER`, `SMTP_PASS`, optional `SMTP_FROM`. Use your SMTP provider's permitted sender address. Never upload credentials or stats files to GitHub. Set up TLS, rate limiting/anti-spam and appropriate persistent storage; use one service instance or a shared database. SMTP setup and actual delivery must be tested by the site owner. The server only sends to vibex@gmail.com, with the visitor email as Reply-To. The counters are approximate page-load sessions and heartbeats in the last 90 seconds, not unique persons or historical totals. The service needs no media and stores no form data itself; mail provider processing applies.

After deployment, edit the two meta tags in index.html: `memories-stats-endpoint` = `https://YOUR-SERVICE/stats`, `memories-contact-endpoint` = `https://YOUR-SERVICE/contact`. Then upload index.html again. The Connect stats button can test a service locally (only this browser); meta settings configure all visitors. If unavailable, counts revert to labelled local counts. For the standalone HTML, the icon is embedded and editor is self-contained. Social preview requires hosted image asset. WhatsApp cache can be refreshed using `?v=7` in a shared URL.

## Verification / limits
Chromium injected-page tests because file navigation is restricted in the test environment. Normal IndexedDB autosave on refresh requires a real file/HTTPS origin; verify on your devices. Browser-specific MP4 and mobile encoding support varies. Keep tab visible during rendering. See THIRD_PARTY_LICENSE.txt for the retained local detector license. Existing project schema remains compatible with optional V7 properties.


### V7.2
Restored MEMORIES STUDIO wordmark and PHOTO MOTION LAB / VIBEX LK subtitle alongside the app icon. No editor changes. Existing social-preview.png metadata retained.


## V2.1 update
- Settings undo/redo applies to the current media sequence; changing the media list starts a new settings history. Clear resets edits without deleting media. Active project auto-save retains individual edits and custom audio.
- Export opens output settings before rendering; the Output tab remains.
- Added 15 generated fast instrumental arrangements. Easy Mode lists all soundtracks independently of the Pro search.
- Existing project schema and browser storage keys are retained.


### V2.1 UI refinement
Undo/Redo in header; independent Titles, Photo, Motion, Filters resets; 84px timeline clips; mobile library before preview and support in footer. Photo reset clears clip title overrides but retains depth masks/framing so region filters remain usable. Motion and filter resets apply across all clips. Version remains V2.1 and appears in footer.

### V2.1 animation refinement
Removed reusable settings preset controls (Save settings and Load saved). Header project Save, Open, automatic project storage, Undo/Redo and tab-specific Clear remain. Added Flip in, Glitch text and Vertical reveal animations to global and per-clip titles; all three use the same canvas renderer for preview and export.


### V2.1 display patch
- Desktop fullscreen fits the full canvas without stretching or clipping; mobile fullscreen remains unchanged.
- Mobile header hides the local-save status message and keeps all six action buttons in one row. Autosave logic is unchanged.
- Social preview uses the existing 1200 x 630 PNG at the absolute, query-free URL. Upload index.html and social-preview.png to the published GitHub Pages root (replace existing files). Verify https://vibex-lk.github.io/MEMORIES-STUDIO/social-preview.png opens publicly. For cached WhatsApp previews, try sharing https://vibex-lk.github.io/MEMORIES-STUDIO/?v=21fix after deployment. WhatsApp decides whether to show the preview.


## Installable PWA (Free V2.1)
Upload the CONTENTS of this folder to the existing GitHub Pages repository root, keeping `icons/` intact. HTTPS is required (localhost also works for testing). Chrome/Edge: Install app button or browser install menu. Android Chrome: Install app / Add to Home screen. iPhone Safari: Share > Add to Home Screen (Open as Web App if shown). Standalone mode removes browser chrome but does not force Windows maximize. Supported Chromium browsers may reuse the existing installed app window via launch_handler; this is not a universal single-instance lock. Initial online visit and successful cache installation are required for offline launch. Online statistics/contact require connectivity. Local storage and file export remain subject to browser/device restrictions. No native Android storage bridge is included in the PWA. Save projects as .memories backups. No automatic reload is forced; a new worker activates after old controlled windows close.

When updating again, change the cache version in sw.js to a new unique value and upload all files together.


## Social preview update
Upload ALL files and folders to the GitHub Pages publishing root, especially `editor-v21.js`, `brand-v21.png`, `preview/social-preview.png`, and `sw.js`. Existing image and editor script were extracted without changes to their contents. The primary Open Graph image has a new public URL path to avoid a stale cached image. Original `social-preview.png` remains at the root.
After deployment, open https://vibex-lk.github.io/MEMORIES-STUDIO/preview/social-preview.png directly, then share https://vibex-lk.github.io/MEMORIES-STUDIO/?preview=20261202 in a new WhatsApp message. External preview caching and display are controlled by WhatsApp. Existing installed PWA clients may need to close all app windows and reopen for the updated service worker. Do not clear site storage; that could delete locally saved projects.
