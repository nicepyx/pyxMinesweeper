/**
 * 应用内玩法的稳定标识。
 * UI、导航和 Bundle 配置通过 GameId 协作，避免直接传递显示名称或资源路径。
 */
export enum GameId {
    /** 扫雷玩法，同时对应默认 Bundle 名 minesweeper。 */
    Minesweeper = "minesweeper",
    /** 赛车玩法，同时对应默认 Bundle 名 superRacers。 */
    SuperRacers = "superRacers",
}
