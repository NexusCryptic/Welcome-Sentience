# Nexus Living Interface Engine v2.0.0

Release date: 2026-12-04

## Included
- Per-page visual identities for Welcome Sentience and TheLedger.
- Per-visit scene selection and local visual seed.
- Animated ambient constellation field and orbital hero scenes.
- Pointer halo, cursor trail, click pulse, and hover response on fine-pointer devices.
- Scroll progress, waypoint navigation, and reveal-on-scroll transitions.
- Scheduled six-hour node-state rotation manifest.
- Reduced-motion, coarse-pointer, hidden-tab, and offscreen animation handling.
- First-party-only assets and documented privacy boundaries.

## Deployment
The GitHub Pages workflow uses actions/upload-pages-artifact v4 and actions/deploy-pages v4. The source is committed in this repository. The public page should be checked after the latest workflow run completes.

## Known boundaries
The local visit number is browser-local, not a global page-view count. The current cinematic sequences are procedural Canvas animations, not embedded MP4 video. A global counter requires a separately deployed first-party aggregate endpoint and a documented privacy policy.
