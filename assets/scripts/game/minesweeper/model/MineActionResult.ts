import { MineCell } from "./MineCell";
import { MineGameState } from "./MineGameState";

/** 一次玩家操作产生的规则结果，供 Controller 和 UI 消费。 */
export interface MineActionResult {
    /** 本次新打开的安全格。 */
    readonly openedCells: readonly Readonly<MineCell>[];

    /** 本次实际改变了状态的格子，例如开格、插旗或取消旗帜。 */
    readonly changedCells: readonly Readonly<MineCell>[];

    /** 操作结束后的游戏状态。 */
    readonly gameState: MineGameState;

    /** 踩雷时被打开的雷格；正常操作时为 null。 */
    readonly explodedCell: Readonly<MineCell> | null;

    /** 失败后 UI 应显示的其他雷格，不包含 explodedCell。 */
    readonly revealedMines: readonly Readonly<MineCell>[];

    /** 失败后 UI 应标记为错误的旗帜格。 */
    readonly wrongFlags: readonly Readonly<MineCell>[];
}
