import Phaser from 'phaser';

import iconsLib from '@/assets/images/microsoft-fabric-architecture-icons.excalidrawlib';
import logoUrl from '@/assets/images/logo.jpg';
import { renderIcon, type ExcalidrawElement } from '@/game/iconRenderer';
import { ENEMY_ICONS, ICON_SIZE } from '@/game/config';

type RoundRectCtx = CanvasRenderingContext2D & {
  roundRect(x: number, y: number, w: number, h: number, r: number): void;
};

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'Boot' });
  }

  preload() {
    this.load.image('logo', logoUrl);
  }

  create() {
    this.createPlayerTexture();
    this.createBulletTextures();
    this.createEnemyTextures();
    this.scene.start('Menu');
  }

  private createPlayerTexture() {
    const w = 44, h = 52;
    const g = this.add.graphics();
    // body
    g.fillStyle(0x1177ff);
    g.fillTriangle(w / 2, 0, 2, h - 12, w - 2, h - 12);
    // cockpit
    g.fillStyle(0xaaddff);
    g.fillTriangle(w / 2, 10, w / 2 - 7, 30, w / 2 + 7, 30);
    // wings
    g.fillStyle(0x0055cc);
    g.fillTriangle(0, h - 12, 8, h - 12, w / 2, 20);
    g.fillTriangle(w, h - 12, w - 8, h - 12, w / 2, 20);
    // exhausts
    g.fillStyle(0xff7700);
    g.fillRect(8, h - 12, 10, 12);
    g.fillRect(w - 18, h - 12, 10, 12);
    g.generateTexture('player', w, h);
    g.destroy();
  }

  private createBulletTextures() {
    const g = this.add.graphics();
    // player bullet (cyan)
    g.fillStyle(0x00ffff);
    g.fillRect(1, 0, 3, 12);
    g.fillStyle(0xffffff);
    g.fillRect(2, 0, 1, 3);
    g.generateTexture('bullet-player', 5, 12);
    g.clear();
    // enemy bullet (orange-red)
    g.fillStyle(0xff3300);
    g.fillRect(1, 0, 3, 12);
    g.fillStyle(0xffaa00);
    g.fillRect(2, 9, 1, 3);
    g.generateTexture('bullet-enemy', 5, 12);
    g.destroy();
  }

  private createEnemyTextures() {
    const iconsByName = new Map<string, ExcalidrawElement[]>();
    for (const item of iconsLib.libraryItems) {
      if (item.name) {
        iconsByName.set(item.name, item.elements as ExcalidrawElement[]);
      }
    }

    const full = ICON_SIZE + 10;

    for (const { name } of ENEMY_ICONS) {
      const elements = iconsByName.get(name);
      if (!elements) continue;

      const canvas = document.createElement('canvas');
      canvas.width = full;
      canvas.height = full;
      const ctx = canvas.getContext('2d')!;

      // dark background with rounded border
      ctx.fillStyle = 'rgba(5, 15, 45, 0.88)';
      this.roundRect(ctx, 0, 0, full, full, 8, true);
      ctx.strokeStyle = '#1a3a7a';
      ctx.lineWidth = 1.5;
      this.roundRect(ctx, 1, 1, full - 2, full - 2, 7, false);

      // icon centered
      const iconCanvas = renderIcon(elements, ICON_SIZE);
      ctx.drawImage(iconCanvas, 5, 5);

      this.textures.addCanvas(name, canvas);
    }
  }

  private roundRect(
    ctx: CanvasRenderingContext2D,
    x: number, y: number, w: number, h: number, r: number,
    fill: boolean,
  ) {
    const rc = ctx as RoundRectCtx;
    rc.beginPath();
    if ('roundRect' in ctx) {
      rc.roundRect(x, y, w, h, r);
    } else {
      rc.rect(x, y, w, h);
    }
    if (fill) rc.fill(); else rc.stroke();
  }
}
