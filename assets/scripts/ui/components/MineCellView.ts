import { _decorator, Color, Component, EventMouse, EventTouch, Label, Node, Sprite, SpriteFrame } from "cc";
import { MineCell, MineCellState } from "../../game/minesweeper/model/MineCell";
const { ccclass, property } = _decorator;

/** 格子视图向上层报告的玩家输入类型。 */
export enum MineCellInputType {
    Primary = "primary",
    Secondary = "secondary",
}

/** MineBoardView 注册的输入回调。 */
export type MineCellInputHandler = (row: number, col: number, inputType: MineCellInputType) => void;

/**
 * 单个扫雷格子的 Cocos 显示组件。
 * 它只负责图片、数字和输入事件；开格与插旗规则由 MineGameController 处理。
 */
@ccclass("MineCellView")
export class MineCellView extends Component {
    /** 经典扫雷数字颜色。数组下标与相邻地雷数保持一致。 */
    private static readonly mineCountColors: readonly Color[] = [
        new Color(255, 255, 255), // 0：不显示数字。
        new Color(0, 0, 255), // 1：蓝色。
        new Color(0, 128, 0), // 2：绿色。
        new Color(255, 0, 0), // 3：红色。
        new Color(0, 0, 128), // 4：深蓝色。
        new Color(128, 0, 0), // 5：栗红色。
        new Color(0, 128, 128), // 6：青绿色。
        new Color(0, 0, 0), // 7：黑色。
        new Color(128, 128, 128), // 8：灰色。
    ];

    /** 用于显示覆盖格、旗帜和雷等图片的 Sprite。 */
    @property(Sprite)
    public cellSprite: Sprite = null;

    /** 用于显示已打开安全格数字的 Label。 */
    @property(Label)
    public numberLabel: Label = null;

    @property(SpriteFrame)
    /** 普通覆盖格图片。 */
    public coveredFrame: SpriteFrame = null;

    @property(SpriteFrame)
    /** 玩家按住覆盖格时显示的反馈图片。 */
    public pressedFrame: SpriteFrame = null;

    @property(SpriteFrame)
    /** 安全格被打开后的底图。数字由 numberLabel 显示。 */
    public openedFrame: SpriteFrame = null;

    @property(SpriteFrame)
    /** 已插旗格的图片。 */
    public flagFrame: SpriteFrame = null;

    @property(SpriteFrame)
    /** 失败结算时，未被踩中的雷格图片。 */
    public mineFrame: SpriteFrame = null;

    @property(SpriteFrame)
    /** 玩家实际踩中的雷格图片。 */
    public explodedFrame: SpriteFrame = null;

    @property(SpriteFrame)
    /** 失败结算时，插在安全格上的错误旗帜图片。 */
    public wrongFlagFrame: SpriteFrame = null;

    /** 移动端长按多久视为插旗，而不是普通开格。单位：秒。 */
    private static readonly longPressDuration = 0.45;

    /** 此预制体实例在棋盘中代表的行、列坐标。 */
    private row = -1;
    private col = -1;

    /** 最近一次用于刷新显示的规则格子数据。 */
    private currentCell: Readonly<MineCell> = null;

    /** 上层 MineBoardView 设置的输入回调。 */
    private inputHandler: MineCellInputHandler = null;

    /** 当前是否正在显示按下反馈。 */
    private isPressed = false;

    /** 本次触摸是否已经触发长按插旗，防止松手时再次开格。 */
    private longPressTriggered = false;

    /** 注册鼠标与触摸事件。预制体销毁时会在 onDestroy 中对称移除。 */
    protected onLoad(): void {
        this.node.on(Node.EventType.MOUSE_DOWN, this.onMouseDown, this);
        this.node.on(Node.EventType.MOUSE_UP, this.onMouseUp, this);
        this.node.on(Node.EventType.MOUSE_LEAVE, this.onPointerCancel, this);
        this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.on(Node.EventType.TOUCH_CANCEL, this.onPointerCancel, this);
    }

    protected onDestroy(): void {
        this.cancelLongPress();
        this.node.off(Node.EventType.MOUSE_DOWN, this.onMouseDown, this);
        this.node.off(Node.EventType.MOUSE_UP, this.onMouseUp, this);
        this.node.off(Node.EventType.MOUSE_LEAVE, this.onPointerCancel, this);
        this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.off(Node.EventType.TOUCH_CANCEL, this.onPointerCancel, this);
    }

    /** 设置这个预制体实例代表的棋盘坐标。 */
    public setCoordinates(row: number, col: number): void {
        this.row = row;
        this.col = col;
    }

    /** 注册输入回调。传入 null 可解除绑定。 */
    public setInputHandler(handler: MineCellInputHandler): void {
        this.inputHandler = handler;
    }

    /** 使用最新规则数据刷新格子的常规显示。 */
    public render(cell: Readonly<MineCell>): void {
        this.currentCell = cell;
        this.row = cell.row;
        this.col = cell.col;
        this.isPressed = false;
        this.cancelLongPress();
        this.renderCurrentCell();
    }

    /** 失败结算时显示未踩中的雷。 */
    public showRevealedMine(): void {
        this.hideNumber();
        this.setSpriteFrame(this.mineFrame, "mineFrame");
    }

    /** 失败结算时显示插错旗帜。 */
    public showWrongFlag(): void {
        this.hideNumber();
        this.setSpriteFrame(this.wrongFlagFrame, "wrongFlagFrame");
    }

    private readonly triggerLongPress = (): void => {
        // 长按过程中格子可能已被其他操作刷新，因此再次确认它仍可插旗。
        if (!this.isCoveredCell()) {
            return;
        }

        this.longPressTriggered = true;
        this.setPressed(false);
        this.emitInput(MineCellInputType.Secondary);
    };

    private onMouseDown(event: EventMouse): void {
        // 右键只用于插旗，不显示“左键按下”的开格反馈。
        if (event.getButton() === EventMouse.BUTTON_LEFT) {
            this.setPressed(true);
        }
    }

    private onMouseUp(event: EventMouse): void {
        if (event.getButton() === EventMouse.BUTTON_RIGHT) {
            this.setPressed(false);
            this.emitInput(MineCellInputType.Secondary);
            return;
        }

        if (event.getButton() === EventMouse.BUTTON_LEFT) {
            this.setPressed(false);
            this.emitInput(MineCellInputType.Primary);
        }
    }

    private onTouchStart(_event: EventTouch): void {
        // 已打开或插旗的格子不能启动长按插旗计时。
        if (!this.isCoveredCell()) {
            return;
        }

        this.longPressTriggered = false;
        this.setPressed(true);
        this.scheduleOnce(this.triggerLongPress, MineCellView.longPressDuration);
    }

    private onTouchEnd(_event: EventTouch): void {
        // 长按已插旗时，松手不能再额外触发一次普通开格。
        const wasLongPress = this.longPressTriggered;
        this.cancelLongPress();
        this.setPressed(false);

        if (!wasLongPress) {
            this.emitInput(MineCellInputType.Primary);
        }
    }

    private onPointerCancel(): void {
        // 指针移出或触摸被取消时，只恢复显示，不执行任何游戏操作。
        this.cancelLongPress();
        this.setPressed(false);
    }

    /** 按当前规则状态选择常规图片与数字。 */
    private renderCurrentCell(): void {
        const cell = this.currentCell;
        if (cell === null) {
            return;
        }

        if (cell.state === MineCellState.Covered) {
            this.hideNumber();
            this.setSpriteFrame(this.isPressed ? this.pressedFrame : this.coveredFrame, "coveredFrame");
            return;
        }

        if (cell.state === MineCellState.Flagged) {
            this.hideNumber();
            this.setSpriteFrame(this.flagFrame, "flagFrame");
            return;
        }

        if (cell.hasMine) {
            this.hideNumber();
            this.setSpriteFrame(this.explodedFrame, "explodedFrame");
            return;
        }

        this.setSpriteFrame(this.openedFrame, "openedFrame");
        this.renderMineCount(cell.adjacentMineCount);
    }

    private renderMineCount(adjacentMineCount: number): void {
        if (this.numberLabel === null) {
            return;
        }

        // 零格不显示 "0"；它只显示打开后的底图。
        const shouldShowNumber = adjacentMineCount > 0;
        this.numberLabel.node.active = shouldShowNumber;
        this.numberLabel.string = shouldShowNumber ? adjacentMineCount.toString() : "";
        this.numberLabel.color = MineCellView.mineCountColors[adjacentMineCount] ?? Color.WHITE;
    }

    private hideNumber(): void {
        if (this.numberLabel !== null) {
            this.numberLabel.node.active = false;
            this.numberLabel.string = "";
            this.numberLabel.color = Color.WHITE;
        }
    }

    private setPressed(isPressed: boolean): void {
        // 只有覆盖格允许显示按下反馈，旗帜和已打开格保持原样。
        if (!this.isCoveredCell()) {
            return;
        }

        this.isPressed = isPressed;
        this.renderCurrentCell();
    }

    private isCoveredCell(): boolean {
        return this.currentCell !== null && this.currentCell.state === MineCellState.Covered;
    }

    private emitInput(inputType: MineCellInputType): void {
        if (this.row < 0 || this.col < 0) {
            console.error("[MineCellView] The cell coordinates have not been assigned.");
            return;
        }

        // MineCellView 只上报用户意图；上层再决定调用开格、插旗还是和弦点击。
        this.inputHandler?.(this.row, this.col, inputType);
    }

    private cancelLongPress(): void {
        // scheduleOnce 与 unschedule 传入同一个函数引用，才能正确取消计时。
        this.unschedule(this.triggerLongPress);
    }

    private setSpriteFrame(frame: SpriteFrame, propertyName: string): void {
        if (this.cellSprite === null) {
            console.error("[MineCellView] cellSprite has not been assigned in the Inspector.");
            return;
        }

        if (frame === null) {
            console.error(`[MineCellView] ${propertyName} has not been assigned in the Inspector.`);
            return;
        }

        this.cellSprite.spriteFrame = frame;
    }
}
