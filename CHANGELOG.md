# v6.1.0 — Equipment UX and Playground

- Direct weapon hotkeys, scroll cycle, always-visible loadout and transient confirmation wheel. Q retains the paused wheel; Shift + scroll zooms.
- Ranged fantasy actions require aim; melee and unarmed actions remain available without aim.
- Remove first-jump readiness cloud; preserve second jump burst/wings.
- Replace catalog, gem, inventory and studio selectors with original SVG cards.
- Add isolated equipment playground with 3D bench catalog display, click selection, demo loadout, procedural draw/holster, front/back and close-up camera.
- Improve separate back and waist attachment positions.
- Four new interaction regression tests; 11 total pass. Offline bundle regenerated; Chromium navigation policy prevents visual QA.

# Changelog

## v6.0.0 — equipment foundation (development build)
- Added six distinct procedural equipment models, validated catalog attributes, current condition, cosmetic gem sockets and editable persistent data.
- Enabled Weapon Codex with 3D equipment and character-action previews, compatible-slot assignment and entry into Arena.
- Added personal inventory test ownership, typed quick equipment slots, hold-Q radial wheel, holster, visible hand/back attachments and midpoint transitions.
- Added game-only virtual action timing, durability use, stamina costs, bounded energy effects, returning trident mesh lifecycle and ranged aim overlay.
- Expanded Character Lab to Animation Studio with grouped searchable states, playback, timeline, frame-step and preview model/camera controls.
- Updated input defaults, migration, touch gear/aim, modal and focus handling.
- Added measured damage/DPS/FPS, debug settings, reduced motion and JSON configuration import/export/reset.
- Preserved v5 physics, arena, character variants, enemies, attributes, jump styles and base unarmed animation functions.
- Added dependency-free automated tests and regenerated offline distribution. Vite build and live WebGL were not verified.
