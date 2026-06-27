import * as PIXI from 'pixi.js';

const SYMBOL_COLORS: Record<string, number> = {
  A: 0xe74c3c,
  B: 0x3498db,
  C: 0x2ecc71,
  D: 0xf39c12,
  WILD: 0x9b59b6,
  SCATTER: 0x1abc9c,
};

const SYMBOL_SIZE = 100;

export class SymbolView extends PIXI.Container {
  private bg: PIXI.Graphics;
  private label: PIXI.Text;
  private glowFilter: PIXI.Graphics | null = null;
  private _symbolId: string = '';

  constructor() {
    super();

    this.bg = new PIXI.Graphics();
    this.addChild(this.bg);

    this.label = new PIXI.Text('', {
      fontFamily: 'Arial Black, Arial',
      fontWeight: 'bold',
      fontSize: 32,
      fill: 0xffffff,
      dropShadow: true,
      dropShadowColor: 0x000000,
      dropShadowDistance: 2,
    });
    this.label.anchor.set(0.5);
    this.label.position.set(SYMBOL_SIZE / 2, SYMBOL_SIZE / 2);
    this.addChild(this.label);
  }

  setSymbol(id: string): void {
    this._symbolId = id;
    const color = SYMBOL_COLORS[id] ?? 0x888888;

    this.bg.clear();
    this.bg.lineStyle(2, 0x333355, 1);
    this.bg.beginFill(color, 0.85);
    this.bg.drawRoundedRect(4, 4, SYMBOL_SIZE - 8, SYMBOL_SIZE - 8, 12);
    this.bg.endFill();

    this.label.text = id === 'SCATTER' ? 'SC' : id;
    this.setHighlighted(false);
  }

  setHighlighted(on: boolean): void {
    this.bg.clear();
    const color = SYMBOL_COLORS[this._symbolId] ?? 0x888888;

    if (on) {
      this.bg.lineStyle(4, 0xffff00, 1);
      this.bg.beginFill(color, 1);
      this.bg.drawRoundedRect(2, 2, SYMBOL_SIZE - 4, SYMBOL_SIZE - 4, 12);
      this.bg.endFill();
    } else {
      this.bg.lineStyle(2, 0x333355, 1);
      this.bg.beginFill(color, 0.85);
      this.bg.drawRoundedRect(4, 4, SYMBOL_SIZE - 8, SYMBOL_SIZE - 8, 12);
      this.bg.endFill();
    }
  }

  static get size(): number {
    return SYMBOL_SIZE;
  }
}
