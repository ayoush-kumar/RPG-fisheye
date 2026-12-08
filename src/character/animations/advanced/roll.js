import { damp } from '../animationBlending.js'

export function playDodge(character, deltaSeconds) {
  character.leftLeg.hip.rotation.x = damp(character.leftLeg.hip.rotation.x, -0.75, 18, deltaSeconds)
  character.rightLeg.hip.rotation.x = damp(character.rightLeg.hip.rotation.x, 0.55, 18, deltaSeconds)
  character.leftLeg.knee.rotation.x = damp(character.leftLeg.knee.rotation.x, 0.7, 18, deltaSeconds)
  character.rightLeg.knee.rotation.x = damp(character.rightLeg.knee.rotation.x, 0.3, 18, deltaSeconds)

  character.leftArm.shoulderPivot.rotation.x = damp(character.leftArm.shoulderPivot.rotation.x, 1.05, 18, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.x = damp(character.rightArm.shoulderPivot.rotation.x, 1.05, 18, deltaSeconds)

  character.torso.rotation.x = damp(character.torso.rotation.x, 0.22, 18, deltaSeconds)
  character.tunic.rotation.x = damp(character.tunic.rotation.x, 0.24, 18, deltaSeconds)
}
