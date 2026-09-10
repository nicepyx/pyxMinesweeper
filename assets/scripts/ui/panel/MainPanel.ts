import { _decorator, Button, Component, Node } from "cc";
import { GameId } from "../../app/navigation/GameId";
const { ccclass, property } = _decorator;

export type GameSelectHandler = (gameId: GameId) => void;

@ccclass("MainPanel")
export class MainPanel extends Component {
    @property(Button)
    GameBtn1: Button = null;
    private selectHandler: GameSelectHandler = null;
    onLoad() {
        this.GameBtn1.node.on(Button.EventType.CLICK, this.handleMinesweeperClick, this);
    }
    onDestroy() {
        this.GameBtn1.node.off(Button.EventType.CLICK, this.handleMinesweeperClick, this);
    }

    public setSelectHandler(handler: GameSelectHandler) {
        this.selectHandler = handler;
    }
    private readonly handleMinesweeperClick = (): void => {
        this.selectHandler?.(GameId.Minesweeper);
    };
}
