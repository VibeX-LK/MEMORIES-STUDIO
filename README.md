# MEMORIES STUDIO V4.0 — Photo Motion Lab

Standalone HTML/CSS/JavaScript editor by Vibex LK. Open `index.html` in a recent Chrome or Edge, or upload the files to GitHub Pages (HTTPS). The editor and its included music and local face detector do not require a server, API key, CDN, or cloud processing. The Buy Me a Coffee link opens an external website only when clicked.

## Save locations
Click **Folder**, choose Windows **Videos / My Videos** and grant read/write access. The editor creates `Memories Studio/Project` and `Memories Studio/Video`. **Save** writes the editable `.memories` file into Project; **Download video** in the export dialog writes the rendered MP4/WebM file into Video. The folder handle is stored in IndexedDB when permitted. A browser may ask for access again after restart. If folder access is unsupported, canceled or denied, standard browser downloads are used. This may occur on mobile and Firefox/Safari. Exporting a project under the same filename replaces that project file. Keep a backup if needed. Auto-save remains in the browser; export a project before clearing browser data or moving to another device. Existing V3 `.memories` projects remain compatible.

## Depth & smart framing
Photo > Trace subject opens a large full-image editor. Use Points / refine, Freehand, Smart outline, Face assist, Zoom, Undo and Reset. Smart outline estimates image edges; Face assist uses device FaceDetector where available or an embedded trained OpenCV Haar cascade (frontal face detection). Face assist suggests a seed for the outline, not an exact semantic person segmentation. It is not generative AI. Refine outlines manually. Smart framing uses face location for crop positioning; it does not change pixels or faces. The bundled model's license is in THIRD_PARTY_LICENSE.txt and embedded in the HTML.

## Editing
- Transition icon selection previews a transition immediately. Slide left/right and Push up/down are distinct. With one clip, the preview uses that clip twice.
- Each timeline thumbnail includes transition, title and delete actions. Drag to reorder.
- Video import opens a trim window. Its duration follows the current Seconds per photo setting (or the entire video if shorter). Enter a Start or End time, drag the slider, or use the video playhead to place the fixed-length range. The selected segment is re-encoded and saved; original audio is replaced by the chosen background music. Existing trimmed video durations stay unchanged when the photo duration is later changed.
- Desktop workspace has a wider library; mobile uses a stacked layout.
- Keyboard: Space play/pause, Left/Right select neighboring clips, Delete remove selected clip, F fullscreen, I import media, Ctrl/Cmd+S save, Ctrl/Cmd+O open, Esc close supported popups. Normal typing in fields is preserved. Right-click displays contextual guidance where available; default browser context menu is suppressed within the page. Client-side HTML/JS cannot be made inaccessible to visitors.
- V3 functionality remains: 20 templates, 83 original/synthesized arrangements, individual titles, Ken Burns, beat sync, project import/export, ratio/quality selection, and under-60-second limit.

## Test notes
Chromium headless with page content injected: 10-photo desktop layout (1366×768), mobile width 390, timeline title/transition/delete actions, transition preview, freehand depth mask, local face detection on a sample, numeric start/end trim and 2.5 s trimmed clip, SD WebM export with two photos, keyboard navigation, right-click help. Folder writes were tested with mock directory handles, not a real Windows folder. Browser navigation and IndexedDB origin storage were blocked in this test environment, so real folder permission persistence and refresh auto-restore were not verified. Full HD MP4 and physical mobile-device export were not retested. Keep the tab visible during export.


## V5 update
Deploy all files in this ZIP to the root of the existing MEMORIES-STUDIO GitHub Pages repository. Social preview uses the supplied public URL and social-preview.jpg (1200 × 630); update absolute metadata URLs if hosted elsewhere. Messaging clients may cache prior previews and may not display every image. V5 supports separate text shadow, backdrop, fill, outline and clip appearance override; project format remains compatible with older versions. Template transitions shuffle on opening the gallery; existing per-clip overrides are preserved. The standalone HTML uses embedded favicon and same hosted social metadata; ZIP is needed for the social assets.
