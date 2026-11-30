# MEMORIES STUDIO 2.0 — VIBEX LK

Standalone photo-to-video editor for desktop Chrome / Edge. No backend, API, external libraries or remote photo/audio processing. HTML, CSS, JavaScript, Canvas, Web Audio, IndexedDB and MediaRecorder are built in. The Buy Me a Coffee link opens the owner's external support page only when clicked; its visual button is local.

## Start
- Extract the ZIP and open `index.html` in a current desktop Chrome or Edge browser. Alternatively, host the files on GitHub Pages (static hosting, no server code required).
- Import photos (up to 100; the finished sequence must be strictly under 60 seconds). Drag to rearrange, click to select, duplicate or delete clips.
- The central preview, left photo library, right tabbed inspector and bottom timeline are fixed to the desktop viewport. At narrow or short window sizes, individual panels can scroll. The page is responsive on smaller screens but designed primarily for desktop.

## Tabs
- **Titles**: global title/subtitle, 13 font styles (system font availability varies), alignment/position, color, size and animation. A dark gradient is applied only behind text for contrast.
- **Photo**: per-photo title/subtitle/date, hide title, manual subject mask. For depth effect, select a photo, set global title position (e.g. center), click Trace subject, click points around the subject in the preview and Apply. The original subject pixels are drawn above text, with the same motion as the original image. Clear removes the mask. No automatic AI segmentation; accuracy depends on tracing. The outline is stored in image coordinates.
- **Motion**: 16 individual transitions (fade, slide, wipe, zoom, cut, glitch, shake, fold, slice, flash, blur, circle, spin, vertical push, split, pixel), plus cinematic mix. A selected photo can override its outgoing transition. Ken Burns, four pan directions, static, zoom, framing, intensity and under-60-second auto-fit. Full photo fit preserves the image within a blurred background and limits zoom to avoid cutting the image; Fill frame can crop. Transitions use the end of each clip, not extra duration.
- **Music**: 53 built-in instrumental choices: 3 retained recordings plus 50 original procedural loop arrangements across Hip-hop, Piano, Cinematic, Pop and Chill. The loops are synthesized in-browser when selected, not downloaded commercial songs. Search and preview them, or import your own MP3/WAV or compatible audio file. Beat Sync sets seconds per photo using tempo and beats per photo. Custom tracks require manually entering the BPM; no automatic beat analysis. For the older built-in recordings, BPM labels are preset estimates. Volume and fade are adjustable.
- **Output**: four aspect ratios, SD/HD/Full HD, 24/25/30/60 FPS targets, MP4 or WebM. Actual encoder, codecs and frame rate depend on browser/hardware. Export runs in real time; keep the tab visible. If MP4 playback is incompatible, try WebM or another Chromium browser. Preview/export applies the same render function. No watermark.

## Project persistence and backup
- The app automatically saves the current project (photo blobs, music and settings, per-photo text and outlines) using IndexedDB after changes. Wait for “Saved locally” before refreshing. Storage is scoped to the browser profile and website origin/file location; moving the file, clearing browser storage, private browsing, browser restrictions or quota exhaustion may prevent restoration. It is not cloud sync.
- **↓ Project** exports a portable `.memories` JSON project containing embedded image and custom audio data. **↑ Open** imports it and replaces the active project after confirmation. This is an editable backup, not an MP4. Project files can be large because they include original media. Keep a copy outside browser storage.
- Old V1 sessions had no persistent project storage; V2 cannot restore an unsaved V1 project.

## Validation performed
- JavaScript syntax check; Chromium in-memory page testing: 10 demo photos at 1366×768 with no page scroll; 53 soundtrack choices; generated audio; per-photo title and manual mask; project encode/decode data round-trip; all transition branches rendered; 480×854 MP4 blob produced with music and glitch transition.
- The controlled browser blocks navigation to local files/localhost; IndexedDB reload and physical file download/import were not end-to-end verified in a normal browser origin. The implementation detects storage failures and offers portable project export. Full HD and device-specific codec behavior were not retested in this release.
