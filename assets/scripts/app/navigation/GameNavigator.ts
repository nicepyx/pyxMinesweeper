import { instantiate, isValid, Node, Prefab } from "cc";
import { LoadingPanel } from "../../ui/panel/LoadingPanel";
import { MainPanel } from "../../ui/panel/MainPanel";
import { GameBundleLoader } from "./GameBundleLoader";
import { GameId } from "./GameId";

/**
 * 应用页面与玩法入口之间的导航协调器。
 * 它负责界面切换和节点挂载，实际资源加载交给 GameBundleLoader。
 */
export class GameNavigator {
    /** UILayer 中当前显示的常规面板，目前为 MainPanel。 */
    private currentPanel: Node = null;

    /** GameLayer 中当前运行的玩法入口节点。 */
    private currentGame: Node = null;

    /** 覆盖在 UILayer 顶部的运行期 LoadingPanel 节点。 */
    private loadingPanelNode: Node = null;

    /** 负责按 GameId 加载玩法 Bundle 和入口预制体。 */
    private readonly gameBundleLoader = new GameBundleLoader();

    /** 阻止玩家连续点击产生多个并行导航流程。 */
    private isLoadingGame = false;

    /** 防止场景销毁后异步加载结果继续操作节点。 */
    private isDestroyed = false;

    /**
     * @param uiLayer 应用 UI 的挂载层。
     * @param gameLayer 玩法入口实例的挂载层。
     * @param loadingPanelPrefab app_init 阶段已经加载完成的运行期加载界面。
     */
    public constructor(
        private readonly uiLayer: Node,
        private readonly gameLayer: Node,
        private readonly loadingPanelPrefab: Prefab,
    ) {}

    /** 创建并显示玩法选择主界面，同时清理之前的面板和玩法。 */
    public showMainPanel(mainPanelPrefab: Prefab): void {
        this.closeCurrentPanel();
        this.closeCurrentGame();

        const mainPanelNode = instantiate(mainPanelPrefab);
        const mainPanel = mainPanelNode.getComponent(MainPanel);

        if (mainPanel === null) {
            mainPanelNode.destroy();
            throw new Error("[GameNavigator] MainPanel component is missing");
        }

        mainPanel.setSelectHandler(this.handleGameSelected);

        this.currentPanel = mainPanelNode;
        this.currentPanel.parent = this.uiLayer;
    }

    /** 结束导航生命周期，并清理由本对象创建的全部节点。 */
    public destroy(): void {
        this.isDestroyed = true;
        this.closeLoadingPanel();
        this.closeCurrentPanel();
        this.closeCurrentGame();
    }

    /** MainPanel 只上报 GameId，具体进入流程由导航层发起。 */
    private readonly handleGameSelected = (gameId: GameId): void => {
        void this.openGame(gameId);
    };

    /** 显示 LoadingPanel，等待玩法资源完成后再切换 MainPanel。 */
    private async openGame(gameId: GameId): Promise<void> {
        if (this.isLoadingGame || this.isDestroyed) {
            return;
        }

        this.isLoadingGame = true;

        try {
            const loadingPanel = this.showLoadingPanel();
            const gameResources = await this.gameBundleLoader.load(gameId, (progress) => {
                if (!this.isDestroyed && isValid(loadingPanel, true)) {
                    loadingPanel.setProgress(progress);
                }
            });

            // 场景可能在异步加载期间销毁，此时不能再创建玩法节点。
            if (this.isDestroyed) {
                return;
            }

            const gameNode = instantiate(gameResources.entryPrefab);

            this.closeCurrentPanel();
            this.closeCurrentGame();

            this.currentGame = gameNode;
            this.currentGame.parent = this.gameLayer;
        } catch (error) {
            console.error(`[GameNavigator] Failed to open game "${gameId}":`, error);
        } finally {
            this.closeLoadingPanel();
            this.isLoadingGame = false;
        }
    }

    /** LoadingPanel 独立覆盖在当前界面上，加载失败时 MainPanel 仍可继续使用。 */
    private showLoadingPanel(): LoadingPanel {
        this.closeLoadingPanel();

        const loadingPanelNode = instantiate(this.loadingPanelPrefab);
        const loadingPanel = loadingPanelNode.getComponent(LoadingPanel);

        if (loadingPanel === null) {
            loadingPanelNode.destroy();
            throw new Error("[GameNavigator] LoadingPanel component is missing.");
        }

        loadingPanel.reset();
        this.loadingPanelNode = loadingPanelNode;
        this.loadingPanelNode.parent = this.uiLayer;
        return loadingPanel;
    }

    /** 关闭运行期加载界面；严格有效性检查可避免重复销毁警告。 */
    private closeLoadingPanel(): void {
        if (isValid(this.loadingPanelNode, true)) {
            this.loadingPanelNode.destroy();
        }

        this.loadingPanelNode = null;
    }

    /** 关闭 UILayer 中的当前常规面板。 */
    private closeCurrentPanel(): void {
        if (isValid(this.currentPanel, true)) {
            this.currentPanel.destroy();
        }

        this.currentPanel = null;
    }

    /** 关闭 GameLayer 中的当前玩法入口。 */
    private closeCurrentGame(): void {
        if (isValid(this.currentGame, true)) {
            this.currentGame.destroy();
        }

        this.currentGame = null;
    }
}
