import { _decorator, Component, instantiate, Node, Prefab, UITransform } from "cc";
import { MineActionResult } from "../../game/minesweeper/model/MineActionResult";
import { MineCell } from "../../game/minesweeper/model/MineCell";
import { MineCellInputHandler, MineCellView } from "./MineCellView";
const { ccclass, property } = _decorator;

/** MineBoardView 从规则层读取指定坐标格子数据的函数。 */
export type MineCellProvider = (row: number, col: number) => Readonly<MineCell>;

/**
 * 扫雷棋盘的 Cocos 容器组件。
 * 它负责创建和刷新 MineCellView，不处理开格、插旗或胜负规则。
 */
@ccclass("MineBoardView")
export class MineBoardView extends Component {
    /** 每个棋盘位置都将实例化这个格子预制体。 */
    @property(Prefab)
    public cellPrefab: Prefab | null = null;

    /** 相邻格子边缘之间的间距，单位为设计分辨率像素。 */
    @property
    public cellSpacing = 2;

    /** 已创建的格子视图，key 格式为 "row:col"。 */
    private readonly cellViews = new Map<string, MineCellView>();

    /** 当前棋盘尺寸，用于全量刷新和安全清理。 */
    private rowCount = 0;
    private colCount = 0;

    /**
     * 创建一张新棋盘，并为每个格子注册相同的输入上报回调。
     * 传入的 cellProvider 通常来自 MineGameController.getCell。
     */
    public build(
        rowCount: number,
        colCount: number,
        cellProvider: MineCellProvider,
        inputHandler: MineCellInputHandler,
    ): void {
        this.clear();

        if (this.cellPrefab === null) {
            console.error("[MineBoardView] cellPrefab has not been assigned in the Inspector.");
            return;
        }

        this.rowCount = rowCount;
        this.colCount = colCount;

        let cellWidth = 0;
        let cellHeight = 0;

        for (let row = 0; row < rowCount; row++) {
            for (let col = 0; col < colCount; col++) {
                const cellNode = instantiate(this.cellPrefab);
                const cellTransform = cellNode.getComponent(UITransform);
                const cellView = cellNode.getComponent(MineCellView);

                if (cellTransform === null || cellView === null) {
                    console.error("[MineBoardView] MineCell.prefab requires UITransform and MineCellView components.");
                    cellNode.destroy();
                    continue;
                }

                // 所有格子来自同一个预制体，因此首次读取的尺寸可用于整张棋盘布局。
                if (cellWidth === 0 || cellHeight === 0) {
                    cellWidth = cellTransform.contentSize.width;
                    cellHeight = cellTransform.contentSize.height;
                }

                cellNode.parent = this.node;
                cellNode.setPosition(this.getCellPositionX(col, colCount, cellWidth), this.getCellPositionY(row, rowCount, cellHeight));

                cellView.setCoordinates(row, col);
                cellView.setInputHandler(inputHandler);
                cellView.render(cellProvider(row, col));
                this.cellViews.set(this.getCellKey(row, col), cellView);
            }
        }

        this.resizeBoard(rowCount, colCount, cellWidth, cellHeight);
    }

    /** 根据规则层最新数据重新绘制全部格子。 */
    public renderAll(cellProvider: MineCellProvider): void {
        for (let row = 0; row < this.rowCount; row++) {
            for (let col = 0; col < this.colCount; col++) {
                this.renderCell(cellProvider(row, col));
            }
        }
    }

    /** 根据一次规则操作的结果，仅刷新变化格子与失败特殊状态。 */
    public applyActionResult(result: MineActionResult): void {
        for (const cell of result.changedCells) {
            this.renderCell(cell);
        }

        for (const cell of result.revealedMines) {
            this.getCellView(cell.row, cell.col)?.showRevealedMine();
        }

        for (const cell of result.wrongFlags) {
            this.getCellView(cell.row, cell.col)?.showWrongFlag();
        }
    }

    /** 销毁由本组件创建的所有格子，并恢复为空棋盘状态。 */
    public clear(): void {
        for (const cellView of this.cellViews.values()) {
            cellView.node.destroy();
        }

        this.cellViews.clear();
        this.rowCount = 0;
        this.colCount = 0;
    }

    private renderCell(cell: Readonly<MineCell>): void {
        this.getCellView(cell.row, cell.col)?.render(cell);
    }

    /** 计算指定列的本地 X 坐标，使棋盘始终以自身原点居中。 */
    private getCellPositionX(col: number, colCount: number, cellWidth: number): number {
        const boardWidth = colCount * cellWidth + (colCount - 1) * this.cellSpacing;
        return -boardWidth / 2 + cellWidth / 2 + col * (cellWidth + this.cellSpacing);
    }

    /** 计算指定行的本地 Y 坐标，使第 0 行显示在棋盘最上方。 */
    private getCellPositionY(row: number, rowCount: number, cellHeight: number): number {
        const boardHeight = rowCount * cellHeight + (rowCount - 1) * this.cellSpacing;
        return boardHeight / 2 - cellHeight / 2 - row * (cellHeight + this.cellSpacing);
    }

    /** 将容器尺寸调整到棋盘实际占用的范围，方便上层布局。 */
    private resizeBoard(rowCount: number, colCount: number, cellWidth: number, cellHeight: number): void {
        const boardTransform = this.getComponent(UITransform);
        if (boardTransform === null) {
            console.error("[MineBoardView] The board node requires a UITransform component.");
            return;
        }

        const boardWidth = colCount * cellWidth + (colCount - 1) * this.cellSpacing;
        const boardHeight = rowCount * cellHeight + (rowCount - 1) * this.cellSpacing;
        boardTransform.setContentSize(boardWidth, boardHeight);
    }

    private getCellView(row: number, col: number): MineCellView | undefined {
        return this.cellViews.get(this.getCellKey(row, col));
    }

    private getCellKey(row: number, col: number): string {
        return `${row}:${col}`;
    }
}
