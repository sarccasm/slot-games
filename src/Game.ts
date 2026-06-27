import * as PIXI from 'pixi.js';
import { GameEngine } from './core/GameEngine';
import { ReelGrid } from './display/ReelGrid';
import { UIPanel } from './display/UIPanel';
import { gameData } from './data/gameData';

const WIN_DISPLAY_MS = 2000;

export class Game {
  private app: PIXI.Application;
  private engine: GameEngine;
  private grid: ReelGrid;
  private ui: UIPanel;

  constructor() {
    this.app = new PIXI.Application({
      width: 800,
      height: 600,
      backgroundColor: 0x0a0a1a,
      antialias: true,
    });

    document.body.appendChild(this.app.view as HTMLCanvasElement);

    this.engine = new GameEngine(gameData);

    const { rows, columns } = gameData.gameConfig;
    this.grid = new ReelGrid(rows, columns);
    this.ui = new UIPanel(this.app.screen.width);

    this.layout();
    this.setupInitialState();

    this.ui.onSpinClick = () => this.spin();
  }

  private layout(): void {
    const gridW = this.grid.gridWidth;
    const gridH = this.grid.gridHeight;
    this.grid.x = (this.app.screen.width - gridW) / 2;
    this.grid.y = (this.app.screen.height - gridH) / 2 - 40;

    this.ui.x = 20;
    this.ui.y = this.grid.y + gridH + 24;

    this.app.stage.addChild(this.grid);
    this.app.stage.addChild(this.ui);
  }

  private setupInitialState(): void {
    const firstSpin = gameData.spins[0];
    this.grid.setMatrix(firstSpin.matrix);
    this.ui.setBalance(this.engine.currentBalance);
    this.ui.setBet(this.engine.bet);
    this.ui.showWin(0);
  }

  private spin(): void {
    if (!this.engine.canSpin()) return;

    this.ui.setSpinEnabled(false);
    this.ui.showWin(0);
    this.ui.showBonus(false);
    this.grid.clearHighlights();

    const result = this.engine.spin();
    this.ui.setBalance(this.engine.currentBalance);

    this.grid.playSpinAnimation(result.matrix, () => {
      this.engine.applyWin(result.win.amount);
      this.ui.setBalance(this.engine.currentBalance);
      this.ui.showWin(result.win.amount);

      if (result.win.bonusTriggered) {
        this.ui.showBonus(true, result.win.scatterCount);
      }

      if (result.win.amount > 0) {
        const positions = this.engine.getWinningPositions(result);
        this.grid.highlightPositions(positions);

        setTimeout(() => {
          this.grid.clearHighlights();
          this.engine.finishShowingWin();
          this.ui.setSpinEnabled(true);
        }, WIN_DISPLAY_MS);
      } else {
        this.ui.setSpinEnabled(true);
      }
    });
  }
}
