import * as PIXI from 'pixi.js';

export class UIPanel extends PIXI.Container {
  private balanceLabel: PIXI.Text;
  private betLabel: PIXI.Text;
  private winLabel: PIXI.Text;
  private spinBtn: PIXI.Container;
  private spinBtnBg: PIXI.Graphics;
  private spinBtnText: PIXI.Text;
  private bonusLabel: PIXI.Text;

  onSpinClick: (() => void) | null = null;

  constructor(width: number) {
    super();

    const textStyle = (size: number): PIXI.TextStyle =>
      new PIXI.TextStyle({
        fontFamily: 'Arial Black, Arial',
        fontWeight: 'bold',
        fontSize: size,
        fill: 0xffffff,
        dropShadow: true,
        dropShadowColor: 0x000000,
        dropShadowDistance: 1,
      });

    this.balanceLabel = new PIXI.Text('BALANCE: 1000', textStyle(20));
    this.balanceLabel.x = 0;
    this.addChild(this.balanceLabel);

    this.betLabel = new PIXI.Text('BET: 1', textStyle(20));
    this.betLabel.x = width / 2 - this.betLabel.width / 2;
    this.addChild(this.betLabel);

    this.winLabel = new PIXI.Text('', textStyle(26));
    this.winLabel.style.fill = 0xffe066;
    this.winLabel.x = 0;
    this.winLabel.y = 40;
    this.addChild(this.winLabel);

    this.bonusLabel = new PIXI.Text('', textStyle(22));
    this.bonusLabel.style.fill = 0x00ffcc;
    this.bonusLabel.x = 0;
    this.bonusLabel.y = 72;
    this.addChild(this.bonusLabel);

    this.spinBtn = new PIXI.Container();
    this.spinBtnBg = new PIXI.Graphics();
    this.spinBtnText = new PIXI.Text('SPIN', new PIXI.TextStyle({
      fontFamily: 'Arial Black, Arial',
      fontWeight: 'bold',
      fontSize: 28,
      fill: 0xffffff,
    }));
    this.spinBtnText.anchor.set(0.5);

    this.spinBtn.addChild(this.spinBtnBg);
    this.spinBtn.addChild(this.spinBtnText);
    this.spinBtn.x = width - 150;
    this.spinBtn.y = 10;
    this.spinBtn.eventMode = 'static';
    this.spinBtn.cursor = 'pointer';
    this.spinBtn.on('pointerdown', () => this.onSpinClick?.());
    this.spinBtn.on('pointerover', () => this.drawBtn(0x5566ff));
    this.spinBtn.on('pointerout', () => this.drawBtn(0x2233cc));
    this.addChild(this.spinBtn);

    this.drawBtn(0x2233cc);
  }

  private drawBtn(color: number): void {
    this.spinBtnBg.clear();
    this.spinBtnBg.beginFill(color);
    this.spinBtnBg.drawRoundedRect(0, 0, 130, 50, 12);
    this.spinBtnBg.endFill();
    this.spinBtnText.x = 65;
    this.spinBtnText.y = 25;
  }

  setBalance(value: number): void {
    this.balanceLabel.text = `BALANCE: ${value}`;
  }

  setBet(value: number): void {
    this.betLabel.text = `BET: ${value}`;
  }

  showWin(amount: number): void {
    this.winLabel.text = amount > 0 ? `WIN: ${amount}` : '';
  }

  showBonus(triggered: boolean, scatterCount?: number): void {
    if (triggered && scatterCount) {
      this.bonusLabel.text = `BONUS! ${scatterCount}x SCATTER`;
    } else {
      this.bonusLabel.text = '';
    }
  }

  setSpinEnabled(enabled: boolean): void {
    this.spinBtn.eventMode = enabled ? 'static' : 'none';
    this.spinBtn.alpha = enabled ? 1 : 0.5;
    this.spinBtnBg.clear();
    this.drawBtn(enabled ? 0x2233cc : 0x555555);
  }
}
