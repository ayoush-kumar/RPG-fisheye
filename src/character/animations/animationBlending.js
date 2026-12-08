import { Scalar } from '@babylonjs/core'

export function damp(current, target, speed, deltaSeconds) {
  return Scalar.Lerp(current, target, 1 - Math.exp(-speed * deltaSeconds))
}
