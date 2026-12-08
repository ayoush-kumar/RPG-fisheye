# Blender Character and Babylon.js Workflow

This guide explains how to turn the current primitive character into a proper Blender character, export it, optimize it, and run it inside this project.

## 1. Character Design Target

The current character should be rebuilt as a lean low-poly or stylized game character:

- Small head
- Narrow shoulders
- Slim torso
- Thin upper and lower arms
- Thin legs
- Short tunic or vest
- Hood or helmet
- Simple boots
- Belt and small chest armor
- One consistent humanoid proportion
- Keep the model close to **1.8–2.0 meters** tall

Do not create a highly detailed realistic character for the first version. A clean low-poly model is easier to rig and animate.

## 2. Create the Character in Blender

### 2.1 Start a fresh Blender scene

1. Open Blender.
2. Delete the default cube.
3. Change the unit system to **Metric**.
4. Set the character height to approximately **2 Blender units**.
5. Enable the **Rigging** and **Animation** workspaces later when required.

### 2.2 Build the body shapes

Create these Blender objects:

- Pelvis
- Torso
- Chest armor
- Head
- Hood or helmet
- Upper and lower left arm
- Upper and lower right arm
- Left and right hands
- Upper and lower left leg
- Upper and lower right leg
- Left and right feet
- Belt
- Tunic

Recommended primitive shapes:

- Torso: UV sphere scaled vertically and horizontally
- Head: UV sphere
- Limbs: cylinders or tapered cylinders
- Hands and feet: small cubes or UV spheres
- Hood: simple rounded cylinder or sculpted sphere
- Tunic: low-poly tapered cylinder

Place the character in a neutral standing pose facing the **negative Y axis** or the axis required by your export/import setup. Before export, keep the rest pose perfectly symmetrical and avoid body parts crossed over the character.

### 2.3 Keep a small polygon count

For a browser game, use a manageable starting target:

- 5,000–15,000 triangles for the first character
- 16–32 joints in the skeleton
- One or two texture sets
- 256 px or 512 px textures for the first build
- 1024 px textures only for important clothing details

Remove hidden surfaces whenever possible. Avoid using a separate model for every small detail if the detail can be merged into the same mesh.

## 3. Join and Prepare the Character

### 3.1 Organize objects

Create Blender collections named:

- `CHARACTER_BODY`
- `CHARACTER_CLOTHING`
- `CHARACTER_ARMOR`
- `CHARACTER_RIG`
- `CHARACTER_ANIMATION_PREVIEW`

Rename every mesh clearly, such as:

- `Torso`
- `Head`
- `UpperArm_L`
- `Forearm_L`
- `Hand_L`
- `Thigh_L`
- `Shin_L`
- `Foot_L`

### 3.2 Apply transforms

Before rigging:

1. Select each mesh.
2. Press `Ctrl+A`.
3. Apply **All Transforms**.
4. Check that scale is approximately `1.0` on all axes.
5. Apply the armature modifier only after weight painting or parenting is complete.

### 3.3 Combine static parts

Parts that do not move independently can be joined:

- Torso and chest armor
- Tunic and belt if they need to move together
- Eye, hood, and head details

Keep hands, forearms, shins, and feet separate until a weight-painted armature is complete.

## 4. Add a Character Armature

### 4.1 Create the skeleton

Use `Shift+A → Armature → Single Bone`, then create these bones:

- `root`
- `pelvis`
- `spine`
- `chest`
- `neck`
- `head`
- `upper_arm.L`
- `forearm.L`
- `hand.L`
- `upper_arm.R`
- `forearm.R`
- `hand.R`
- `thigh.L`
- `shin.L`
- `foot.L`
- `toe.L`
- `thigh.R`
- `shin.R`
- `foot.R`
- `toe.R`

Use `.L` and `.R` suffixes. Blender and glTF exporters handle these names predictably.

### 4.2 Parent the mesh to the rig

1. Select the character mesh.
2. Shift-select the armature.
3. Press `Ctrl+P`.
4. Choose **With Automatic Weights**.

Then open **Weight Paint** mode and smooth or correct the joints:

- Avoid left arm influence on the right arm.
- Avoid lower-leg influence on the thigh.
- Keep elbows and knees flexible but without excessive stretching.
- Use the mirror weight tool to copy weights from one side to the other.

### 4.3 Test the rest pose

Rotate every major bone slightly and return it to the rest pose:

- Arms
- Elbows
- Legs
- Knees
- Spine
- Head

The mesh must return cleanly to the neutral T-pose or A-pose.

## 5. Add Animations in Blender

Create separate actions for each major state:

- `Idle`
- `Walk`
- `Run`
- `Jump`
- `Fall`
- `Land`
- `Crouch_Idle`
- `Crouch_Walk`
- `Dodge`

### Idle

- Duration: 60–90 frames
- Small breathing motion in the spine and chest
- Light head movement
- Slightly bent knees
- Relaxed arms
- No feet sliding

### Walk

- Duration: 30–40 frames for one complete cycle
- Opposite arm and leg move together
- Feet alternate contact with the ground
- Include small hip and knee bends
- Keep the character root stable
- No noticeable foot sliding on looped frames

### Run

- Duration: 18–24 frames for one complete cycle
- Larger leg stride
- Stronger knee bends
- Arms bent and swinging
- Forward lean in the torso
- Faster animation timing
- Feet leave the ground between impacts

### Jump

- Preparation pose
- Takeoff pose
- Airborne pose
- Landing pose

The engine can apply vertical movement, while Blender's animation handles limb poses.

### Crouch

- Bent hips and knees
- Lower torso and head
- Arms stay near the body
- For crouch walking, alternate legs in a smaller stride than normal walking

### Dodge

- Quick low body movement
- Strong foot push from one leg
- Brief torso lean
- Fast return to neutral
- Add impact and recovery frames, if desired

## 6. Test Animation Cycles

For each repeating animation:

1. Set the start and end poses to match.
2. Enable the **Cycle-Aware Keying** tools if available.
3. Playback the animation repeatedly.
4. Look for:
   - sliding feet
   - twisting knees
   - stretched forearms
   - broken fingers
   - torso popping
   - abrupt loop transitions

A smooth idle should be subtle. A run animation should feel energetic but controlled.

## 7. Export to glTF/glB

### Recommended format

Use **`.glb`** for the browser project. A `.glb` file contains:

- Meshes
- Skeleton
- Skinning
- Animations
- Embedded textures

### Export settings

In Blender:

1. Open `File → Export → glTF 2.0 (.glb/.gltf)`.
2. Select **glTF Binary (.glb)**.
3. Include selected objects only.
4. Export:
   - Mesh
   - Skinning
   - Animations
5. Limit animations to the character actions.
6. Apply modifiers before export.
7. Export transforms using the glTF exporter defaults unless they cause import orientation problems.

Suggested file name:

```text
manual_guides/character-model/player.glb
```

Or place the runtime file in:

```text
public/models/player.glb
```

## 8. Animation Naming

Name Blender actions exactly as they will be used by the code:

- `Idle`
- `Walk`
- `Run`
- `Jump`
- `CrouchIdle`
- `CrouchWalk`
- `Dodge`

Avoid spaces and special characters. Stable names make it easier to switch animations in Babylon.js.

## 9. Optional Compression

Use **Draco compression** for larger models if needed.

### Without compression

- Easier to debug
- Faster initial setup
- Slightly larger file

### With Draco compression

- Smaller download
- Requires Babylon.js Draco extension configuration
- Slightly more setup and decode cost

For the first character, prefer an uncompressed `.glb` around 1–5 MB. Add compression after the model and animations work reliably.

## 10. Install Babylon glTF Support

This project already uses `@babylonjs/core`. Runtime loading is usually installed as part:

```bash
npm install @babylonjs/loaders
```

Babylon.js loaders are not needed for primitive meshes, but they are required for `.glb` and `.gltf` files.

## 11. Load the Character in Babylon.js

Add this loader import near the other imports:

```javascript
import '@babylonjs/loaders/glTF'
import { SceneLoader } from '@babylonjs/core'
```

Create the player using the loaded model:

```javascript
const modelUrl = '/models/player.glb'

const playerRoot = await SceneLoader.ImportMeshAsync(
  '',
  '/',
  modelUrl,
  scene,
)

const player = playerRoot.meshes[0]
player.name = 'player'
```

Configure the character scale and position:

```javascript
player.scaling.setAll(1)
player.position.set(0, 0, 0)
player.rotationQuaternion = null
```

The exact scale may need adjustment because Blender, Babylon.js, and glTF coordinate conventions can differ.

## 12. Start Animation

After loading the `.glb`, Babylon.js exposes animation groups:

```javascript
const animationGroups = playerRoot.animationGroups

for (const group of animationGroups) {
  console.log(group.name)
}

const idleAnimation = scene.getAnimationGroupByName('Idle')
idleAnimation?.start(true)
```

Animation groups can be blended:

```javascript
function playAnimation(name, loop = true, blendFrames = 8) {
  const group = scene.getAnimationGroupByName(name)
  if (!group) {
    console.warn(`Missing animation: ${name}`)
    return
  }

  for (const activeGroup of scene.animationGroups) {
    if (activeGroup !== group && activeGroup.isPlaying) {
      activeGroup.stop()
    }
  }

  group.start(loop, 1, group.from, group.to, false)
}
```

A real implementation should blend from the active animation instead of instantly stopping it.

## 13. Replace Primitive Animation Logic

Once the `.glb` character is working, remove or stop using:

- `leftLeg.hip.rotation.x`
- `rightLeg.hip.rotation.x`
- `leftArm.shoulderPivot.rotation.x`
- `rightArm.shoulderPivot.rotation.x`
- `setWalkPose()`
- `setRunPose()`
- `setJumpPose()`
- `setCrouchPose()`

Keep these for movement, collision, and controls:

- Keyboard and touch input
- Movement direction
- Running speed
- Character rotation
- Jump height
- Camera target
- Arena boundaries
- Dodge velocity

The imported armature should handle pose interpolation and animation playback.

## 14. Movement and Animation Mapping

Use the following mapping:

| Game State | Babylon Animation |
|---|---|
| Standing still | `Idle` |
| Walking | `Walk` |
| Running | `Run` |
| Jump beginning | `Jump` |
| Falling | `Fall` |
| Landing | `Land` |
| Hold crouch | `CrouchIdle` |
| Crouch while moving | `CrouchWalk` |
| Dodge | `Dodge` |

Select animations based on movement state rather than key alone:

```javascript
if (isJumping) {
  playAnimation('Jump', false)
} else if (isCrouching && isMoving) {
  playAnimation('CrouchWalk', true)
} else if (isCrouching) {
  playAnimation('CrouchIdle', true)
} else if (isMoving && isRunning) {
  playAnimation('Run', true)
} else if (isMoving) {
  playAnimation('Walk', true)
} else {
  playAnimation('Idle', true)
}
```

## 15. Camera Integration

The existing follow camera should use the loaded character root:

```javascript
camera.target = Vector3.Lerp(
  camera.target,
  player.position.add(new Vector3(0, 1.05, 0)),
  0.15,
)
```

Keep movement in world space and character rotation in the `player` root transform.

## 16. Mobile Integration

The existing joystick and action buttons can remain. They should call the same states used for keyboard controls:

- Joystick: movement direction
- Run button: running state
- Jump button: jump state
- Crouch button: crouch state
- Dodge button: dodge state

Do not play separate Babylon animations directly from button press unless the button state is confirmed. Control logic should determine the final animation state.

## 17. Common Problems

### Character appears too large or too small

- Check Blender units and exported scale.
- Check root object scale.
- Avoid scaling meshes individually after skinning.

### Character faces the wrong direction

- Check Blender export orientation.
- Rotate the player root, not every bone.
- Preserve a clear front direction in all animation actions.

### Character floats above the ground

- Verify the lowest foot position in Blender.
- Set the `.glb` root ground position to `y = 0`.
- Do not offset the armature instead of the whole player root.

### Arms twist or collapse

- Correct weight assignments.
- Use automatic weights first, then paint manually.
- Avoid joints that rotate through extreme angles.

### Feet slide during walk or run

- Match root motion and in-place animation carefully.
- The easiest setup is a stationary model with world movement controlled by Babylon.js.
- Use Blender root translation only for true in-place animations if the character is intended to move.

### Multiple animations play at once

- Stop or blend the previous animation group before starting another.
- Add a simple state priority system: dodge, jump, crouch, run, walk, idle.

### glB loads but no animation appears

- Confirm animations were exported.
- Inspect `scene.animationGroups` in the browser console.
- Match exact action names.
- Ensure the armature is part of the export selection.

## 18. Recommended First Milestone

For the first usable result:

1. Export only one idle and walk animation.
2. Load the `.glb` in Babylon.js.
3. Add the joystick movement.
4. Switch between idle and walk.
5. Verify ground position and scale.
6. Add run, crouch, jump, and dodge afterward.

This keeps the workflow simple and prevents animation issues from becoming difficult to separate from model and rig problems.

## 19. CharacterAnimationController State Hierarchy

The project now includes `src/CharacterAnimationController.js`. It represents the current animation state independently from movement physics.

```text
CharacterAnimationController
├── IDLE
├── GROUND
│   ├── WALK
│   ├── RUN
│   ├── CROUCH_IDLE
│   ├── CROUCH_WALK
│   └── SNEAK
├── AIR
│   ├── JUMP_START
│   ├── JUMP_LOOP
│   ├── FALL
│   └── LAND
└── DODGE
```

The controller receives state facts such as:

- Delta time
- Whether the character is dodging
- Whether the character is jumping or falling
- Vertical velocity
- Whether crouching or sneaking
- Whether moving or running

Its output is a named state. Gameplay code then chooses which procedural pose or Blender animation group belongs to that state.

State priority is:

1. Dodge
2. Land
3. Jump or fall
4. Crouch or sneak
5. Run or walk
6. Idle

This priority structure should remain consistent when adding climb and water systems later:

```text
DIVE > CLIMB > AIR > CROUCH/SNEAK > RUN/WALK > IDLE
```

### Adding a Blender animation

When an exported animation is ready:

1. Add the `.glb` to `public/models/`.
2. Load it with `SceneLoader.ImportMeshAsync`.
3. Find the matching animation group.
4. Replace a `switch` branch in `src/main.js` with `playAnimation('Name')`.
5. Test each transition at normal and low frame rates.

Keep the controller state names stable so Blender animation names and movement logic stay separated.
