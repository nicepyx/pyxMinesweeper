/** 创建一局扫雷棋盘所需的固定参数。 */
export interface MineGameConfig {
    /** 棋盘行数。 */
    rows: number;
    /** 棋盘列数。 */
    cols: number;
    /** 此局棋盘中需要放置的雷数量。 */
    mineCount: number;
}

/** 初级难度：9 x 9 棋盘，共 10 个雷。 */
export const BEGINNER_CONFIG: MineGameConfig = {
    rows: 9,
    cols: 9,
    mineCount: 10,
};
