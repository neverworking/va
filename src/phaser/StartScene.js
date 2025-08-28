import Phaser from 'phaser'

export default class StartScene extends Phaser.Scene {
  constructor(){ super({ key: 'StartScene' }) }
  create(){
    const { width, height } = this.scale
    this.add.rectangle(width/2, height/2, width, height, 0x0b1020)
    this.add.text(width/2, height/2 - 40, 'Press ENTER to Walk to Recreate Something!', { font: '20px monospace', fill: '#ffffff' }).setOrigin(0.5)
    this.add.text(width/2, height/2 + 10, 'Use Arrow keys or WASD to move in the world.', { font: '14px monospace', fill: '#cbd5e1' }).setOrigin(0.5)
    this.input.keyboard.on('keydown-ENTER', ()=>{ this.scene.start('OverworldScene') })
    this.input.on('pointerdown', ()=>{ this.scene.start('OverworldScene') })
  }
}
