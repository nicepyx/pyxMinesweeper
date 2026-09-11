import { _decorator, Button, Component, Label } from "cc";
import { MineGameState } from "../../game/minesweeper/model/MineGameState";
const { ccclass, property } = _decorator;

/** HUD 上的重新开始按钮被点击时，通知 MineGameScreen 的回调。 */
export type MineGameRestartHandler = () => void;

/**
 * 扫雷对局顶部 HUD。
 * 它只显示剩余旗帜、计时与对局状态，并将重开按钮点击上报给 MineGameScreen；
 * 不直接持有 MineGameController，也不处理扫雷规则。
 */
@ccclass("MineGameHud")
export class MineGameHud extends Component {
    /** 显示剩余可插旗数量的文本，例如 "010"。 */
    @property(Label)
    public remainingMineLabel: Label = null;

    /** 显示本局已用秒数的文本，例如 "000"。 */
    @property(Label)
    public timerLabel: Label = null;

    /** 显示准备中、进行中、胜利或失败的文本。 */
    @property(Label)
    public stateLabel: Label = null;

    /** 点击后重新开始当前难度的按钮。 */
    @property(Button)
    public restartButton: Button = null;

    /** 本局累计经过的完整秒数。 */
    private elapsedSeconds = 0;

    /** 不满一秒的时间累计值，避免每一帧都刷新 Label。 */
    private elapsedRemainder = 0;

    /** 只有对局真正开始后才允许计时。 */
    private isTimerRunning = false;

    /** MineGameScreen 注册的重开回调。 */
    private restartHandler: MineGameRestartHandler = null;

    /** 组件启用时绑定按钮事件。 */
    protected onEnable(): void {
        const restartButtonNode = this.restartButton?.node;
        restartButtonNode?.on(Button.EventType.CLICK, this.handleRestartClick, this);
    }

    /** 组件停用时解除按钮事件，避免销毁阶段访问已经失效的子节点。 */
    protected onDisable(): void {
        const restartButtonNode = this.restartButton?.node;
        restartButtonNode?.off(Button.EventType.CLICK, this.handleRestartClick, this);
    }

    /**
     * 重置 HUD，供 MineGameScreen 在创建新局或重开时调用。
     * 棋盘仍处于 Ready 状态，所以计时会归零且尚不开始。
     */
    public reset(remainingMineCount: number): void {
        this.elapsedSeconds = 0;
        this.elapsedRemainder = 0;
        this.isTimerRunning = false;
        this.renderRemainingMineCount(remainingMineCount);
        this.renderElapsedSeconds();
        this.renderState(MineGameState.Ready);
    }

    /** 根据一次规则操作的最终状态刷新 HUD，并决定计时是否继续。 */
    public updateGameInfo(remainingMineCount: number, gameState: MineGameState): void {
        this.renderRemainingMineCount(remainingMineCount);
        this.renderState(gameState);

        if (gameState === MineGameState.Playing) {
            this.isTimerRunning = true;
            return;
        }

        // Ready、Won 和 Lost 都不应该继续累计游戏时间。
        this.isTimerRunning = false;
    }

    /** 设置重开操作的处理者。传入 null 可解除绑定。 */
    public setRestartHandler(handler: MineGameRestartHandler): void {
        this.restartHandler = handler;
    }

    /** 每帧累计时间，但只在经过完整一秒时才刷新显示。 */
    protected update(deltaTime: number): void {
        if (!this.isTimerRunning) {
            return;
        }

        this.elapsedRemainder += deltaTime;
        const newlyElapsedSeconds = Math.floor(this.elapsedRemainder);
        if (newlyElapsedSeconds === 0) {
            return;
        }

        this.elapsedSeconds += newlyElapsedSeconds;
        this.elapsedRemainder -= newlyElapsedSeconds;
        this.renderElapsedSeconds();
    }

    /** 将 HUD 数字统一显示为至少三位，便于玩家快速扫读。 */
    private renderRemainingMineCount(remainingMineCount: number): void {
        if (this.remainingMineLabel !== null) {
            this.remainingMineLabel.string = this.formatCounter(remainingMineCount);
        }
    }

    private renderElapsedSeconds(): void {
        if (this.timerLabel !== null) {
            this.timerLabel.string = this.formatCounter(this.elapsedSeconds);
        }
    }

    /** 将规则层状态翻译为面向玩家的简短文案。 */
    private renderState(gameState: MineGameState): void {
        if (this.stateLabel === null) {
            return;
        }

        switch (gameState) {
            case MineGameState.Ready:
                this.stateLabel.string = "准备开始";
                break;
            case MineGameState.Playing:
                this.stateLabel.string = "进行中";
                break;
            case MineGameState.Won:
                this.stateLabel.string = "胜利";
                break;
            case MineGameState.Lost:
                this.stateLabel.string = "失败";
                break;
        }
    }

    /** 计数器不截断，超过三位时自然扩展显示。 */
    private formatCounter(value: number): string {
        return Math.max(0, Math.floor(value)).toString().padStart(3, "0");
    }

    /** HUD 不自行重开，只将按钮操作交回 MineGameScreen。 */
    private readonly handleRestartClick = (): void => {
        this.restartHandler?.();
    };
}
