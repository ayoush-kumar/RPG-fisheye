export function updateJumpPhysics({
  player,
  isJumping,
  jumpVelocity,
  jumpCount,
  deltaSeconds,
  createDoubleJumpCloud,
}) {
  if (!isJumping) {
    return { isJumping: false, jumpVelocity: 0, jumpCount: 0 }
  }

  player.position.y += jumpVelocity * deltaSeconds
  jumpVelocity -= 12.5 * deltaSeconds

  if (player.position.y <= 0) {
    player.position.y = 0
    return { isJumping: false, jumpVelocity: 0, jumpCount: 0 }
  }

  return { isJumping: true, jumpVelocity, jumpCount }
}

export function triggerJump({
  isJumping,
  jumpCount,
  createFirstJump,
  createDoubleJumpCloud,
}) {
  if (!isJumping) {
    createFirstJump()
    return { isJumping: true, jumpCount: 1 }
  }

  if (jumpCount < 2) {
    createDoubleJumpCloud()
    return { isJumping: true, jumpCount: 2 }
  }

  return { isJumping, jumpCount }
}
