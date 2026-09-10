import { _decorator, Component, Node, ProgressBar, SpriteFrame, UITransform } from "cc";
const { ccclass, property } = _decorator;

@ccclass("LoadingScene")
export class LoadingScene extends Component {
    @property(Node)
    public UILayer: Node = null;
    @property(Node)
    public GameLayer: Node = null;
    @property(Node)
    public Load: Node = null;
    @property(Node)
    public bg: Node = null;
    @property(ProgressBar)
    public loadingProgress: ProgressBar = null;

    start(): void {}
}
