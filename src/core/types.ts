export interface SymbolConfig {
  id: string;
  type: 'regular' | 'wild' | 'scatter';
  payout?: Record<string, number>;
}

export interface Payline {
  id: number;
  positions: [number, number][];
}

export interface WinLine {
  payline: number;
  symbol: string;
  count: number;
  positions: [number, number][];
}

export interface SpinResult {
  id: number;
  matrix: string[][];
  win: {
    amount: number;
    lines?: WinLine[];
    scatterCount?: number;
    bonusTriggered?: boolean;
  };
}

export interface GameConfig {
  rows: number;
  columns: number;
  bet: number;
  balance: number;
}

export interface GameData {
  gameConfig: GameConfig;
  symbols: SymbolConfig[];
  paylines: Payline[];
  spins: SpinResult[];
}

export type GameState = 'idle' | 'spinning' | 'showing_win';
