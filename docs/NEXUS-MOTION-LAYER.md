# Nexus Living Interface Engine v2

Shared first-party motion runtime for Welcome Sentience and TheLedger.

## Page-aware scene system
- Welcome Sentience rotates through Genesis Orbit, Signal Bloom, Nexus Field, and Aether Drift.
- TheLedger rotates through Provenance Orbit, Memory Lattice, Chronicle Tide, and Evidence Bloom.
- A per-visit seed changes the scene arrangement and visual rotation.
- The six-hour public node-state manifest adds a scheduled palette rotation.
- Scene geometry is rendered locally with Canvas; no third-party media host is contacted.

## Motion and interaction
- Cursor core, halo, hover expansion, click pulse, and a short fading pointer trail on fine-pointer devices.
- Ambient network field with animated nodes and connection lines.
- Animated orbital scene beneath each page hero.
- Scroll progress line, section waypoint rail, and reveal-on-entry transitions.
- Scene and ambient animation pause when the document is hidden; the hero scene pauses when outside the viewport.
- Coarse-pointer layouts omit cursor and side-rail UI.

## Privacy and analytics boundaries
- Per-page visit number is local to the visitor's browser via localStorage.
- The local visit number is not a global count and is never transmitted.
- The public node-state JSON is visual configuration, not visitor telemetry.
- No camera, microphone, geolocation, sensor, cookie, or third-party analytics collection is used.
- A global page-view counter requires a separate first-party aggregate endpoint and an explicit retention/privacy policy. It is not inferred from local counters or GitHub Pages traffic.

## Media
Current animated scenes are Canvas-generated rather than embedded videos. This avoids third-party autoplay, external tracking, and large media downloads. Future video moments should be locally hosted, muted, looping, inline-playback, lazy-loaded, and controlled by IntersectionObserver; reduced-motion users should receive a static poster.

## Accessibility and performance
- Honors prefers-reduced-motion.
- Hides cursor and edge decorations on coarse pointers and small viewports.
- Caps device-pixel ratio for canvas surfaces.
- Uses IntersectionObserver to pause scene animation outside the viewport.
- Pauses animation when the browser tab is hidden.
- Uses first-party assets only.

## Release record

Engine v2.0.0 was committed with the Welcome Sentience and TheLedger integrations. The Pages workflow uses the v4 artifact action, and the deployment workflow completed successfully on the initial v2 rollout. Later edits are included in the repository source; their own deployment run must be checked independently.
