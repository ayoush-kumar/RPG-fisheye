import { damp } from '../animationBlending.js'

export function playCrouch(character, deltaSeconds) {
  character.leftLeg.hip.rotation.x = damp(character.leftLeg.hip.rotation.x, -1.45, 18, deltaSeconds)
  character.rightLeg.hip.rotation.x = damp(character.rightLeg.hip.rotation.x, -1.45, 18, deltaSeconds)
  character.leftLeg.hip.rotation.z = damp(character.leftLeg.hip.rotation.z, -0.16, 16, deltaSeconds)
  character.rightLeg.hip.rotation.z = damp(character.rightLeg.hip.rotation.z, 0.16, 16, deltaSeconds)

  character.leftLeg.knee.rotation.x = damp(character.leftLeg.knee.rotation.x, 2.05, 18, deltaSeconds)
  character.rightLeg.knee.rotation.x = damp(character.rightLeg.knee.rotation.x, 2.05, 18, deltaSeconds)

  character.leftArm.shoulderPivot.rotation.x = damp(character.leftArm.shoulderPivot.rotation.x, -0.22, 16, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.x = damp(character.rightArm.shoulderPivot.rotation.x, -0.22, 16, deltaSeconds)
  character.leftArm.shoulderPivot.rotation.z = damp(character.leftArm.shoulderPivot.rotation.z, 0.34, 16, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.z = damp(character.rightArm.shoulderPivot.rotation.z, -0.34, 16, deltaSeconds)
  character.leftArm.shoulderPivot.rotation.y = damp(character.leftArm.shoulderPivot.rotation.y, -0.10, 16, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.y = damp(character.rightArm.shoulderPivot.rotation.y, 0.10, 16, deltaSeconds)

  character.leftArm.elbow.rotation.x = damp(character.leftArm.elbow.rotation.x, 1.18, 18, deltaSeconds)
  character.rightArm.elbow.rotation.x = damp(character.rightArm.elbow.rotation.x, 1.18, 18, deltaSeconds)
  character.leftArm.elbow.rotation.z = damp(character.leftArm.elbow.rotation.z, -0.18, 16, deltaSeconds)
  character.rightArm.elbow.rotation.z = damp(character.rightArm.elbow.rotation.z, 0.18, 16, deltaSeconds)
  character.leftArm.elbow.rotation.y = damp(character.leftArm.elbow.rotation.y, -0.12, 16, deltaSeconds)
  character.rightArm.elbow.rotation.y = damp(character.rightArm.elbow.rotation.y, 0.12, 16, deltaSeconds)

  character.torso.rotation.x = damp(character.torso.rotation.x, 0.28, 16, deltaSeconds)
  character.torso.rotation.z = damp(character.torso.rotation.z, 0, 16, deltaSeconds)
  character.torso.position.y = damp(character.torso.position.y, -0.42, 16, deltaSeconds)
  character.headPivot.position.y = damp(character.headPivot.position.y, 1.34, 16, deltaSeconds)
}

export function resetCrouch(character, deltaSeconds) {
  character.leftLeg.hip.rotation.x = damp(character.leftLeg.hip.rotation.x, 0, 14, deltaSeconds)
  character.rightLeg.hip.rotation.x = damp(character.rightLeg.hip.rotation.x, 0, 14, deltaSeconds)
  character.leftLeg.hip.rotation.z = damp(character.leftLeg.hip.rotation.z, 0, 14, deltaSeconds)
  character.rightLeg.hip.rotation.z = damp(character.rightLeg.hip.rotation.z, 0, 14, deltaSeconds)

  character.leftLeg.knee.rotation.x = damp(character.leftLeg.knee.rotation.x, 0, 14, deltaSeconds)
  character.rightLeg.knee.rotation.x = damp(character.rightLeg.knee.rotation.x, 0, 14, deltaSeconds)

  character.leftArm.shoulderPivot.rotation.x = damp(character.leftArm.shoulderPivot.rotation.x, 0, 14, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.x = damp(character.rightArm.shoulderPivot.rotation.x, 0, 14, deltaSeconds)
  character.leftArm.shoulderPivot.rotation.z = damp(character.leftArm.shoulderPivot.rotation.z, 0, 14, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.z = damp(character.rightArm.shoulderPivot.rotation.z, 0, 14, deltaSeconds)
  character.leftArm.shoulderPivot.rotation.y = damp(character.leftArm.shoulderPivot.rotation.y, 0, 14, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.y = damp(character.rightArm.shoulderPivot.rotation.y, 0, 14, deltaSeconds)

  character.leftArm.elbow.rotation.x = damp(character.leftArm.elbow.rotation.x, 0, 14, deltaSeconds)
  character.rightArm.elbow.rotation.x = damp(character.rightArm.elbow.rotation.x, 0, 14, deltaSeconds)
  character.leftArm.elbow.rotation.z = damp(character.leftArm.elbow.rotation.z, 0, 14, deltaSeconds)
  character.rightArm.elbow.rotation.z = damp(character.rightArm.elbow.rotation.z, 0, 14, deltaSeconds)
  character.leftArm.elbow.rotation.y = damp(character.leftArm.elbow.rotation.y, 0, 14, deltaSeconds)
  character.rightArm.elbow.rotation.y = damp(character.rightArm.elbow.rotation.y, 0, 14, deltaSeconds)

  character.torso.rotation.x = damp(character.torso.rotation.x, 0, 14, deltaSeconds)
  character.torso.rotation.z = damp(character.torso.rotation.z, 0, 14, deltaSeconds)
  character.torso.position.y = damp(character.torso.position.y, 0, 14, deltaSeconds)
  character.headPivot.position.y = damp(character.headPivot.position.y, 1.76, 14, deltaSeconds)
}

export function playCrouchWalk(character, animationTime, deltaSeconds) {
  playCrouch(character, deltaSeconds)

  const phase = Math.sin(animationTime * 3.2)
  character.leftLeg.hip.rotation.x = damp(character.leftLeg.hip.rotation.x, -1.20 + phase * 0.18, 13, deltaSeconds)
  character.rightLeg.hip.rotation.x = damp(character.rightLeg.hip.rotation.x, -1.20 - phase * 0.18, 13, deltaSeconds)
  character.leftLeg.knee.rotation.x = damp(character.leftLeg.knee.rotation.x, 1.65 + Math.max(0, -phase) * 0.28, 15, deltaSeconds)
  character.rightLeg.knee.rotation.x = damp(character.rightLeg.knee.rotation.x, 1.65 + Math.max(0, phase) * 0.28, 15, deltaSeconds)

  character.leftArm.shoulderPivot.rotation.x = damp(character.leftArm.shoulderPivot.rotation.x, -0.10 - phase * 0.10, 12, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.x = damp(character.rightArm.shoulderPivot.rotation.x, -0.10 + phase * 0.10, 12, deltaSeconds)
}
