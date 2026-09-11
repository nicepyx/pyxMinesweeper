import { _decorator, Component } from "cc";
import { MineActionResult } from "../../game/minesweeper/model/MineActionResult";
import { MineCellState } from "../../game/minesweeper/model/MineCell";
import { MineGameConfig } from "../../game/minesweeper/model/MineGameConfig";
import { MineGameController } from "../../game/minesweeper/controller/MineGameController";
import { MineBoardView } from "../components/MineBoardView";
import { MineCellInputHandler, MineCellInputType } from "../components/MineCellView";
import { MineGameHud } from "../components/MineGameHud";
const { ccclass, property } = _decorator;

/**
 * 扫雷游戏界面的协调组件。
 * 它连接 MineGameController 与 MineBoardView，不在这里实现扫雷规则。
 */
@ccclass("MineGameScreen")
export class MineGameScreen extends Component {
    /** 承载 MineCell 实例的棋盘视图组件。 */
    @property(MineBoardView)
    public boardView: MineBoardView = null;

    /** 显示剩余雷数、计时、状态和重开按钮的顶部 HUD。 */
    @property(MineGameHud)
    public gameHud: MineGameHud = null;

    /** 初始难度的行数。以后难度选择界面会通过 startNewGame 传入其他配置。 */
    @property
    public initialRows = 9;

    /** 初始难度的列数。 */
    @property
    public initialCols = 9;

    /** 初始难度的雷数。 */
    @property
    public initialMineCount = 10;

    /** 当前界面持有的纯规则控制器。 */
    private controller: MineGameController = null;

    /**
     * 动态实例化入口预制体时，嵌套 Prefab 的组件引用可能没有写入外层序列化字段。
     * Inspector 已绑定时保留原值，否则从当前入口节点的子树中自动查找。
     */
    protected onLoad(): void {
        if (this.boardView === null) {
            this.boardView = this.node.getComponentInChildren(MineBoardView);
        }

        if (this.gameHud === null) {
            this.gameHud = this.node.getComponentInChildren(MineGameHud);
        }
    }

    /** 场景启动时创建默认难度的一局扫雷。 */
    protected start(): void {
        this.gameHud?.setRestartHandler(this.handleRestartRequest);
        this.startNewGame();
    }

    /**
     * 创建指定难度的新局，并重新构建对应尺寸的棋盘视图。
     * 不传参数时使用 Inspector 中配置的初始难度。
     */
    public startNewGame(config: MineGameConfig = this.getInitialConfig()): void {
        if (this.boardView === null) {
            console.error("[MineGameScreen] MineBoardView was not found in the game prefab.");
            return;
        }

        if (this.controller === null) {
            this.controller = new MineGameController(config);
        } else {
            this.controller.startNewGame(config);
        }

        this.boardView.build(
            this.controller.getRowCount(),
            this.controller.getColCount(),
            (row, col) => this.requireController().getCell(row, col),
            this.handleCellInput,
        );

        this.gameHud?.reset(this.controller.getRemainingMineCount());
    }

    /** 使用当前难度重开，并将所有格子恢复为覆盖状态。 */
    public resetCurrentGame(): void {
        if (this.controller === null || this.boardView === null) {
            return;
        }

        this.controller.resetGame();
        this.boardView.renderAll((row, col) => this.requireController().getCell(row, col));
        this.gameHud?.reset(this.controller.getRemainingMineCount());
    }

    /** 处理格子上报的主输入与次输入。 */
    private readonly handleCellInput: MineCellInputHandler = (row, col, inputType) => {
        const controller = this.requireController();
        const result = this.resolveCellInput(controller, row, col, inputType);
        this.applyActionResult(result);
    };

    /** 通过箭头函数保留 Screen 实例上下文，供 HUD 的按钮回调安全调用。 */
    private readonly handleRestartRequest = (): void => {
        this.resetCurrentGame();
    };

    /**
     * Primary 输入在已打开数字格上表示和弦点击，其他情况下表示普通开格。
     * Secondary 输入始终表示插旗或取消插旗。
     */
    private resolveCellInput(
        controller: MineGameController,
        row: number,
        col: number,
        inputType: MineCellInputType,
    ): MineActionResult {
        if (inputType === MineCellInputType.Secondary) {
            return controller.toggleCellFlag(row, col);
        }

        const cell = controller.getCell(row, col);
        if (cell.state === MineCellState.Opened) {
            return controller.chordOpenCell(row, col);
        }

        return controller.openCell(row, col);
    }

    /** 将规则层返回的增量变化交给棋盘视图刷新。 */
    private applyActionResult(result: MineActionResult): void {
        this.boardView?.applyActionResult(result);
        this.gameHud?.updateGameInfo(this.requireController().getRemainingMineCount(), result.gameState);

        // 胜负后的结算弹窗、音效和存档会在后续模块中接入。
    }

    /** 从 Inspector 数值构造默认难度配置。 */
    private getInitialConfig(): MineGameConfig {
        return {
            rows: this.initialRows,
            cols: this.initialCols,
            mineCount: this.initialMineCount,
        };
    }

    /** Screen 未完成初始化时，阻止输入回调继续操作。 */
    private requireController(): MineGameController {
        if (this.controller === null) {
            throw new Error("[MineGameScreen] The controller has not been initialized.");
        }

        return this.controller;
    }
}
