import {
  Color3,
  MeshBuilder,
  StandardMaterial,
  TransformNode,
} from '@babylonjs/core'

const DEFAULT_COLORS = {
  skin: '#B98563',
  clothing: '#343B46',
  secondaryClothing: '#222831',
  armor: '#56616D',
  boots: '#17191D',
  gloves: '#292D34',
  hair: '#29211D',
  accessory: '#A18A57',
}

function createMaterial(name, hex, scene, specular = 0.12) {
  const material = new StandardMaterial(name, scene)
  material.diffuseColor = Color3.FromHexString(hex)
  material.specularColor = new Color3(specular, specular, specular)
  return material
}

function pivot(name, position, parent, scene) {
  const node = new TransformNode(name, scene)
  node.position.set(...position)
  node.parent = parent
  return node
}

export function createCharacterA1(scene, shadowGenerator = null, userOptions = {}) {
  const colors = { ...DEFAULT_COLORS, ...userOptions.colors }
  const options = {
    hood: userOptions.hood ?? true,
    shoulderArmor: userOptions.shoulderArmor ?? true,
    belt: userOptions.belt ?? true,
  }

  const player = new TransformNode('player-CharA1', scene)
  const materials = {
    skin: createMaterial('a1-skin', colors.skin, scene),
    clothing: createMaterial('a1-clothing', colors.clothing, scene),
    secondary: createMaterial('a1-secondary', colors.secondaryClothing, scene),
    armor: createMaterial('a1-armor', colors.armor, scene, 0.28),
    boots: createMaterial('a1-boots', colors.boots, scene),
    gloves: createMaterial('a1-gloves', colors.gloves, scene),
    hair: createMaterial('a1-hair', colors.hair, scene),
    accessory: createMaterial('a1-accessory', colors.accessory, scene, 0.25),
  }

  const meshes = []
  const register = (mesh, parent = player) => {
    mesh.parent = parent
    meshes.push(mesh)
    return mesh
  }

  const box = (name, size, position, material, parent = player) => {
    const mesh = MeshBuilder.CreateBox(name, { width: size[0], height: size[1], depth: size[2] }, scene)
    mesh.position.set(...position)
    mesh.material = material
    return register(mesh, parent)
  }

  const sphere = (name, diameter, position, material, parent = player) => {
    const mesh = MeshBuilder.CreateSphere(name, { diameter, segments: 16 }, scene)
    mesh.position.set(...position)
    mesh.material = material
    return register(mesh, parent)
  }

  const capsule = (name, height, radius, position, material, parent = player) => {
    const mesh = MeshBuilder.CreateCapsule(name, { height, radius, tessellation: 12, subdivisions: 4 }, scene)
    mesh.position.set(...position)
    mesh.material = material
    return register(mesh, parent)
  }

  const torsoPivot = pivot('a1-torso-pivot', [0, 1.20, 0], player, scene)
  const torsoMesh = capsule('a1-torso', 0.72, 0.24, [0, 0.12, 0], materials.clothing, torsoPivot)
  torsoMesh.scaling.z = 0.82
  const chestPlate = box('a1-chest-plate', [0.38, 0.42, 0.075], [0, 0.17, 0.19], materials.armor, torsoPivot)

  const tunic = MeshBuilder.CreateCylinder('a1-tunic', {
    height: 0.52,
    diameterTop: 0.46,
    diameterBottom: 0.62,
    tessellation: 16,
  }, scene)
  tunic.position.y = 0.92
  tunic.scaling.z = 0.78
  tunic.material = materials.secondary
  register(tunic)

  let belt = null
  let beltBuckle = null
  if (options.belt) {
    belt = MeshBuilder.CreateCylinder('a1-belt', { height: 0.09, diameter: 0.57, tessellation: 16 }, scene)
    belt.position.y = 0.83
    belt.scaling.z = 0.78
    belt.material = materials.accessory
    register(belt)
    beltBuckle = box('a1-belt-buckle', [0.11, 0.075, 0.035], [0, 0.83, 0.225], materials.armor)
  }

  const neck = capsule('a1-neck', 0.16, 0.075, [0, 1.64, 0], materials.skin)
  const headPivot = pivot('a1-head-pivot', [0, 1.77, 0], player, scene)
  const head = sphere('a1-head', 0.34, [0, 0.04, 0], materials.skin, headPivot)
  head.scaling.set(1, 1.08, 0.92)

  const hair = sphere('a1-hair', 0.35, [0, 0.12, -0.015], materials.hair, headPivot)
  hair.scaling.set(1, 0.58, 0.95)

  let hood = null
  if (options.hood) {
    hood = MeshBuilder.CreateCylinder('a1-hood', { height: 0.20, diameterTop: 0.36, diameterBottom: 0.48, tessellation: 12 }, scene)
    hood.position.set(0, 0.14, -0.045)
    hood.scaling.z = 0.82
    hood.material = materials.secondary
    register(hood, headPivot)
  }

  function createArm(name, side) {
    const shoulder = pivot(`${name}-shoulder`, [side * 0.29, 0.40, 0], torsoPivot, scene)
    const upperArm = capsule(`${name}-upper-arm`, 0.40, 0.085, [0, -0.19, 0], materials.clothing, shoulder)
    const elbow = pivot(`${name}-elbow`, [0, -0.37, 0], shoulder, scene)
    const forearm = capsule(`${name}-forearm`, 0.34, 0.068, [0, -0.16, 0], materials.armor, elbow)
    const handPivot = pivot(`${name}-hand-pivot`, [0, -0.32, 0], elbow, scene)
    const hand = sphere(`${name}-hand`, 0.12, [0, -0.015, 0.025], materials.gloves, handPivot)
    return { shoulder, shoulderPivot: shoulder, elbow, handPivot, upperArm, forearm, hand }
  }

  const leftArm = createArm('a1-left-arm', -1)
  const rightArm = createArm('a1-right-arm', 1)

  let leftShoulderArmor = null
  let rightShoulderArmor = null
  if (options.shoulderArmor) {
    const createShoulderArmor = (name, side) => {
      const armor = sphere(name, 0.23, [side * 0.29, 0.39, 0], materials.armor, torsoPivot)
      armor.scaling.set(1.15, 0.72, 1.05)
      return armor
    }
    leftShoulderArmor = createShoulderArmor('a1-left-shoulder-armor', -1)
    rightShoulderArmor = createShoulderArmor('a1-right-shoulder-armor', 1)
  }

  function createLeg(name, side) {
    const hip = pivot(`${name}-hip`, [side * 0.13, 0.82, 0], player, scene)
    const thigh = capsule(`${name}-thigh`, 0.42, 0.105, [0, -0.20, 0], materials.clothing, hip)
    const knee = pivot(`${name}-knee`, [0, -0.38, 0], hip, scene)
    const shin = capsule(`${name}-shin`, 0.38, 0.082, [0, -0.18, 0], materials.secondary, knee)
    const boot = capsule(`${name}-boot`, 0.22, 0.09, [0, -0.32, 0.055], materials.boots, knee)
    boot.scaling.z = 1.25
    const foot = box(`${name}-foot`, [0.17, 0.09, 0.26], [0, -0.36, 0.09], materials.boots, knee)
    return { hip, knee, thigh, shin, boot, foot }
  }

  const leftLeg = createLeg('a1-left-leg', -1)
  const rightLeg = createLeg('a1-right-leg', 1)

  if (shadowGenerator) {
    for (const mesh of meshes) shadowGenerator.addShadowCaster(mesh)
  }

  return {
    player,
    torso: torsoPivot,
    torsoMesh,
    chestPlate,
    tunic,
    belt,
    beltBuckle,
    head,
    headPivot,
    neck,
    hair,
    hood,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    leftShoulderArmor,
    rightShoulderArmor,
    materials,
    meshes,
  }
}
