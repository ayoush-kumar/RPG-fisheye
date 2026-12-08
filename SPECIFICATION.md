# Project FishEye — v6 Master Implementation Prompt

**Input:** Attach `Project-FishEye-v5.zip` together with this Markdown file to a new ChatGPT coding session. The ZIP is the baseline; this document is the product specification and implementation handoff.

## 1. Instructions to the implementing assistant

Act as a senior browser-game engineer, gameplay programmer, UI designer and QA engineer. Inspect the actual attached v5 archive, extract it into a new working directory, and implement the requested changes rather than merely proposing a plan. Preserve the original archive. Produce a complete downloadable `Project-FishEye-v6.zip` containing source, runnable build if achievable, tests, README and changelog. Work within the current session; do not promise future/background delivery. If a feature cannot be finished or tested, state exactly what is missing and provide the working partial result. Do not claim a build or visual test passed without evidence.

The user has already approved the requirements and recommendations below. Make reasonable provisional balancing and UI decisions without unnecessary questions; document them. Preserve existing functionality and controls unless explicitly changed here. All combat and equipment are fictional video-game systems, not real-world weapon simulations.

## 2. Vision and constraints

FishEye is an evolving stylized third-person 3D action RPG development sandbox, ultimately intended to become a browser game with exploration, combat, magic, progression and inventory. First establish a polished, reusable foundation. Inspiration: responsiveness and equipment identity in action RPGs, without copying proprietary art or mechanics wholesale.

- Free to develop, host initially and play; no mandatory paid assets, APIs, subscriptions, database or backend.
- Retain Babylon.js, JavaScript ES modules and Vite. Avoid gratuitous framework migrations. Prefer browser-native code, local assets, and permissively licensed resources; record asset attribution and licenses.
- Support WebGL and modest hardware, desktop keyboard/mouse and existing mobile touch controls. WebGPU is optional, not a requirement.
- Data-driven architecture: adding a weapon, gem, item, animation or character should primarily involve registering data/assets, not rewriting the simulation.
- Responsive, cohesive dark fantasy developer-lab UI; real working controls, not static mockups. Keep menu navigation and simulation lifecycles consistent.
- No multiplayer, paid infrastructure, full open world or complete RPG progression required for v6.

## 3. Existing implementation and source map (v5)

The original prototype used primitive body shapes and inconsistent animation hierarchies; subsequent versions introduced custom articulated mesh surfaces, continuous gravity, basic collision, combat and modular menus. The attached v5 source is authoritative. Its README and source were inspected for this handoff; live rendering has not been independently verified in the previous environment.

| Component | Baseline |
|---|---|
| Dependencies | `@babylonjs/core` ^9.38.1; Vite ^8.4.0, as declared in package.json |
| Entry point | `src/main.js` imports CSS and calls `startGame()` with startup error handling |
| Runtime | `src/core/game.js` contains scene, input, UI, combat, effects and pose integration |
| Simulation | `src/core/simulation.js`: fixed step 1/120 s, gravity 18, obstacle/platform collision, jump state |
| Character factory | `src/character/model/fighter.js`: root, body, head, shoulder/elbow and hip/knee pivots; two variants |
| UI | `index.html`, `src/style.css`, dynamically constructed panels in game.js |
| Other modules | `src/character/animations/`, controller, model and physics folders contain earlier code; trace actual imports before editing |
| Build | `npm ci`, `npm run dev`, `npm run build`, `npm run preview` |
| Offline build | `dist/` includes a reused Babylon bundle; `scripts/rebuild-offline.py` is fragile and tied to particular minified symbols/marker and four modules. Do not assume it can rebuild v6 unchanged. Prefer normal Vite build. |

### Preserve these features

- Arena with player, AI training opponents, damage, health, knockouts, custom enemies and stationary infinite-HP dummies. Spawn/despawn controls, presets (Balanced, Tank, Shade, Swift), custom attributes and preview. Prior cap of 20 enemies is provisional.
- Two procedural articulated character variants, Ranger and Sentinel; damage recoil, hit stun and knockout.
- WASD movement, sprint, crouch, dodge roll, jump/double jump, landing, walking dust, pooled effects, and camera rotation/zoom. No first-jump burst. Cloud readiness effect after first jump and larger burst on second jump; alternate wing jump with temporary wings that descend/disperse. Preserve selectable styles and different arcade jump heights.
- Light and heavy landings (ordinary vs double jump/high fall), unarmed three-stage combo, stamina consumption/regeneration, continuous gravity and basic collision.
- Three primary resource bars: Health, Stamina, Magic. Separate Dark Essence affinity; Strength and Dexterity. Defaults: 100/100/100, Dark Essence 0, Strength 10, Dexterity 10. Live appearance changes: Health bulk, Stamina legs, Strength arms, Dexterity proportions, Dark Essence dark aura.
- Character Lab with Attributes, Animations, Controls pages; live 3D preview and Apply to Player. Existing animation library: idle, walk, sprint, crouch, jump, cloud double jump, wing double jump, light landing, heavy landing, dodge roll, attack I/II/III, damage reaction, knockout. Existing previews are procedural/approximate; improve toward shared runtime animation functions.
- Three inventory types: personal (24 provisional slots), quick (exactly 3 weapon + 5 item slots), external storage (24 provisional slots). In v5 slots are empty; full item transfers/equipment were not implemented. Quick inventory pauses simulation while Q held. Preserve this default.
- Startup modules: Arena, Character Creation (reserved), Weapon Training (reserved until v6), Environment Testing (reserved), Game Inventory, Character Lab, Character Controls. Keep reserved modules visible and honest.
- Existing local persistence for key bindings and double-jump choice. No full saves yet.

## 4. User's mandatory v6 requirements

### 4.1 Six fictional equipment types

Create a data-driven catalog, distinctive stylized in-game models, descriptions, virtual actions, and previews. All ranged behavior should use abstract arcade game effects and invented projectiles; no real firearm mechanics or realistic weapon training.

| ID | Display name | Category | Fictional identity |
|---|---|---|---|
| bow | Bow | Ranged | Fantasy bow; magical draw/release effect |
| sniper | Sniper | Ranged | Stylized fictional energy weapon; charge and energy pulse |
| trident | Returning Trident | Ranged | Magical thrown object that returns after landing, with catch effect |
| greatsword | Greatsword | Melee | Large two-handed fantasy blade, heavy animation |
| katana | Katana | Melee | Fast stylized blade with quick animation |
| mace | Mace | Melee | Heavy fantasy impact weapon |

Each has four editable attributes: Durability, Weapon Speed, Magic Power and Unknown. Unknown must stay 0 and have no effect until future requirements. One gem socket maximum per weapon. No real-world dimensional or operational specifications. Use fictional game units only.

Proposed starting values (not binding; document balancing): Bow 100/65/15; Sniper 100/25/0; Trident 120/45/30; Greatsword 180/25/10; Katana 90/95/5; Mace 150/40/10 (Durability/Speed/Magic Power). Keep durability maximum and current condition distinct. Speed controls animation/action cadence consistently; magic power is stored for future abilities. Define internally configured abstract game properties such as base damage, weight class, stamina cost and action profile rather than cluttering the editable attributes.

### 4.2 Weapon Training becomes Weapon Codex

Enable the existing main-menu Weapon Training card. It is an interactive guidebook for fictional game equipment, not a separate combat arena. Left: actual rotatable 3D model preview, with fit-to-view and reset camera; right: selectable weapon and tabs:

1. Overview — category, identity, description, stats and visual preview.
2. Attributes — validated sliders/numeric values, reset defaults, Unknown read-only 0.
3. Abilities — view and configure supported virtual action variants; clearly label future gem powers as reserved. No nonfunctional controls masquerading as completed abilities.
4. Gem Socket — exactly one socket, empty initially; optional socket/unsocket interface for registered gem definitions. Store selection per weapon; no active elemental spells yet.
5. Animations — preview weapon-specific character animations using shared animation registry.

Add Equip & Enter Arena; choose a compatible quick slot, update shared state and enter Arena. All edits persist locally and affect gameplay/test previews, not just UI text.

### 4.3 Inventory and equipment

- Personal inventory: press I to toggle. Add the six catalog items as available test equipment (or grant them via Codex); retain five empty quick item slots. Allow assignment and removal of weapons to quick slots using clear UI and validated slot type rules. Prevent invalid/duplicate equipment assignments or define a documented unique-instance policy.
- Quick inventory: hold Q to open; release Q to close. Radial wheel with three sectors and center Holster; five item slots below. Slot 1 accepts ranged only; slots 2/3 accept melee only. Keyboard Q+1/2/3 or mouse selection while held chooses equipment. Press 4 to holster (also available on wheel). Do not use 1 alone to open inventory anymore. Keep quick inventory paused by default, clear stuck input on focus loss, and make selection reliable across key-up order. Indicate empty slots, current selection, category and condition.
- External inventory: separate store model for chest/NPC/environment, not the player's quick storage. Support independent container IDs and validated transfers if feasible; otherwise maintain explicit placeholder and document limitations. No fabricated loot or item effects required.
- Show all three assigned weapons on the actual character: inactive gear on back/waist attachment nodes, active gear in hand. Draw, switch and holster transitions update attachments at the appropriate visual event. When slot 3 is active, slots 1 and 2 remain visible holstered. Returning magical equipment must not duplicate or disappear permanently when switching/resetting.
- Use one source of truth for ownership, assignment, active slot, weapon condition and gem state. Reconcile on character model change, reset, knockout, menu transition and load. Avoid creating new weapon meshes every frame.

### 4.4 Crosshair and controls

Add a centered screen-space crosshair showing the virtual interaction direction. Aiming mode for fictional ranged equipment should have a distinct pose and UI; optional stylized scope overlay for the energy weapon. Hide/disable the overlay in modal screens and when inappropriate. Keep camera behavior intuitive and preserve current camera orbit when not aiming. Use game-only abstraction rather than realistic weapon operation.

| Action | Default |
|---|---|
| Movement | WASD, preserve arrow aliases |
| Sprint | Left Shift |
| Jump / double jump | E |
| Crouch | C |
| Dodge roll | Space |
| Attack / virtual action | F |
| Aim | Right mouse button |
| Quick inventory | Hold Q |
| Select equipment | Q+1/2/3 |
| Holster | 4 |
| Personal inventory | I |
| Character Lab | Backtick (`) |
| Arena enemy creator | F2 (replaces old I binding) |
| Reset Arena | R |
| Close / return | Esc |

Extend the existing key-binding editor to new actions; support duplicate detection, reset, persistence, display of effective bindings and migration from v5 (old Digit1/KeyI bindings must not silently conflict). Handle modifiers, key repeat, context menus, focus loss and modal priority. Preserve mobile controls and offer touch equivalents for new equipment/aim interactions where practical.

## 5. Approved recommendations for v6

### 5.1 Animation studio and equipment animation architecture

Use one registry/state machine shared by runtime and previews, with action duration, normalized progress, loop mode, attachment events and transition rules. Add draw/holster/switch; armed idle/walk/sprint; armed jump/landing/roll; distinct greatsword, katana and mace virtual action sequences; bow magical draw/release; energy weapon aim/charge/pulse/recovery; trident throw/return/catch. Retain existing unarmed animations and damage reactions. Avoid simultaneous controllers overwriting the same joints. Blend poses and allow bounded action queuing; reset transient state on interruptions. Model previews should use the same actual poses and attachments as gameplay.

Character Lab animation page becomes an Animation Studio: searchable/grouped list of all old and new states, play/pause/replay, loop toggle, playback speed, timeline scrubbing, frame-step inspection, camera orbit/zoom/reset and character variant selection. Show duration and current time; support selection of double-jump style. If some states are still approximate, mark them. Future joint editing and skeletal animation authoring are not required now.

### 5.2 Gem foundation

Register optional fantasy gem definitions: Inferno (fire), Frost (ice), Void (dark), Tempest (lightning), Vitalis (healing), Aether (arcane). Each definition has ID, label, color, description and reserved effect hook. Empty sockets by default. Optional cosmetic aura preview; no active spells, elemental status effects or healing logic in v6. One gem per weapon, no duplication on repeated swaps. Keep future ability interface modular.

### 5.3 Game feel and accessibility

Implement bounded stylized visual feedback where feasible: weapon-themed trails/effects, impact particles, floating game damage numbers, enemy HP indicators, adjustable brief hit-stop and camera shake, sprint FOV smoothing, camera collision avoidance, optional target tracking, character shadows, footstep and virtual action audio (procedural or properly licensed local files). Provide graphics/effects settings, reduced-motion options and mute/volume control. These polish items may be staged behind the functional equipment foundation; report exactly which are complete. Avoid excessive screen shake, particle allocations and expensive effects on weak hardware.

### 5.4 Arena development dashboard

Keep custom enemy creator and live appearance preview. Include a clearly marked debug panel for sandbox testing: damage total, DPS over a documented rolling window, FPS, reset telemetry, infinite stamina, infinite magic, invincibility, freeze AI, collision bounds/debug visualization, slow motion, performance stats. Use actual measured values, not hardcoded demonstration numbers. Keep debug settings separate from normal game defaults. Infinite-HP stationary dummy remains responsive to visual hits and useful for virtual damage testing. Ensure dummy/enemy removal disposes of their assets.

### 5.5 Persistent saves and portability

Use versioned localStorage or IndexedDB. Persist player attributes, inventory, weapon configurations, equipped slots, gem selections, jump style, key bindings, graphics/audio settings and custom enemy presets. Include Export Configuration and Import Configuration (JSON) with schema validation, defaults/migration, bounds checks, unknown ID handling, size limits and clear errors. Never execute imported content. Reset preferences explicitly. Save only serializable data, not scene nodes. Preserve v5 settings where possible and document migrations.

## 6. Suggested architecture (adapt to real imports)

```text
src/
  main.js
  core/                 # scene lifecycle, simulation, shared state, event routing
  character/            # existing models, controller, pose/animation registry
  weapons/
    definitions.js      # immutable catalog + virtual action profiles
    weaponAttributes.js # validation and instance condition
    weaponModels.js     # stylized game assets + attachment metadata
    equipmentController.js
    gemSystem.js
    animations/         # shared equipment animation definitions
  inventory/
    playerInventory.js
    quickInventory.js
    externalInventory.js
  ui/
    weaponGuidebook.js
    inventoryPanel.js
    crosshair.js
    animationStudio.js
    arenaDebug.js
  persistence/          # schema, migrations, save/import/export
  style.css
```

Do not blindly preserve dead legacy code or create duplicate state machines. Trace active code in `core/game.js` and refactor incrementally into actual imported modules. Keep fixed-step simulation independent of DOM rendering. Bound object pools; dispose of preview scenes/engines, event listeners, materials and meshes on teardown. Do not run multiple preview loops inadvertently. Use delta-time safely, clamp large frame gaps, and avoid frame-dependent gameplay. Validate data at input boundaries and avoid unsafe HTML injection from user-provided names.

## 7. Future roadmap (record, do not silently expand v6 scope)

- v7 Combat polish: deeper blending, richer sound/effects, camera refinements, telemetry extensions; initial feasible versions approved for v6.
- v8 Character Creation: replace procedural models with properly rigged skinned GLB characters, clothing, armour, cosmetics, skeletal animation and IK. Explore Blender, Quaternius, Babylon Skeleton/AnimationGroup, and Mixamo subject to terms. Do not require paid assets or assume third-party license rights. v6 should prepare attachment/animation abstractions, not replace the entire character system.
- v9 Magic: real in-game gem abilities, elemental effects, magical resource usage and regeneration.
- v10 Environments: terrain, vegetation, mountains, weather, day/night and interactive objects.
- v11 RPG: skills/skill tree, character progression, loot, NPCs, quests, deeper storage and item systems.
- Multiplayer and hosting beyond free static deployment are later decisions.

## 8. Implementation order and acceptance criteria

1. Extract v5 into v6 workdir, map active imports, inspect package lock, record baseline and run available tests/build. Keep original intact.
2. Add catalog, state schema, inventory validation and persistence with unit tests.
3. Add actual fictional equipment models, sockets and attachment lifecycle; integrate with player models and preview.
4. Build Codex, radial wheel, personal inventory, crosshair and input migration; connect every UI control to real shared state.
5. Integrate virtual actions and shared animation registry, then Animation Studio. Preserve old animations and unarmed behavior.
6. Add Arena debug controls and feasible polish, with actual telemetry. Ensure all modules navigate and pause correctly.
7. Run regression/unit/browser checks, build, package and document known limits.

### Acceptance checklist

- [ ] `npm ci` and `npm run build` verified if dependencies are accessible; exact commands/results recorded.
- [ ] Fresh launch opens main menu without console errors; Arena, Codex, Inventory, Character Lab, Controls usable. Reserved modes labeled.
- [ ] Gravity, platform landing, obstacle collisions, sprint, dodge roll, both double-jump styles, landings, hit reactions and unarmed actions do not regress.
- [ ] All six fictional equipment definitions have distinct models, valid attributes and 0 Unknown; one gem socket each.
- [ ] Codex preview rotates, switches weapons, updates validated attributes, resets defaults and assigns selected item to compatible slots.
- [ ] Quick wheel opens only while Q held, closes on release/blur; 1/2/3 select slots in wheel, 4 holsters, I opens personal inventory, F2 opens enemy creator, backtick opens Character Lab. Key migration tested.
- [ ] Active equipment attaches to hand, other assigned items remain attached to character; switching/holstering/reset/model changes do not duplicate meshes or lose assignments.
- [ ] Fictional virtual actions and returning trident lifecycle work in sandbox; reset/despawn/switch while effect active cleans up state. Empty slots handled safely.
- [ ] Animation Studio lists old/new states; playback, pause, looping, speed, timeline/frame stepping work and preview uses runtime registry.
- [ ] Arena custom presets and stationary infinite-HP dummies still work, can spawn/despawn; dashboard values are real; debug toggles reset appropriately.
- [ ] Saves survive reload; export/import round trip; malformed or incompatible imports fail safely; old v5 settings migrate.
- [ ] UI fits common desktop and mobile sizes, modal input does not leak to gameplay, no stuck keys or unbounded particle/mesh growth.
- [ ] JavaScript syntax checks and automated logic tests pass. Browser rendering/visual testing explicitly distinguished from static checks. If possible run Chromium/Playwright with WebGL and inspect screenshots/console errors.

## 9. Required delivery

Return a verified downloadable ZIP named `Project-FishEye-v6.zip` with a single project root, source, package.json/lock, local assets, tests, README, changelog, implementation status and licenses/credits. Include `dist/` only if it is genuinely updated and runnable; never ship v5 build as v6. Do not include node_modules, caches or secrets.

README must include:

```bash
npm ci
npm run dev
npm run build
npm run preview
```

For an actually included prebuilt `dist/`:

```bash
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000 for the static build, or the Vite URL printed in the terminal for development. Provide macOS/Windows notes where relevant. List all effective controls, feature walkthrough, tested status, known issues and provisional decisions. If npm/network/WebGL is unavailable, do not fabricate success; provide source, explain exact blocker and only include an offline build if genuinely generated and validated to the extent possible. If using the legacy offline bundling script, inspect and adapt its module handling and minified aliases; do not assume it works for newly added modules.

**Final response:** Link the actual generated ZIP; summarize what changed, what passed, what remains unverified or incomplete, and how to run it. Do not return another design-only proposal when implementation is possible.
