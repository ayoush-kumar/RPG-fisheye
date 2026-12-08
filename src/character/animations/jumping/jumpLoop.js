import { damp } from '../animationBlending.js'

export function playJump(character, deltaSeconds) {
  character.leftLeg.hip.rotation.x = damp(character.leftLeg.hip.rotation.x, -0.55, 16, deltaSeconds)
  character.rightLeg.hip.rotation.x = damp(character.rightLeg.hip.rotation.x, 0.42, 16, deltaSeconds)
  character.leftLeg.knee.rotation.x = damp(character.leftLeg.knee.rotation.x, 0.82, 16, deltaSeconds)
  character.rightLeg.knee.rotation.x = damp(character.rightLeg.knee.rotation.x, 0.68, 16, deltaSeconds)

  character.leftArm.shoulderPivot.rotation.x = damp(character.leftArm.shoulderPivot.rotation.x, -0.75, 16, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.x = damp(character.rightArm.shoulderPivot.rotation.x, -0.75, 16, deltaSeconds)
  character.leftArm.shoulderPivot.rotation.z = damp(character.leftArm.shoulderPivot.rotation.z, 0.20, 16, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.z = damp(character.rightArm.shoulderPivot.rotation.z, -0.20, 16, deltaSeconds)
  character.leftArm.shoulderPivot.rotation.y = damp(character.leftArm.shoulderPivot.rotation.y, -0.12, 16, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.y = damp(character.rightArm.shoulderPivot.rotation.y, 0.12, 16, deltaSeconds)

  character.leftArm.elbow.rotation.x = damp(character.leftArm.elbow.rotation.x, 0.75, 16, deltaSeconds)
  character.rightArm.elbow.rotation.x = damp(character.rightArm.elbow.rotation.x, 0.75, 16, deltaSeconds)
  character.leftArm.elbow.rotation.z = damp(character.leftArm.elbow.rotation.z, -0.10, 16, deltaSeconds)
  character.rightArm.elbow.rotation.z = damp(character.rightArm.elbow.rotation.z, 0.10, 16, deltaSeconds)
  character.leftArm.elbow.rotation.y = damp(character.leftArm.elbow.rotation.y, 0.18, 16, deltaSeconds)
  character.rightArm.elbow.rotation.y = damp(character.rightArm.elbow.rotation.y, -0.18, 16, deltaSeconds)

  character.torso.rotation.x = damp(character.torso.rotation.x, -0.10, 16, deltaSeconds)
  character.tunic.rotation.x = damp(character.tunic.rotation.x, 0.14, 12, deltaSeconds)
}
