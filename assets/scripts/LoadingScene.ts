import { _decorator, Component, Node, SpriteFrame, UITransform } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('LoadingScene')
export class LoadingScene extends Component {
    @property({ tooltip: '' })
    public debugMode = false;


    start(): void {

    }
}



