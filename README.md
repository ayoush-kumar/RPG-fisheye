# Project FishEye v6.1 — Equipment UX & Playground

A local, third-person, 3D action RPG development sandbox built on Babylon.js, JavaScript ES modules and Vite. This is an incremental v6 development build, not a finished game or a visually certified release. All equipment and actions are fictional arcade mechanics. No backend, paid assets or service is needed.

## Quick start: included offline build (no npm installation)

Extract the ZIP, open a terminal in the `fisheye-v6.1` directory, and run:

```bash
python3 -m http.server 8000 --directory dist
```

Open **http://localhost:8000** in Chrome, Edge, Firefox or another WebGL-capable browser. Do not double-click `dist/index.html`: the ES module bundle needs HTTP. Stop the server with Ctrl+C. On Windows, use `py -3 -m http.server 8000 --directory dist` if `python3` is unavailable. On macOS, run the command above in Terminal. The included offline bundle has been freshly regenerated from v6 source using the engine/chunks in the v5 archive; it is not a renamed v5 build. HTTP serving and syntax were verified; live rendering was blocked by the environment's managed browser policy.

## Development

Use Node.js 22.16+ (check the dependency engine requirements for your environment) and npm. Run each command in the project directory:

```bash
npm ci
npm run dev
npm run build
npm run preview
```

`npm run dev` and `npm run preview` run long-lived servers; stop one with Ctrl+C before starting another. Open the URL printed by Vite. `npm test` runs the dependency-free physics, equipment and configuration tests. The normal Vite build could not run in the implementation environment (dependencies not cached or downloaded). `npm run build:offline` regenerates the application portion from source using the existing engine bundle. This is an explicit-order fallback, not a general bundler. After a normal Vite build, use the original v5 ZIP as its seed: `python3 scripts/rebuild-offline.py /path/to/Project-FishEye-v5.zip`. The included start/stop shell scripts are legacy macOS Vite helpers; they require installed npm dependencies.

## Effective default controls

| Action | Default |
|---|---|
| Move | WASD or arrows |
| Sprint / crouch | Left Shift / C |
| Jump / double jump | E / E again |
| Dodge | Space |
| Attack / virtual action | F |
| Aim (ranged gear) | Right mouse button (hold) |
| Orbit / zoom | Drag canvas / Shift + scroll (Arena); normal scroll in previews |
| Quick equipment | Hold Q (pauses simulation) |
| Select ranged / melee I / melee II | 1 / 2 / 3 directly; scroll to cycle occupied slots; click hotbar or Q wheel |
| Holster | 4 or wheel center |
| Personal inventory | I |
| Character Lab | Backtick |
| Enemy creator | F2 |
| Reset arena | R |
| Close modal / return | Escape |

Touch retains joystick, jump, roll, sprint, crouch and attack, and adds GEAR and AIM. GEAR opens the wheel; select or use Close. Character Controls shows effective key bindings and lets you rebind supported keys, reject conflicts and restore defaults. Arrow aliases remain reserved. Old v5 inventory `Digit1` and enemy `KeyI` migrate to I and F2; unconflicted custom bindings are preserved. Q release, blur and page hiding clear modal/held input as appropriate.

## Walkthrough

1. From the main menu, choose **Weapon Codex**. Select any of the six fictional equipment models; drag the left preview to orbit and use the fit/reset button to restore its default view. Attributes, gem sockets and supported action previews are editable or interactive. Unknown remains 0. Gem effects are cosmetic and reserved for future magic.
2. Select a compatible quick slot and **Equip & enter**. Arena starts with your assignments. Open **I** to assign other gear to the remaining slots. Slot 1 is ranged, 2/3 are melee; one owned test instance per catalog ID. Reassignment does not remove ownership. Duplicate assignment is rejected. Five quick item slots remain empty.
3. Press **1 / 2 / 3** directly or scroll to cycle occupied slots. A compact wheel briefly confirms selection without pausing gameplay. Q still opens a paused selection wheel. The attachment changes midway through a 0.18-second procedural transition. Other assigned equipment stays visible on back/waist. F activates melee/unarmed actions; for ranged gear, hold right mouse (or touch AIM) before pressing F. 4 holsters; F then uses the existing three-stage unarmed cycle. The returning trident uses the same model for its magical excursion and hand return; interruptions restore attachments. No realistic weapon simulation.
4. Character Lab: apply attributes, use the searchable **Animation Studio** for old and armed states, playback, looping, speed, scrub, frame steps, camera reset, preview variant and double-jump choice. The pose functions and equipment action timing are shared with the runtime, but the studio's traversal/transition previews remain procedural approximations.
5. In Arena, use **F2** to spawn enemies or infinite-health stationary dummies and despawn them. Debug / configuration provides damage total, DPS (accepted damage in the last five simulation seconds divided by five, including dummy hits), FPS, infinite resources, invincibility, freeze AI, approximate mesh bounds, half-speed simulation and resets. Debug toggles are session-only and deliberately persist across an arena reset until reset in the debug panel.
6. Configuration also provides JSON import/export, reset preferences and reduced motion. Storage is versioned localStorage. Saved player attributes, variant, assigned/active slots, weapon conditions/configuration, gems, bindings, jump style, reduced motion and most recently spawned custom enemy attribute preset restore on the same origin. Export for backup or transfer between ports/devices. Invalid IDs/attributes are normalized, imports must be v6 JSON, max 64 KiB. Browser storage can be disabled; in that case settings are session-only.

## Provisional balancing and scope decisions

- All six test items granted; slots initially empty. Defaults match the master prompt. Max durability 1–500, speed 1–100, magic 0–100. Condition drops by 1 per virtual action; reset attributes restores full condition, retains socket. Weapon speed maps to a common duration formula; magic and Unknown have no active gameplay effect. Strength scales fictional damage. Sprint now consumes stamina while moving; existing regeneration is preserved. No real-world specifications.
- Gem definitions can be selected independently for any weapon, one socket per weapon. There is no consumable gem ownership economy in v6. Cosmetic socket colors only; no active spells.
- No separate weapon arena; Codex guides and previews. No advanced ability variant configuration beyond the existing supported action per item. External chest/NPC storage is an explicitly reserved 24-slot placeholder with no transfers. Consumables, armour, loot, quests and progression are out of scope.
- Runtime animations are transform-based and blend approximately. No skeletal assets/IK, full action queue, independently authored transition clips or animation editor. Ranged effects are stylized visual feedback; crosshair appears only during aim. No scope overlay, target lock or precise projectile simulation. Existing custom collision and distance AI remain; collision bounds display mesh boxes, not exact capsule shapes. No new enemy pathfinding.
- Reduced particle count and FOV changes, bounded effects and baseline character shadows are implemented. Audio, floating damage text, individual overhead HP bars, dedicated camera collision, adjustable hit-stop/shake and advanced graphics options are deferred. Studio and mobile visual fit were not verified.
- Source retains unconnected v5 legacy modules for reference. Active game orchestration remains in `src/core/game.js`; new catalog, action timing, configuration, equipment models and panels are imported modules. No full engine refactor was attempted.

See `IMPLEMENTATION_STATUS.md` for acceptance results, `CHANGELOG.md` for changes, `LICENSES.md` for credits, and `manual_guides/` for future Blender workflow. `SPECIFICATION.md` is the supplied master prompt.

## v6.1 walkthrough

- Main Menu → **Equipment Playground**. Use Demo loadout to assign Bow, Greatsword and Katana in a single click; this replaces slot assignments but does not destroy owned weapons or edit gems/condition. Choose a slot, select a compatible item from the grid, or click an item on the rendered workbench. Clicking the workbench will draw the item to a compatible slot, automatically choosing a slot if necessary. Grid assignments respect the selected slot.
- Front, Back, Fit view and Character close-up let you inspect all visible attachments. Draw selected slot, Holster all, or Test draw / holster to inspect procedural hand-to-attachment transitions. The bench models are catalog display copies, not additional owned inventory. No character locomotion or AI runs in this scene. The pickup is an attachment transition rather than a hand reaching physically across the bench.
- The six weapon and six gem choices, inventory assignment, animation library, character variant and double-jump style now use SVG selection grids. The previous resource and attribute sliders remain.
- Direct number selection, the clickable hotbar and scroll show a 1.15-second non-modal confirmation wheel. Scroll cycles only assigned slots (down forward, up backward); wheel input is throttled to one selection per 135 ms. Empty slot does not change held gear. 4 holsters. Q remains the paused option.
- First jump no longer spawns a readiness cloud. The cloud style emits its burst only on second jump; wings style uses its existing visual effect. Ordinary locomotion dust remains.
- v6 saves remain compatible; the JSON schema version stays 6.0's version 6.

Verification: `npm test` 11/11 pass (includes four new interaction tests), all JS source syntax checks, regenerated offline bundle syntax check and ZIP integrity. Chromium local navigation failed with `net::ERR_BLOCKED_BY_ADMINISTRATOR`; no live WebGL visual checks, 3D picking, mobile QA or end-to-end gameplay were verified. `tests/browser_smoke.py` has been updated for the new interface and can be run locally. npm registry dependencies not installed in this iteration; fresh Vite build unverified.
