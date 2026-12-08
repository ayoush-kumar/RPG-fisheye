export class CharacterActionController {
  constructor(characterPreset = 'CharA0') {
    this.characterPreset = characterPreset
    this.actionTime = 0
    this.isActive = false
  }

  setCharacter(preset) {
    this.characterPreset = preset
  }

  trigger() {
    if (this.isActive) return false

    this.actionTime = 0
    this.isActive = true
    return this.characterPreset === 'WEAPON' ? 'WEAPON_ACTION' : 'PUNCH'
  }

  update(deltaSeconds) {
    if (!this.isActive) return null

    this.actionTime = Math.min(this.actionTime + Math.min(deltaSeconds, 0.05), 0.36)

    if (this.actionTime >= 0.36) {
      this.isActive = false
      this.actionTime = 0
      return null
    }

    return {
      name: 'PUNCH',
      progress: this.actionTime / 0.36,
    }
  }
}
