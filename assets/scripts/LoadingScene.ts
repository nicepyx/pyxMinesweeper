import { _decorator, Component, Node, SpriteFrame, UITransform } from 'cc';
import { ArrowPuzzleGame } from './arrow-puzzle/ArrowPuzzleGame';
import { MineSweeperGame } from './minesweeper/MineSweeperGame';
const { ccclass, property } = _decorator;

@ccclass('LoadingScene')
export class LoadingScene extends Component {
    @property({ tooltip: 'Enables board and hint-analysis diagnostics in the console.' })
    public debugMode = false;


    @property([SpriteFrame])
    public minesweeperFrames: SpriteFrame[] = [];

    start(): void {
        const controllerNode = new Node('MineSweeperGame');
        controllerNode.active = false;
        controllerNode.parent = this.node;
        const canvasSize = this.node.getComponent(UITransform)?.contentSize;
        controllerNode.addComponent(UITransform).setContentSize(canvasSize?.width ?? 1280, canvasSize?.height ?? 720);
        const game = controllerNode.addComponent(MineSweeperGame);
        game.debugMode = this.debugMode;
        game.setVisualFrames(this.minesweeperFrames);
        controllerNode.active = true;
    }
}



