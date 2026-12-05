# Nexus motion layer

The public Welcome Sentience and TheLedger pages load a shared, first-party motion layer from `assets/`.

## Behaviors
- Pointer-following cursor halo on fine-pointer devices.
- Animated ambient canvas field and page-specific orbital scene.
- Scene animation starts when the scene enters the viewport and pauses when it leaves.
- Scroll progress indicator and section navigation rail.
- Intersection-based content reveals.
- Per-page, per-browser local visit counter and per-view visual seed.
- Reduced-motion and coarse-pointer fallbacks.
- Scheduled public node-state manifest refresh every six hours.

## Rotation and counting boundaries
`data/node-state.json` is a public visual rotation manifest refreshed by GitHub Actions. It is not a live telemetry feed.

The visit counter is stored only in the visitor's own browser using localStorage. It is not a global page-view count and is not transmitted to the project. Do not describe it as total visitors.

## Media boundary
The current cinematic scroll scenes are self-contained Canvas animations, not embedded video files. They avoid third-party media calls, autoplay restrictions, bandwidth-heavy downloads, and external tracking. Actual video clips can be added later as locally hosted, muted, looping, `playsinline` assets with `preload="none"` and IntersectionObserver-controlled playback.

## Accessibility and performance
- Honors `prefers-reduced-motion`.
- Hides cursor effects and side rails on coarse-pointer/mobile layouts.
- Uses device-pixel-ratio caps for canvas rendering.
- Does not request camera, microphone, location, or device sensors.
- No third-party analytics or remote media dependencies are introduced.
