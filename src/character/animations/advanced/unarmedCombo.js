import { damp } from '../animationBlending.js'

export function playUnarmedPunch(character, punchProgress, deltaSeconds) {
  const reach = Math.sin(Math.min(punchProgress * Math.PI, Math.PI))

  character.leftArm.shoulderPivot.rotation.x = damp(character.leftArm.shoulderPivot.rotation.x, -reach * 1.05, 20, deltaSeconds)
  character.leftArm.shoulderPivot.rotation.z = damp(character.leftArm.shoulderPivot.rotation.z, -0.12 - reach * 0.18, 20, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.x = damp(character.rightArm.shoulderPivot.rotation.x, -reach * 1.05, 20, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.z = damp(character.rightArm.shoulderPivot.rotation.z, 0.12 + reach * 0.18, 20, deltaSeconds)

  character.leftArm.elbow.rotation.x = damp(character.leftArm.elbow.rotation.x, reach * 0.95, 20, deltaSeconds)
  character.rightArm.elbow.rotation.x = damp(character.rightArm.elbow.rotation.x, reach * 0.95, 20, deltaSeconds)

  character.torso.rotation.y = damp(character.torso.rotation.y, reach * 0.12, 14, deltaSeconds)
  character.torso.rotation.x = damp(character.torso.rotation.x, -reach * 0.08, 14, deltaSeconds)
}

export function resetUnarmedPunch(character, deltaSeconds) {
  character.leftArm.shoulderPivot.rotation.x = damp(character.leftArm.shoulderPivot.rotation.x, 0, 18, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.x = damp(character.rightArm.shoulderPivot.rotation.x, 0, 18, deltaSeconds)
  character.leftArm.shoulderPivot.rotation.z = damp(character.leftArm.shoulderPivot.rotation.z, 0, 18, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.z = damp(character.rightArm.shoulderPivot.rotation.z, 0, 18, deltaSeconds)
  character.leftArm.elbow.rotation.x = damp(character.leftArm.elbow.rotation.x, 0, 18, deltaSeconds)
  character.rightArm.elbow.rotation.x = damp(character.rightArm.elbow.rotation.x, 0, 18, deltaSeconds)
  character.torso.rotation.y = damp(character.torso.rotation.y, 0, 14, deltaSeconds)
  character.torso.rotation.x = damp(character.torso.rotation.x, 0, 14, deltaSeconds)
}
