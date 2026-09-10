import { _decorator, Component, Node, ProgressBar } from "cc";
const { ccclass, property } = _decorator;

@ccclass("LoadingPanel")
export class LoadingPanel extends Component {
    @property(ProgressBar)
    public loadingProgress: ProgressBar = null;

    public reset() {
        this.setProgress(0);
    }

    public setProgress(value: number) {
        this.loadingProgress.progress = Math.min(1, Math.max(0, value));
    }
    start() {}

    update(deltaTime: number) {}
}
