import { _decorator, Component, Node, ProgressBar } from "cc";
import { StartupProgress } from "./boot/StartupProgress";
import { StartupResourceLoader } from "./boot/StartupResourceLoader";
import { AppInitializer } from "./boot/AppInitializer";
import { GameNavigator } from "./app/navigation/GameNavigator";
const { ccclass, property } = _decorator;

/**
 * 应用的最小启动场景组件。
 * 它并行执行 app_init 资源加载和 AppInitializer，完成后交由 GameNavigator 显示 MainPanel。
 */
@ccclass("LoadingScene")
export class LoadingScene extends Component {
    /** 承载 MainPanel、LoadingPanel 等应用 UI 的节点。 */
    @property(Node)
    public UILayer: Node = null;

    /** 承载动态加载玩法入口实例的节点。 */
    @property(Node)
    public GameLayer: Node = null;

    /** 启动场景自带的加载界面；它不是运行期使用的 LoadingPanel。 */
    @property(Node)
    public Load: Node = null;

    /** Load 节点中的启动背景，保留为场景绑定引用。 */
    @property(Node)
    public bg: Node = null;

    /** 同时表现资源加载与应用初始化的综合进度条。 */
    @property(ProgressBar)
    public loadingProgress: ProgressBar = null;

    /** 启动完成后负责页面切换和玩法进入流程的导航对象。 */
    private gameNavigator: GameNavigator = null;

    /** 场景首次运行时启动异步初始化流程。 */
    protected start(): void {
        void this.runLoading();
    }

    /** 并行执行资源加载和应用初始化，两条分支全部完成后才进入 MainPanel。 */
    private async runLoading(): Promise<void> {
        const startupProgress = new StartupProgress((progress) => {
            this.loadingProgress.progress = progress;
        });

        const resourceLoader = new StartupResourceLoader();

        const appInitializer = new AppInitializer([]);
        startupProgress.reset();
        try {
            // 两条分支独立上报进度，由 StartupProgress 按权重合并。
            const [resourceResult] = await Promise.all([
                resourceLoader.load((progress) => {
                    startupProgress.setAssetProgress(progress);
                }),
                appInitializer.initialize((progress, _taskName) => {
                    startupProgress.setInitializerProgress(progress);
                }),
            ]);
            this.gameNavigator = new GameNavigator(
                this.UILayer,
                this.GameLayer,
                resourceResult.loadingPanelPrefab,
            );
            this.gameNavigator.showMainPanel(resourceResult.mainPanelPrefab);

            // MainPanel 已准备完毕，最后再关闭场景内的启动加载节点。
            this.Load.active = false;
        } catch (error) {
            console.error("[LoadingScene] Startup failed:", error);
        }
    }

    /** 场景销毁时终止导航生命周期并清理其动态创建的节点。 */
    protected onDestroy(): void {
        this.gameNavigator?.destroy();
        this.gameNavigator = null;
    }
}
