import { MineActionResult } from "../model/MineActionResult";
import { MineCell } from "../model/MineCell";
import { BEGINNER_CONFIG, MineGameConfig } from "../model/MineGameConfig";
import { MineGameState } from "../model/MineGameState";
import { MineBoard } from "../rules/MineBoard";

/**
 * 扫雷玩法的流程控制器。
 * 它接收 UI 操作并转发给 MineBoard，但不依赖 Cocos 节点或界面组件。
 */
export class MineGameController {
    /** 当前对局使用的难度配置。 */
    private currentConfig: MineGameConfig;

    /** 当前对局的规则棋盘。 */
    private board: MineBoard;

    public constructor(
        initialConfig: MineGameConfig = BEGINNER_CONFIG,
        private readonly random: () => number = Math.random,
    ) {
        this.currentConfig = this.copyConfig(initialConfig);
        this.board = this.createBoard();
    }

    /** 使用指定难度创建一局全新的扫雷棋盘。 */
    public startNewGame(config: MineGameConfig = this.currentConfig): void {
        this.currentConfig = this.copyConfig(config);
        this.board = this.createBoard();
    }

    /** 使用当前难度重新开始，不改变难度设置。 */
    public resetGame(): void {
        this.board.reset();
    }

    /** 处理玩家的开格操作。 */
    public openCell(row: number, col: number): MineActionResult {
        return this.board.open(row, col);
    }

    /** 处理玩家的插旗或取消插旗操作。 */
    public toggleCellFlag(row: number, col: number): MineActionResult {
        return this.board.toggleFlag(row, col);
    }

    /** 处理玩家对已打开数字格的和弦点击。 */
    public chordOpenCell(row: number, col: number): MineActionResult {
        return this.board.chordOpen(row, col);
    }

    /** 读取一个格子的当前规则状态。 */
    public getCell(row: number, col: number): Readonly<MineCell> {
        return this.board.getCell(row, col);
    }

    /** 获取当前棋盘行数，供 UI 创建格子节点。 */
    public getRowCount(): number {
        return this.board.getRowCount();
    }

    /** 获取当前棋盘列数，供 UI 创建格子节点。 */
    public getColCount(): number {
        return this.board.getColCount();
    }

    /** 获取当前显示在计数器上的剩余旗帜数量。 */
    public getRemainingMineCount(): number {
        return this.board.getRemainingMineCount();
    }

    /** 获取当前对局状态，供 UI 判断是否显示结算界面。 */
    public getGameState(): MineGameState {
        return this.board.getGameState();
    }

    /** 返回当前难度的副本，防止调用方修改 Controller 内部配置。 */
    public getCurrentConfig(): Readonly<MineGameConfig> {
        return this.copyConfig(this.currentConfig);
    }

    /** 根据当前配置和随机数来源创建规则棋盘。 */
    private createBoard(): MineBoard {
        return new MineBoard(this.currentConfig, this.random);
    }

    /** 复制配置，避免同一对象被多个模块共享并被意外改写。 */
    private copyConfig(config: MineGameConfig): MineGameConfig {
        return {
            rows: config.rows,
            cols: config.cols,
            mineCount: config.mineCount,
        };
    }
}
