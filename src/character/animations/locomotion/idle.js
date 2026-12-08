import { damp } from '../animationBlending.js'

export function playIdle(character, animationTime, deltaSeconds) {
  const idle = Math.sin(animationTime * 1.5)

  character.leftLeg.hip.rotation.x = damp(character.leftLeg.hip.rotation.x, idle * 0.015, 8, deltaSeconds)
  character.rightLeg.hip.rotation.x = damp(character.rightLeg.hip.rotation.x, -idle * 0.015, 8, deltaSeconds)
  character.leftLeg.knee.rotation.x = damp(character.leftLeg.knee.rotation.x, idle * 0.01, 8, deltaSeconds)
  character.rightLeg.knee.rotation.x = damp(character.rightLeg.knee.rotation.x, -idle * 0.01, 8, deltaSeconds)

  character.leftArm.shoulderPivot.rotation.x = damp(character.leftArm.shoulderPivot.rotation.x, idle * 0.025, 8, deltaSeconds)
  character.rightArm.shoulderPivot.rotation.x = damp(character.rightArm.shoulderPivot.rotation.x, -idle * 0.025, 8, deltaSeconds)

  character.torso.rotation.z = damp(character.torso.rotation.z, idle * 0.006, 8, deltaSeconds)
  character.head.position.y = damp(character.head.position.y, 0.08 + idle * 0.006, 8, deltaSeconds)
}
