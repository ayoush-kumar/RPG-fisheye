import { damp } from '../animationBlending.js'

export function playWalk(character, animationTime, deltaSeconds) {
  const phase = Math.sin(animationTime * 7.5)
  const stride = 0.48

  character.leftLeg.hip.rotation.x = damp(character.leftLeg.hip.rotation.x, phase * stride, 14, deltaSeconds)
  character.rightLeg.hip.rotation.x = damp(character.rightLeg.hip.rotation.x, -phase * stride, 14, deltaSeconds)
  character.leftLeg.knee.rotation.x = damp(character.leftLeg.knee.rotation.x, Math.max(0, -phase) * 0.82, 14, deltaSeconds)
  character.rightLeg.knee.rotation.x = damp(character.rightLeg.knee.rotation.x, Math.max(0, phase) * 0.82, 14, deltaSeconds)

  character.leftArm.shoulderPivot.rotation.x = damp(character.leftArm.shoulderPivot.rotation.x, phase * stride * 0.72, 14, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.x = damp(character.rightArm.shoulderPivot.rotation.x, -phase * stride * 0.72, 14, deltaSeconds)
  character.leftArm.elbow.rotation.x = damp(character.leftArm.elbow.rotation.x, 0.12 + Math.max(0, phase) * 0.12, 14, deltaSeconds)
  character.rightArm.elbow.rotation.x = damp(character.rightArm.elbow.rotation.x, 0.12 + Math.max(0, -phase) * 0.12, 14, deltaSeconds)

  character.torso.rotation.z = damp(character.torso.rotation.z, -phase * 0.025, 14, deltaSeconds)
  character.torso.rotation.x = damp(character.torso.rotation.x, -0.04, 14, deltaSeconds)
  character.tunic.rotation.x = damp(character.tunic.rotation.x, -0.08, 10, deltaSeconds)
}
