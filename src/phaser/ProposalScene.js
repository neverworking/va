import Phaser from 'phaser'

export default class ProposalScene extends Phaser.Scene {
  constructor(){ super({ key: 'ProposalScene' }) }
  init(data){ this.startX = data.px || 0; this.startY = data.py || 0 }
  create(){
    const W = this.scale.width; const H = this.scale.height
    this.add.rectangle(W/2, H/2, W, H, 0x0c1020)
    const gx = W/2; const gy = H - 120
    for (let i=0;i<24;i++){ this.add.circle(Phaser.Math.Between(gx-180,gx+180), Phaser.Math.Between(60,gy-40), 3, 0xffd6a5, 0.95) }

    this.bf = this.add.sprite(gx + 60, gy, 'bf').setScale(1.2)
    this.bf.anims.play('bf-idle')
    this.taylor = this.add.sprite(this.startX, this.startY, 'taylor').setScale(1.2)
    this.taylor.anims.play('taylor-walk-down')

    this.tweens.add({ targets: this.taylor, x: gx - 40, duration: 900, ease: 'Power2', onComplete: ()=>{
      this.taylor.anims.stop(); this.taylor.setFrame(0)
      this.tweens.add({ targets: this.bf, x: gx + 10, duration: 900, ease: 'Power2', onComplete: ()=>{
        this.bf.anims.play('bf-kneel')
        const ring = this.add.image(gx, gy - 40, 'ring').setScale(1.6)
        window.dispatchEvent(new CustomEvent('showProposalUI', { detail: { text: 'Will you marry me?' } }))
        tryStartMusic()
        window.addEventListener('proposalAccepted', ()=>{
          spawnConfetti(this, gx, gy - 40)
          stopMusic()
          this.time.delayedCall(900, ()=>{ window.dispatchEvent(new CustomEvent('showFinalMessage', { detail: { text: 'YES! 💍 Forever & Always' } })) })
        })
      } })
    } })
  }
}

let audioCtx = null; let osc = null; let gain = null; let musicTimer = null
function tryStartMusic(){
  try{
    if (audioCtx) return
    const AC = window.AudioContext || window.webkitAudioContext
    audioCtx = new AC()
    osc = audioCtx.createOscillator(); gain = audioCtx.createGain()
    osc.type = 'sine'; osc.frequency.setValueAtTime(220, audioCtx.currentTime)
    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime)
    osc.connect(gain); gain.connect(audioCtx.destination); osc.start()
    let on = true
    musicTimer = setInterval(()=>{
      const now = audioCtx.currentTime
      if (on){ gain.gain.cancelScheduledValues(now); gain.gain.setValueAtTime(0.0001, now); gain.gain.exponentialRampToValueAtTime(0.18, now + 0.05); gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7) }
      on = !on
    }, 900)
  }catch(e){ console.warn('Audio failed', e) }
}
function stopMusic(){ try{ if (musicTimer) clearInterval(musicTimer); if (osc) osc.stop(); if (audioCtx) audioCtx.close(); }catch(e){} audioCtx = null; osc = null; gain = null }

function spawnConfetti(scene, x, y){
  const particles = scene.add.particles('p')
  const emitter = particles.createEmitter({ x: x, y: y, speed: { min: -240, max: 240 }, angle: { min: 0, max: 360 }, lifespan: 1400, gravityY: 300, scale: { start: 1.6, end: 0.2 }, tint: [0xfcd34d,0xfb7185,0x60a5fa,0x34d399], quantity: 60 })
  scene.time.delayedCall(1800, ()=>{ particles.destroy() })
}
