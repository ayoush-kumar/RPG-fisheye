import {
  Color3,
  MeshBuilder,
  StandardMaterial,
  TransformNode,
} from '@babylonjs/core'

export const CHARACTER_COLORS = {
  armor: new Color3(0.14, 0.17, 0.20),
  armorSpecular: new Color3(0.55, 0.58, 0.62),
  fabric: new Color3(0.055, 0.065, 0.078),
  cloth: new Color3(0.22, 0.24, 0.27),
  skin: new Color3(0.72, 0.56, 0.44),
  boots: new Color3(0.05, 0.055, 0.065),
}

export function createCharacter(scene, shadowGenerator = null) {
  const player = new TransformNode('player', scene)

  const armorMaterial = new StandardMaterial('armor-material', scene)
  armorMaterial.diffuseColor = CHARACTER_COLORS.armor.clone()
  armorMaterial.specularColor = CHARACTER_COLORS.armorSpecular.clone()

  const darkFabricMaterial = new StandardMaterial('dark-fabric-material', scene)
  darkFabricMaterial.diffuseColor = CHARACTER_COLORS.fabric.clone()

  const clothMaterial = new StandardMaterial('cloth-material', scene)
  clothMaterial.diffuseColor = CHARACTER_COLORS.cloth.clone()
  clothMaterial.specularColor = new Color3(0.12, 0.12, 0.14)

  const skinMaterial = new StandardMaterial('skin-material', scene)
  skinMaterial.diffuseColor = CHARACTER_COLORS.skin.clone()

  const bootMaterial = new StandardMaterial('boot-material', scene)
  bootMaterial.diffuseColor = CHARACTER_COLORS.boots.clone()

  const torso = MeshBuilder.CreateCylinder('torso', {
    height: 0.82,
    diameterTop: 0.50,
    diameterBottom: 0.60,
    tessellation: 12,
  }, scene)
  torso.position.y = 1.20
  torso.scaling.z = 0.58
  torso.material = clothMaterial
  torso.parent = player

  const chestPlate = MeshBuilder.CreateBox('chest-plate', {
    width: 0.44,
    height: 0.50,
    depth: 0.08,
  }, scene)
  chestPlate.position.set(0, 1.25, 0.20)
  chestPlate.material = armorMaterial
  chestPlate.parent = player

  const belt = MeshBuilder.CreateCylinder('belt', {
    height: 0.10,
    diameter: 0.63,
    tessellation: 12,
  }, scene)
  belt.position.y = 0.88
  belt.scaling.z = 0.70
  belt.material = darkFabricMaterial
  belt.parent = player

  const head = MeshBuilder.CreateIcoSphere('head', {
    radius: 0.23,
    subdivisions: 2,
  }, scene)
  head.position.y = 1.82
  head.scaling.z = 0.86
  head.material = skinMaterial
  head.parent = player

  const hood = MeshBuilder.CreateCylinder('hood', {
    height: 0.20,
    diameterTop: 0.38,
    diameterBottom: 0.52,
    tessellation: 12,
  }, scene)
  hood.position.set(0, 1.94, -0.02)
  hood.scaling.z = 0.82
  hood.material = darkFabricMaterial
  hood.parent = player

  function createLeg(name, side) {
    const hip = new TransformNode(`${name}-hip`, scene)
    hip.position.set(side * 0.16, 0.82, 0)
    hip.parent = player

    const thigh = MeshBuilder.CreateCapsule(`${name}-thigh`, {
      radius: 0.075,
      height: 0.38,
      capSubdivisions: 5,
    }, scene)
    thigh.position.y = -0.19
    thigh.material = clothMaterial
    thigh.parent = hip

    const knee = new TransformNode(`${name}-knee`, scene)
    knee.position.y = -0.38
    knee.parent = hip

    const shin = MeshBuilder.CreateCapsule(`${name}-shin`, {
      radius: 0.068,
      height: 0.36,
      capSubdivisions: 5,
    }, scene)
    shin.position.y = -0.18
    shin.material = bootMaterial
    shin.parent = knee

    const foot = MeshBuilder.CreateBox(`${name}-foot`, {
      width: 0.16,
      height: 0.10,
      depth: 0.30,
    }, scene)
    foot.position.set(0, -0.36, 0.07)
    foot.material = bootMaterial
    foot.parent = knee

    return { hip, knee, thigh, shin, foot }
  }

  function createArm(name, side) {
    const shoulderPivot = new TransformNode(`${name}-shoulder`, scene)
    shoulderPivot.position.set(side * 0.34, 1.48, 0)
    shoulderPivot.parent = player

    const upperArm = MeshBuilder.CreateCapsule(`${name}-upper-arm`, {
      radius: 0.065,
      height: 0.38,
      capSubdivisions: 5,
    }, scene)
    upperArm.position.y = -0.19
    upperArm.material = clothMaterial
    upperArm.parent = shoulderPivot

    const elbow = new TransformNode(`${name}-elbow`, scene)
    elbow.position.y = -0.38
    elbow.parent = shoulderPivot

    const forearm = MeshBuilder.CreateCapsule(`${name}-forearm`, {
      radius: 0.058,
      height: 0.34,
      capSubdivisions: 5,
    }, scene)
    forearm.position.y = -0.17
    forearm.material = armorMaterial
    forearm.parent = elbow

    const hand = MeshBuilder.CreateIcoSphere(`${name}-hand`, {
      radius: 0.075,
      subdivisions: 1,
    }, scene)
    hand.position.y = -0.34
    hand.material = skinMaterial
    hand.parent = elbow

    return { shoulderPivot, elbow, upperArm, forearm, hand }
  }

  const leftLeg = createLeg('left-leg', -1)
  const rightLeg = createLeg('right-leg', 1)
  const leftArm = createArm('left-arm', -1)
  const rightArm = createArm('right-arm', 1)

  const tunic = MeshBuilder.CreateCylinder('tunic', {
    height: 0.58,
    diameterTop: 0.54,
    diameterBottom: 0.72,
    tessellation: 12,
  }, scene)
  tunic.position.set(0, 0.94, -0.04)
  tunic.scaling.z = 0.62
  tunic.material = darkFabricMaterial
  tunic.parent = player

  if (shadowGenerator) {
    shadowGenerator.addShadowCaster(torso)
    shadowGenerator.addShadowCaster(chestPlate)
    shadowGenerator.addShadowCaster(head)
    shadowGenerator.addShadowCaster(tunic)
  }

  return {
    player,
    torso,
    chestPlate,
    belt,
    head,
    hood,
    tunic,
    leftLeg,
    rightLeg,
    leftArm,
    rightArm,
    materials: {
      armorMaterial,
      darkFabricMaterial,
      clothMaterial,
      skinMaterial,
      bootMaterial,
    },
  }
}
