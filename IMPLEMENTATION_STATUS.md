# v6.1 update

Implemented in source and offline bundle: direct slot selection, non-modal wheel and scroll cycle, aim gate, second-jump-only cloud, SVG grids, isolated workbench scene and shared equipment selection, demo loadout and character close-up. Original v6 limitations still apply except where superseded. Actual 3D pickup uses the same procedural attachment swap, not physical hand contact with the table. Visual positioning, pointer picking, mobile layout and full gameplay not verified. 11 automated tests pass; source and bundle syntax checks pass. Browser navigation blocked by administrator policy. Fresh Vite build not run.

# v6 implementation status and verification

The source and offline application bundle are implemented, but this is a development handoff rather than full acceptance sign-off. Original v5 ZIP was not modified.

| Acceptance area | Status |
|---|---|
| Source / dependency lock / package | Updated version and source. Existing Babylon/Vite dependency versions preserved. |
| Fresh npm install and Vite build | Blocked: `npm ci --offline --no-audit --no-fund` returned ENOTCACHED (Vite 8.4.1). Online attempt failed with `Exit handler never called!`; `npm run build` returned `vite: not found`. |
| Offline distribution | Rebuilt application and CSS against original engine/chunks. `node --check` on bundled entry passed. Local HTTP returned v6 HTML and a byte-identical JS bundle. This verifies serving, not browser execution. |
| Browser startup / menu / WebGL | Playwright Chromium launch attempted. Both localhost and 127.0.0.1 navigation blocked by managed policy (`net::ERR_BLOCKED_BY_ADMINISTRATOR`). No visual screenshot or console validation was possible. |
| Physics | Original dependency-free regression suite passes (gravity, jump/double jump limit, wall collision, platform landing). Remaining live movement/animation/AI regression not tested visually. |
| Catalog, gems, equipment | Six unique definitions and model factories, one socket per weapon, bounded attributes, Unknown 0. Data and assignment tests pass; visual mesh lifecycle unverified. |
| Codex | All five tabs and live model/action preview paths wired. Fit uses fixed scene framing; one supported action per weapon, ability variants not implemented. Visual use unverified. |
| Inventory / quick wheel | Unique item policy, typed slots, selection/holster and assignment implemented. External storage is explicitly placeholder. No consumable items. DOM interactions unverified. |
| Attachments / actions | Midpoint hand/back changes and shared timing functions, actual returning trident mesh, cancel/reset restore logic implemented. Timing tests pass; visual transitions and return/catch unverified. |
| Animation Studio | Search, old and new state list, speed, loop, pause, replay, timeline, frame-step, preview variant and reset controls wired. Procedural approximate armed poses; no full queue or advanced blend tree. Live previews unverified. |
| Debug | Measured damage/DPS/FPS, infinite resources, invincible, freeze, half-speed, mesh bounds, reset and existing enemy creator. Live UI unverified. |
| Persistence | Versioned config, bound validation, duplicate migration, storage and import/export round-trip tests pass. Last-used enemy stats persisted, not a named preset library. |
| Polish / accessibility | Reduced motion, pooled FX, aim crosshair, FOV interpolation, existing touch controls extended. Audio, overhead HP/damage text, camera collision, target tracking, hit-stop/shake not implemented. Responsive CSS added but real device test outstanding. |

## Exact verification

- Baseline: `node --test tests/*.test.js` passed the original physics suite before changes.
- Final: `npm test` passed seven tests (six new logic subtests plus original physics test file).
- `find src -name '*.js' -print0 | xargs -0 -n 1 node --check` passed for every source file.
- `python3 scripts/rebuild-offline.py` completed successfully, then `node --check dist/assets/index-GZZk08ZW.js` passed.
- `python3 -m http.server 8765 --directory dist` and curl confirmed `BUILD / 06` HTML and the served entry bundle matched the rebuilt file byte-for-byte.
- Chromium policy prevented localhost navigation. `tests/browser_smoke.py` is provided for rerunning locally; not reported as passed.

No `node_modules`, caches, credentials or original ZIP included. The offline build contains engine chunks from the v5 archive and v6 application code; a standard Vite rebuild is preferred when dependencies are available.
