/**
 * 一局扫雷当前所处的阶段
 */

export enum MineGameState {
    /**已创建棋盘，但玩家尚未第一次点击 */
    Ready = "ready",
    /**已完成布雷，玩家可以继续操作 */
    Playing = "playing",
    /**所有非雷格已打开 */
    Won = "won",
    /**玩家打开了一个雷格 */
    Lost = "lost",
}
