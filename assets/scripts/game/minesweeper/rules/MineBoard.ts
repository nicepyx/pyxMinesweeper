import { MineCell, MineCellState } from "../model/MineCell";
import { MineActionResult } from "../model/MineActionResult";
import { MineGameConfig } from "../model/MineGameConfig";
import { MineGameState } from "../model/MineGameState";

interface MinePosition {
    /** 行坐标，从 0 开始。 */
    row: number;
    /** 列坐标，从 0 开始。 */
    col: number;
}

/**
 * 扫雷棋盘的规则对象。
 * 它管理格子数据、布雷和开格规则，但不处理 Cocos 节点或界面显示。
 */
export class MineBoard {
    /** 二维棋盘：cells[row][col] 对应一个 MineCell。 */
    private cells: MineCell[][];

    /** 是否已完成首次布雷 */
    private minesPlaced = false;

    /** 当前插旗数，用于显示剩余雷数并限制旗帜数量。 */
    private flagCount = 0;

    /**当前这局扫雷的状态 */
    private gameState = MineGameState.Ready;

    /**
     * 创建一局尚未布雷的棋盘。
     * 布雷会放到第一次开格时执行，以保证首点安全。
     */
    public constructor(
        private readonly config: MineGameConfig,
        private readonly random: () => number = Math.random,
    ) {
        this.validateConfig();
        this.cells = this.createEmptyCells();
    }

    /** 根据配置创建所有初始为未打开、未布雷的格子。 */
    private createEmptyCells(): MineCell[][] {
        const cells: MineCell[][] = [];

        // 外层循环逐行创建二维棋盘。
        for (let row = 0; row < this.config.rows; row++) {
            const currentRow: MineCell[] = [];

            // 内层循环为当前行创建每一列的初始格子。
            for (let col = 0; col < this.config.cols; col++) {
                currentRow.push({
                    row,
                    col,
                    hasMine: false,
                    adjacentMineCount: 0,
                    state: MineCellState.Covered,
                });
            }
            cells.push(currentRow);
        }
        return cells;
    }

    /**
     * 读取指定坐标的格子。
     * Readonly 防止调用者绕过 MineBoard，直接改写棋盘规则数据。
     */
    public getCell(row: number, col: number): Readonly<MineCell> {
        this.validatePosition(row, col);
        return this.cells[row][col];
    }

    /**获取当前游戏状态，供Controller决定是否继续接收玩家操作 */
    public getGameState(): MineGameState {
        return this.gameState;
    }

    /** 获取棋盘行数，供 BoardView 创建格子节点。 */
    public getRowCount(): number {
        return this.config.rows;
    }

    /** 获取棋盘列数，供 BoardView 创建格子节点。 */
    public getColCount(): number {
        return this.config.cols;
    }

    /** 获取当前剩余可插旗数量。 */
    public getRemainingMineCount(): number {
        return this.config.mineCount - this.flagCount;
    }

    /**
     * 尝试打开一个格子
     */
    public open(row: number, col: number): MineActionResult {
        this.validatePosition(row, col);
        const cell = this.cells[row][col];

        if (this.isGameFinished() || cell.state !== MineCellState.Covered) {
            return this.createActionResult();
        }

        if (!this.minesPlaced) {
            this.placeMinesAfterFirstOpen(row, col);
            this.gameState = MineGameState.Playing;
        }

        if (cell.hasMine) {
            return this.finishLoss(cell);
        }

        const openedCells = this.openSafeArea(cell);
        this.updateWinState();

        return this.createActionResult(openedCells, openedCells);
    }

    /** 切换一个未打开格子的旗帜状态。 */
    public toggleFlag(row: number, col: number): MineActionResult {
        this.validatePosition(row, col);
        const cell = this.cells[row][col];

        if (this.isGameFinished() || cell.state === MineCellState.Opened) {
            return this.createActionResult();
        }

        if (cell.state === MineCellState.Covered) {
            if (this.flagCount >= this.config.mineCount) {
                return this.createActionResult();
            }

            cell.state = MineCellState.Flagged;
            this.flagCount++;
        } else {
            cell.state = MineCellState.Covered;
            this.flagCount--;
        }

        return this.createActionResult([], [cell]);
    }

    /**
     * 对已打开数字格执行和弦点击。
     * 当周围旗帜数等于数字时，打开其余未插旗邻格。
     */
    public chordOpen(row: number, col: number): MineActionResult {
        this.validatePosition(row, col);
        const cell = this.cells[row][col];

        if (this.isGameFinished() || cell.state !== MineCellState.Opened || cell.adjacentMineCount === 0) {
            return this.createActionResult();
        }

        const neighbors = this.getNeighbors(row, col);
        const flagCount = neighbors.filter((neighbor) => neighbor.state === MineCellState.Flagged).length;

        if (flagCount !== cell.adjacentMineCount) {
            return this.createActionResult();
        }

        const openedCells: MineCell[] = [];
        for (const neighbor of neighbors) {
            if (neighbor.state !== MineCellState.Covered) {
                continue;
            }

            if (neighbor.hasMine) {
                return this.finishLoss(neighbor, openedCells);
            }

            openedCells.push(...this.openSafeArea(neighbor));
        }

        this.updateWinState();
        return this.createActionResult(openedCells, openedCells);
    }

    /** 将当前棋盘恢复为尚未布雷的新局。 */
    public reset(): void {
        this.cells = this.createEmptyCells();
        this.minesPlaced = false;
        this.flagCount = 0;
        this.gameState = MineGameState.Ready;
    }

    /**
     * 打开一个安全格，若它周围没有雷，则连锁展开相邻安全格
     */
    private openSafeArea(startCell: MineCell): MineCell[] {
        const openedCells: MineCell[] = [];
        const cellsToOpen: MineCell[] = [startCell];
        let currentIndex = 0;

        //使用索引推进队列，避免shift()每次都重新移动数组元素
        while (currentIndex < cellsToOpen.length) {
            const currentCell = cellsToOpen[currentIndex];
            currentIndex++;
            //已处理，插旗或有雷的格子都不应在这里打开
            if (currentCell.state !== MineCellState.Covered || currentCell.hasMine) {
                continue;
            }
            currentCell.state = MineCellState.Opened;
            openedCells.push(currentCell);

            //数字格只打开自身，不继续扩散
            if (currentCell.adjacentMineCount > 0) {
                continue;
            }
            //只有0格才把周围安全格加入待处理队列
            for (const neighbor of this.getNeighbors(currentCell.row, currentCell.col)) {
                if (neighbor.state === MineCellState.Covered && !neighbor.hasMine) {
                    cellsToOpen.push(neighbor);
                }
            }
        }
        return openedCells;
    }

    /** 检查所有安全格是否已打开，并在满足时结束为胜利。 */
    private updateWinState(): void {
        const hasCoveredSafeCell = this.cells.some((row) =>
            row.some((cell) => !cell.hasMine && cell.state !== MineCellState.Opened),
        );

        if (!hasCoveredSafeCell) {
            this.gameState = MineGameState.Won;
        }
    }

    /** 结束本局并整理失败界面需要显示的雷格和错误旗帜。 */
    private finishLoss(explodedCell: MineCell, openedCells: readonly MineCell[] = []): MineActionResult {
        explodedCell.state = MineCellState.Opened;
        this.gameState = MineGameState.Lost;

        const revealedMines: MineCell[] = [];
        const wrongFlags: MineCell[] = [];

        for (const row of this.cells) {
            for (const cell of row) {
                if (cell.hasMine && cell !== explodedCell) {
                    revealedMines.push(cell);
                }

                if (!cell.hasMine && cell.state === MineCellState.Flagged) {
                    wrongFlags.push(cell);
                }
            }
        }

        return this.createActionResult(
            openedCells,
            [...openedCells, explodedCell],
            explodedCell,
            revealedMines,
            wrongFlags,
        );
    }

    /** 构造统一的操作结果，避免每个公开操作重复组装字段。 */
    private createActionResult(
        openedCells: readonly MineCell[] = [],
        changedCells: readonly MineCell[] = [],
        explodedCell: MineCell | null = null,
        revealedMines: readonly MineCell[] = [],
        wrongFlags: readonly MineCell[] = [],
    ): MineActionResult {
        return {
            openedCells,
            changedCells,
            gameState: this.gameState,
            explodedCell,
            revealedMines,
            wrongFlags,
        };
    }

    /** 判断本局是否已经胜利或失败。 */
    private isGameFinished(): boolean {
        return this.gameState === MineGameState.Won || this.gameState === MineGameState.Lost;
    }

    /**
     * 获取指定格子九宫格内有效邻格
     */
    private getNeighbors(row: number, col: number): MineCell[] {
        const neighbors: MineCell[] = [];
        for (let rowOffset = -1; rowOffset <= 1; rowOffset++) {
            for (let colOffset = -1; colOffset <= 1; colOffset++) {
                if (rowOffset === 0 && colOffset === 0) {
                    continue;
                }
                const neighborRow = row + rowOffset;
                const neighborCol = col + colOffset;

                const isInsideBoard =
                    neighborRow >= 0 &&
                    neighborRow < this.config.rows &&
                    neighborCol >= 0 &&
                    neighborCol < this.config.cols;

                if (isInsideBoard) {
                    neighbors.push(this.cells[neighborRow][neighborCol]);
                }
            }
        }
        return neighbors;
    }

    /**
     * 在首次点击后布雷
     */
    private placeMinesAfterFirstOpen(firstRow: number, firstCol: number): void {
        const candidates: MinePosition[] = [];
        for (let row = 0; row < this.config.rows; row++) {
            for (let col = 0; col < this.config.cols; col++) {
                const isInSafeArea = Math.abs(row - firstRow) <= 1 && Math.abs(col - firstCol) <= 1;

                if (!isInSafeArea) {
                    candidates.push({ row, col });
                }
            }
        }

        if (candidates.length < this.config.mineCount) {
            throw new Error(`雷太多了，无法保证首点九宫格安全`);
        }

        for (let mineIndex = 0; mineIndex < this.config.mineCount; mineIndex++) {
            const randomValue = this.random();
            if (randomValue < 0 || randomValue >= 1) {
                throw new Error("随机数必须大于等于 0 且小于 1。");
            }

            const randomIndex = Math.floor(randomValue * candidates.length);
            const position = candidates.splice(randomIndex, 1)[0];

            this.cells[position.row][position.col].hasMine = true;
        }
        this.calculateAdjacentMineCounts();
        this.minesPlaced = true;
    }

    /** 确保行列和雷数能组成一局至少有一个安全格的棋盘。 */
    private validateConfig(): void {
        const cellCount = this.config.rows * this.config.cols;
        const maxFirstSafeAreaCount = Math.min(this.config.rows, 3) * Math.min(this.config.cols, 3);
        if (
            !Number.isInteger(this.config.rows) ||
            !Number.isInteger(this.config.cols) ||
            !Number.isInteger(this.config.mineCount) ||
            this.config.rows <= 0 ||
            this.config.cols <= 0 ||
            this.config.mineCount < 0 ||
            this.config.mineCount > cellCount - maxFirstSafeAreaCount
        ) {
            throw new Error(`配置错误`);
        }
    }

    /**
     * 根据已布置的雷，计算每个格子周围八格中的雷数量
     */
    private calculateAdjacentMineCounts(): void {
        for (let row = 0; row < this.config.rows; row++) {
            for (let col = 0; col < this.config.cols; col++) {
                const cell = this.cells[row][col];
                cell.adjacentMineCount = this.getNeighbors(row, col).filter((neighbor) => neighbor.hasMine).length;
            }
        }
    }

    /** 确保访问坐标没有超出棋盘边界。 */
    private validatePosition(row: number, col: number): void {
        if (row < 0 || row >= this.config.rows || col < 0 || col >= this.config.cols) {
            throw new Error(`格子位置不可用:(${row},${col})`);
        }
    }
}
