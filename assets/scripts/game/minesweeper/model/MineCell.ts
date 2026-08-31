/** 玩家视角下，一个格子可能处于的状态。 */
export enum MineCellState {
    /** 未打开，玩家可以继续开格或插旗。 */
    Covered = "covered",
    /** 玩家认为此处有雷，因此标记旗帜。 */
    Flagged = "flagged",
    /** 已打开，会显示周围雷数或触发踩雷结果。 */
    Opened = "opened",
}

/** 扫雷棋盘中单个格子的完整规则数据。 */
export interface MineCell {
    /** 格子所在行 */
    row: number;
    /** 格子所在列 */
    col: number;
    /** 是否埋雷。游戏进行中不应直接交给 UI 显示。 */
    hasMine: boolean;
    /** 周围八个相邻格中的雷数量。 */
    adjacentMineCount: number;
    /** 玩家当前能看到的格子状态。 */
    state: MineCellState;
}
