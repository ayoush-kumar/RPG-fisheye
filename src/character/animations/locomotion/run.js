import { damp } from '../animationBlending.js'

export function playRun(character, animationTime, deltaSeconds) {
  const phase = Math.sin(animationTime * 12.5)
  const stride = 0.92

  character.leftLeg.hip.rotation.x = damp(character.leftLeg.hip.rotation.x, phase * stride, 17, deltaSeconds)
  character.rightLeg.hip.rotation.x = damp(character.rightLeg.hip.rotation.x, -phase * stride, 17, deltaSeconds)
  character.leftLeg.knee.rotation.x = damp(character.leftLeg.knee.rotation.x, 0.18 + Math.max(0, -phase) * 1.05, 17, deltaSeconds)
  character.rightLeg.knee.rotation.x = damp(character.rightLeg.knee.rotation.x, 0.18 + Math.max(0, phase) * 1.05, 17, deltaSeconds)

  character.leftArm.shoulderPivot.rotation.x = damp(character.leftArm.shoulderPivot.rotation.x, phase * 0.78, 17, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.x = damp(character.rightArm.shoulderPivot.rotation.x, -phase * 0.78, 17, deltaSeconds)
  character.leftArm.elbow.rotation.x = damp(character.leftArm.elbow.rotation.x, 0.85, 17, deltaSeconds)
  character.rightArm.elbow.rotation.x = damp(character.rightArm.elbow.rotation.x, 0.85, 17, deltaSeconds)

  character.torso.rotation.x = damp(character.torso.rotation.x, -0.26, 17, deltaSeconds)
  character.torso.rotation.z = damp(character.torso.rotation.z, -phase * 0.028, 17, deltaSeconds)
  character.tunic.rotation.x = damp(character.tunic.rotation.x, -0.28, 12, deltaSeconds)
}
