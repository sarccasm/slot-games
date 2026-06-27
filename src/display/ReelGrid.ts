import * as PIXI from 'pixi.js';
import { SymbolView } from './SymbolView';

const GAP = 8;
const CELL = SymbolView.size;

export class ReelGrid extends PIXI.Container {
  private cells: SymbolView[][] = [];
  private readonly rows: number;
  private readonly cols: number;
  private spinTicker: PIXI.Ticker | null = null;

  constructor(rows: number, cols: number) {
    super();
    this.rows = rows;
    this.cols = cols;
    this.build();
  }

  private build(): void {
    const totalW = this.cols * (CELL + GAP) - GAP;
    const totalH = this.rows * (CELL + GAP) - GAP;
    const panel = new PIXI.Graphics();
    panel.beginFill(0x0d0d2b);
    panel.drawRoundedRect(-GAP * 2, -GAP * 2, totalW + GAP * 4, totalH + GAP * 4, 16);
    panel.endFill();
    panel.lineStyle(3, 0x3344aa, 0.8);
    panel.drawRoundedRect(-GAP * 2, -GAP * 2, totalW + GAP * 4, totalH + GAP * 4, 16);
    this.addChild(panel);

    for (let row = 0; row < this.rows; row++) {
      this.cells[row] = [];
      for (let col = 0; col < this.cols; col++) {
        const sym = new SymbolView();
        sym.x = col * (CELL + GAP);
        sym.y = row * (CELL + GAP);
        this.cells[row][col] = sym;
        this.addChild(sym);
      }
    }
  }

  setMatrix(matrix: string[][]): void {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        this.cells[row][col].setSymbol(matrix[row][col]);
      }
    }
  }

  clearHighlights(): void {
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        this.cells[row][col].setHighlighted(false);
      }
    }
  }

  highlightPositions(positions: Set<string>): void {
    for (const key of positions) {
      const [col, row] = key.split(',').map(Number);
      if (this.cells[row]?.[col]) {
        this.cells[row][col].setHighlighted(true);
      }
    }
  }

  playSpinAnimation(matrix: string[][], onDone: () => void): void {
    const FRAMES = 20;
    let frame = 0;
    const allSymbols = ['A', 'B', 'C', 'D', 'WILD', 'SCATTER'];
    const ticker = new PIXI.Ticker();

    ticker.add(() => {
      frame++;
      for (let row = 0; row < this.rows; row++) {
        for (let col = 0; col < this.cols; col++) {
          const rand = allSymbols[Math.floor(Math.random() * allSymbols.length)];
          this.cells[row][col].setSymbol(rand);
        }
      }

      if (frame >= FRAMES) {
        ticker.destroy();
        this.setMatrix(matrix);
        onDone();
      }
    });

    ticker.start();
    this.spinTicker = ticker;
  }

  get gridWidth(): number {
    return this.cols * (CELL + GAP) - GAP;
  }

  get gridHeight(): number {
    return this.rows * (CELL + GAP) - GAP;
  }
}
