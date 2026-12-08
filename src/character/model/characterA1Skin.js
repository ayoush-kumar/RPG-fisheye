import {
  Color3,
  MeshBuilder,
  StandardMaterial,
  TransformNode,
} from '@babylonjs/core'

function createSkinMaterial(scene) {
  const material = new StandardMaterial('CharA1-skin-material', scene)
  material.diffuseColor = Color3.FromHexString('#B98563')
  material.specularColor = new Color3(0.10, 0.10, 0.10)
  return material
}

function createPivot(name, position, parent, scene) {
  const pivot = new TransformNode(name, scene)
  pivot.position.set(...position)
  pivot.parent = parent
  return pivot
}

export function createCharacterA1Skin(scene, shadowGenerator = null) {
  const player = new TransformNode('player-CharA1', scene)
  const skin = createSkinMaterial(scene)
  const meshes = []

  const register = (mesh, parent = player) => {
    mesh.parent = parent
    mesh.material = skin
    meshes.push(mesh)
    return mesh
  }

  const sphere = (name, diameter, position, material, parent = player) => {
    const mesh = MeshBuilder.CreateSphere(name, { diameter, segments: 16 }, scene)
    mesh.position.set(...position)
    mesh.material = material
    return register(mesh, parent)
  }

  const capsule = (name, height, radius, position, parent = player) => {
    const mesh = MeshBuilder.CreateCapsule(name, {
      height,
      radius,
      tessellation: 12,
      subdivisions: 4,
    }, scene)
    mesh.position.set(...position)
    return register(mesh, parent)
  }

  const torsoPivot = createPivot('a1-torso-pivot', [0, 1.12, 0], player, scene)
  const torso = capsule('a1-torso', 0.68, 0.27, [0, 0.14, 0], torsoPivot)
  torso.scaling.z = 0.86

  const pelvis = MeshBuilder.CreateSphere('a1-pelvis', { diameter: 0.48, segments: 16 }, scene)
  pelvis.position.set(0, 0.78, 0)
  pelvis.scaling.set(1.10, 0.58, 0.82)
  pelvis.material = skin
  register(pelvis)

  const neck = capsule('a1-neck', 0.22, 0.095, [0, 1.64, 0])
  neck.scaling.z = 0.88
  neck.parent = torsoPivot

  const headPivot = createPivot('a1-head-pivot', [0, 1.76, 0], torsoPivot, scene)

  const head = sphere('a1-head', 0.38, [0, 0.08, 0], skin, headPivot)
  head.scaling.set(0.88, 1.18, 0.92)

  const jaw = MeshBuilder.CreateBox('a1-jaw', {
    width: 0.22,
    height: 0.16,
    depth: 0.20,
  }, scene)
  jaw.position.set(0, -0.03, 0.015)
  register(jaw, headPivot)

  const nose = MeshBuilder.CreateSphere('a1-nose', {
    diameter: 0.075,
    segments: 12,
  }, scene)
  nose.position.set(0, 0.08, 0.19)
  nose.scaling.set(0.68, 0.82, 1.20)
  nose.material = skin
  register(nose, headPivot)

  const leftEar = sphere('a1-left-ear', 0.09, [-0.17, 0.10, 0], skin, headPivot)
  const rightEar = sphere('a1-right-ear', 0.09, [0.17, 0.10, 0], skin, headPivot)
  leftEar.scaling.set(0.55, 1.15, 0.45)
  rightEar.scaling.set(0.55, 1.15, 0.45)

  function createArm(name, side) {
    const shoulder = createPivot(`${name}-shoulder`, [side * 0.31, 0.43, 0], torsoPivot, scene)
    const shoulderJoint = sphere(`${name}-shoulder-joint`, 0.14, [0, 0, 0], skin, shoulder)

    const upperArm = capsule(`${name}-upper-arm`, 0.38, 0.072, [0, -0.18, 0], shoulder)
    const elbow = createPivot(`${name}-elbow`, [0, -0.35, 0], shoulder, scene)
    const elbowJoint = sphere(`${name}-elbow-joint`, 0.13, [0, 0, 0], skin, elbow)

    const forearm = capsule(`${name}-forearm`, 0.32, 0.060, [0, -0.15, 0], elbow)
    const handPivot = createPivot(`${name}-hand-pivot`, [0, -0.30, 0], elbow, scene)
    const hand = sphere(`${name}-hand`, 0.11, [0, -0.012, 0.020], skin, handPivot)

    return {
      shoulder,
      shoulderPivot: shoulder,
      elbow,
      handPivot,
      shoulderJoint,
      elbowJoint,
      upperArm,
      forearm,
      hand,
    }
  }

  function createLeg(name, side) {
    const hip = createPivot(`${name}-hip`, [side * 0.15, 0.75, 0], player, scene)

    const thighJoint = sphere(`${name}-thigh-joint`, 0.20, [0, 0, 0], skin, hip)
    const thigh = capsule(`${name}-thigh`, 0.40, 0.115, [0, -0.20, 0], hip)

    const knee = createPivot(`${name}-knee`, [0, -0.38, 0], hip, scene)
    const kneeJoint = sphere(`${name}-knee-joint`, 0.16, [0, 0, 0], skin, knee)

    const shin = capsule(`${name}-shin`, 0.40, 0.092, [0, -0.19, 0], knee)

    const foot = MeshBuilder.CreateBox(`${name}-foot`, {
      width: 0.19,
      height: 0.12,
      depth: 0.32,
    }, scene)
    foot.position.set(0, -0.39, 0.11)
    register(foot, knee)

    return {
      hip,
      knee,
      thighJoint,
      thigh,
      kneeJoint,
      shin,
      foot,
    }
  }

  const leftArm = createArm('a1-left-arm', -1)
  const rightArm = createArm('a1-right-arm', 1)
  const leftLeg = createLeg('a1-left-leg', -1)
  const rightLeg = createLeg('a1-right-leg', 1)

  if (shadowGenerator) {
    for (const mesh of meshes) shadowGenerator.addShadowCaster(mesh)
  }

  return {
    player,
    torso: torsoPivot,
    torsoMesh: torso,
    chestPlate: null,
    tunic: torso,
    belt: null,
    head,
    headPivot,
    neck,
    hair: null,
    hood: null,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    leftShoulderArmor: null,
    rightShoulderArmor: null,
    materials: { skin },
    meshes,
  }
}
