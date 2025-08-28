import Phaser from 'phaser'

export default class BootScene extends Phaser.Scene {
  constructor(){ super({ key: 'BootScene' }) }
  preload(){
    this.load.spritesheet('taylor', 'assets/taylor_cartoon.png', { frameWidth: 48, frameHeight: 72 });
    this.load.spritesheet('bf', 'assets/bf_cartoon.png', { frameWidth: 48, frameHeight: 72 });
    this.load.image('ring', 'assets/ring_cartoon.png');
    this.load.image('p', 'assets/p.png');
  }
  create(){
    this.anims.create({ key: 'taylor-walk-down', frames: this.anims.generateFrameNumbers('taylor', { start: 0, end: 2 }), frameRate: 8, repeat: -1 });
    this.anims.create({ key: 'taylor-walk-left', frames: this.anims.generateFrameNumbers('taylor', { start: 3, end: 5 }), frameRate: 8, repeat: -1 });
    this.anims.create({ key: 'taylor-walk-right', frames: this.anims.generateFrameNumbers('taylor', { start: 6, end: 8 }), frameRate: 8, repeat: -1 });
    this.anims.create({ key: 'taylor-walk-up', frames: this.anims.generateFrameNumbers('taylor', { start: 9, end: 11 }), frameRate: 8, repeat: -1 });

    this.anims.create({ key: 'taylor-idle-down', frames: [ { key: 'taylor', frame: 0 } ], frameRate: 1 });
    this.anims.create({ key: 'taylor-idle-left', frames: [ { key: 'taylor', frame: 3 } ], frameRate: 1 });
    this.anims.create({ key: 'taylor-idle-right', frames: [ { key: 'taylor', frame: 6 } ], frameRate: 1 });
    this.anims.create({ key: 'taylor-idle-up', frames: [ { key: 'taylor', frame: 9 } ], frameRate: 1 });

    this.anims.create({ key: 'bf-idle', frames: this.anims.generateFrameNumbers('bf', { start: 0, end: 2 }), frameRate: 4, repeat: -1 });
    this.anims.create({ key: 'bf-kneel', frames: [ { key: 'bf', frame: 1 } ], frameRate: 1 });

    this.scene.start('StartScene')
  }
}
