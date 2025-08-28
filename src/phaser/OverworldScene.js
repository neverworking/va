import Phaser from 'phaser'

export default class OverworldScene extends Phaser.Scene {
  constructor(){ super({ key: 'OverworldScene' }) }
  create(){
    const W = this.scale.width; const H = this.scale.height
    this.add.rectangle(W/2, H/2, W, H, 0x1e1b3a)
    for (let i=0;i<60;i++){ this.add.circle(Phaser.Math.Between(0,W), Phaser.Math.Between(0,H - 160), 1, 0xffffff, 0.06) }
    this.add.rectangle(W/2, H - 60, W, 120, 0x071028)

    this.positions = [120,260,400,540,680,820]
    for (let i=0;i<this.positions.length;i++){ const x = this.positions[i]; this.add.rectangle(x, H - 86, 120, 64, i === 0 ? 0x38b6ff : 0x223344); this.add.circle(x - 28, H - 94, 6, 0xffc0cb); this.add.circle(x + 28, H - 94, 6, 0xffc0cb); }

    this.player = this.physics.add.sprite(this.positions[0], H - 110, 'taylor')
    this.player.setCollideWorldBounds(true)
    this.player.setScale(1.2)
    this.player.body.setSize(30,48)

    this.cameras.main.setBounds(0,0,W,H)
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12)
    this.cursors = this.input.keyboard.createCursorKeys()
    this.wasd = this.input.keyboard.addKeys('W,A,S,D')
    const lastX = this.positions[this.positions.length -1]
    this.proposalZone = new Phaser.Geom.Rectangle(lastX - 40, H - 140, 80, 120)
    this.proposed = false
    this.lastDir = 'down'
    this.add.text(12,12, 'Move Taylor to the glowing garden to trigger the proposal', { font: '12px monospace', fill: '#dbeafe' })
  }

  update(){
    const speed = 160; const p = this.player
    p.body.setVelocity(0)
    let moving = false
    if (this.cursors.left.isDown || this.wasd.A.isDown){ p.body.setVelocityX(-speed); this.lastDir = 'left'; moving = true; this.player.anims.play('taylor-walk-left', true) }
    else if (this.cursors.right.isDown || this.wasd.D.isDown){ p.body.setVelocityX(speed); this.lastDir = 'right'; moving = true; this.player.anims.play('taylor-walk-right', true) }
    if (this.cursors.up.isDown || this.wasd.W.isDown){ p.body.setVelocityY(-speed); this.lastDir = 'up'; moving = true; this.player.anims.play('taylor-walk-up', true) }
    else if (this.cursors.down.isDown || this.wasd.S.isDown){ p.body.setVelocityY(speed); this.lastDir = 'down'; moving = true; this.player.anims.play('taylor-walk-down', true) }

    if (!moving){ p.anims.stop(); if (this.lastDir === 'left') p.setFrame(3); else if (this.lastDir === 'right') p.setFrame(6); else if (this.lastDir === 'up') p.setFrame(9); else p.setFrame(0) }

    p.body.velocity.x *= 0.98; p.body.velocity.y *= 0.98

    if (!this.proposed){ const inside = Phaser.Geom.Rectangle.Contains(this.proposalZone, p.x, p.y); if (inside){ this.proposed = true; this.time.delayedCall(250, ()=>{ this.scene.start('ProposalScene', { px: p.x, py: p.y }) }) } }
  }
}
