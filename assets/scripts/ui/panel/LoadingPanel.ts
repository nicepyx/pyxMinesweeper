import { _decorator, Component, ProgressBar } from "cc";
const { ccclass, property } = _decorator;

/**
 * 从主界面进入具体玩法时显示的运行期加载界面。
 * 它来自 app_init Bundle，与 LoadingScene 中自带的 Load 节点相互独立。
 */
@ccclass("LoadingPanel")
export class LoadingPanel extends Component {
    /** 表现玩法 Bundle 及入口预制体加载进度的进度条。 */
    @property(ProgressBar)
    public loadingProgress: ProgressBar = null;

    /** 每次显示前将进度恢复到起点。 */
    public reset(): void {
        this.setProgress(0);
    }

    /** 更新显示进度；越界值会被限制到 0～1。 */
    public setProgress(value: number): void {
        if (this.loadingProgress === null) {
            console.error("[LoadingPanel] loadingProgress has not been assigned in the Inspector.");
            return;
        }

        this.loadingProgress.progress = Math.min(1, Math.max(0, value));
    }
}
