import type { GameData, SpinResult, GameState } from './types';

export class GameEngine {
  private data: GameData;
  private currentSpinIndex = 0;
  private balance: number;
  private state: GameState = 'idle';

  constructor(data: GameData) {
    this.data = data;
    this.balance = data.gameConfig.balance;
  }

  get currentState(): GameState {
    return this.state;
  }

  get currentBalance(): number {
    return this.balance;
  }

  get bet(): number {
    return this.data.gameConfig.bet;
  }

  get rows(): number {
    return this.data.gameConfig.rows;
  }

  get columns(): number {
    return this.data.gameConfig.columns;
  }

  canSpin(): boolean {
    return this.state === 'idle' && this.balance >= this.bet;
  }

  spin(): SpinResult {
    if (!this.canSpin()) throw new Error('Cannot spin now');

    this.state = 'spinning';
    this.balance -= this.bet;

    const result = this.data.spins[this.currentSpinIndex];
    this.currentSpinIndex = (this.currentSpinIndex + 1) % this.data.spins.length;

    return result;
  }

  applyWin(amount: number): void {
    this.balance += amount;
    this.state = amount > 0 ? 'showing_win' : 'idle';
  }

  finishShowingWin(): void {
    this.state = 'idle';
  }

  getWinningPositions(result: SpinResult): Set<string> {
    const positions = new Set<string>();

    if (result.win.lines) {
      for (const line of result.win.lines) {
        for (const [col, row] of line.positions) {
          positions.add(`${col},${row}`);
        }
      }
    }

    if (result.win.scatterCount && result.win.amount > 0) {
      for (let row = 0; row < this.rows; row++) {
        for (let col = 0; col < this.columns; col++) {
          if (result.matrix[row][col] === 'SCATTER') {
            positions.add(`${col},${row}`);
          }
        }
      }
    }

    return positions;
  }
}
