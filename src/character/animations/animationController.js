export class CharacterAnimationController {
  constructor() {
    this.currentState = 'IDLE'
    this.previousState = null
    this.jumpElapsed = 0
    this.landTime = 0
  }

  startJump() {
    this.jumpElapsed = 0
  }

  updateJumpState(deltaSeconds, isJumping, verticalVelocity) {
    if (isJumping) {
      this.jumpElapsed += deltaSeconds
    }

    if (this.landTime > 0) {
      this.landTime = Math.max(0, this.landTime - deltaSeconds)
    }
  }

  notifyLanded() {
    this.landTime = 0.18
  }

  update({
    deltaSeconds,
    isDodge,
    isJumping,
    jumpVerticalVelocity,
    isCrouching,
    isSneaking,
    isMoving,
    isRunning,
  }) {
    this.updateJumpState(deltaSeconds, isJumping, jumpVerticalVelocity)

    let nextState

    if (isDodge) {
      nextState = 'DODGE'
    } else if (this.landTime > 0) {
      nextState = 'LAND'
    } else if (isJumping) {
      if (this.jumpElapsed < 0.12) {
        nextState = 'JUMP_START'
      } else if (jumpVerticalVelocity > 0.35) {
        nextState = 'JUMP_LOOP'
      } else {
        nextState = 'FALL'
      }
    } else if (isCrouching) {
      nextState = isMoving ? 'CROUCH_WALK' : 'CROUCH_IDLE'
    } else if (isSneaking) {
      nextState = 'SNEAK'
    } else if (isMoving && isRunning) {
      nextState = 'RUN'
    } else if (isMoving) {
      nextState = 'WALK'
    } else {
      nextState = 'IDLE'
    }

    if (nextState !== this.currentState) {
      this.previousState = this.currentState
      this.currentState = nextState
    }

    return this.currentState
  }
}
