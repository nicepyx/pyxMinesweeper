import { _decorator, Button, Component, Node } from "cc";
import { GameId } from "../../app/navigation/GameId";
const { ccclass, property } = _decorator;

/** 主界面向导航层上报玩法选择的回调。 */
export type GameSelectHandler = (gameId: GameId) => void;

/**
 * 首屏玩法选择界面。
 * 本组件只把按钮操作转换为 GameId，不负责加载 Bundle 或实例化玩法。
 */
@ccclass("MainPanel")
export class MainPanel extends Component {
    /** 当前指向扫雷玩法的入口按钮。 */
    @property(Button)
    GameBtn1: Button = null;

    /** 当前指向赛车玩法的入口按钮。 */
    @property(Button)
    GameBtn2: Button = null;

    /** 由 GameNavigator 注入的玩法选择处理函数。 */
    private selectHandler: GameSelectHandler = null;

    /** 界面启用时开始监听按钮点击。 */
    protected onEnable(): void {
        this.GameBtn1.node.on(Button.EventType.CLICK, this.handleMinesweeperClick, this);
        this.GameBtn2.node.on(Button.EventType.CLICK, this.handleSuperRacersClick, this);
    }

    /** 界面停用或销毁前对称解除按钮监听。 */
    protected onDisable(): void {
        this.GameBtn1.node.off(Button.EventType.CLICK, this.handleMinesweeperClick, this);
        this.GameBtn2.node.off(Button.EventType.CLICK, this.handleSuperRacersClick, this);
    }

    /** 注册玩法选择处理函数，由导航层决定后续页面切换。 */
    public setSelectHandler(handler: GameSelectHandler): void {
        this.selectHandler = handler;
    }

    /** 将扫雷按钮点击转换为稳定的 GameId。 */
    private readonly handleMinesweeperClick = (): void => {
        this.selectHandler?.(GameId.Minesweeper);
    };

    /** 将赛车按钮点击转换为稳定的 GameId。 */
    private readonly handleSuperRacersClick = (): void => {
        this.selectHandler?.(GameId.SuperRacers);
    };
}
