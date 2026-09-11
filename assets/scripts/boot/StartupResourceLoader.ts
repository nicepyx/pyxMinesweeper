import { assetManager, AssetManager, Prefab } from "cc";

/** 启动资源加载进度回调，progress 的有效范围为 0～1。 */
export type StartupAssetProgressHandler = (progress: number) => void;

/** StartupResourceLoader 完成加载后交给 LoadingScene 的资源。 */
export interface StartupResourceResult {
    /** 已加载的 app_init Bundle。 */
    readonly appInitBundle: AssetManager.Bundle;

    /** 玩家进入应用后首先看到的主界面预制体。 */
    readonly mainPanelPrefab: Prefab;

    /** 从主界面进入玩法时显示的加载界面预制体。 */
    readonly loadingPanelPrefab: Prefab;
}

/**
 * 加载进入 MainPanel 前必须准备好的 Cocos 资源。
 * app_init/prefabs 中的全部预制体都属于启动必需资源。
 */
export class StartupResourceLoader {
    /** Cocos 编辑器中为 assets/app_init 配置的 Bundle 名称。 */
    private static readonly bundleName = "app_init";

    /** app_init Bundle 中存放启动预制体的目录。 */
    private static readonly prefabDirectory = "prefabs";

    private static readonly mainPanelName = "MainPanel";
    private static readonly loadingPanelName = "LoadingPanel";

    /** Bundle 清单加载在资源分支总进度中占 10%。 */
    private static readonly bundleLoadWeight = 0.1;

    /** 加载 app_init Bundle 以及其中的全部启动预制体。 */
    public async load(progressHandler: StartupAssetProgressHandler): Promise<StartupResourceResult> {
        progressHandler(0);

        const appInitBundle = await this.loadBundle(StartupResourceLoader.bundleName);
        progressHandler(StartupResourceLoader.bundleLoadWeight);

        const prefabs = await this.loadPrefabs(appInitBundle, progressHandler);
        const prefabMap = this.createPrefabMap(prefabs);

        const mainPanelPrefab = this.requirePrefab(prefabMap, StartupResourceLoader.mainPanelName);
        const loadingPanelPrefab = this.requirePrefab(prefabMap, StartupResourceLoader.loadingPanelName);

        progressHandler(1);
        return { appInitBundle, mainPanelPrefab, loadingPanelPrefab };
    }

    /** 将 Cocos 的 loadBundle 回调接口包装成可以 await 的 Promise。 */
    private loadBundle(bundleName: string): Promise<AssetManager.Bundle> {
        return new Promise((resolve, reject) => {
            assetManager.loadBundle(bundleName, (error, bundle) => {
                if (error) {
                    reject(error);
                    return;
                }

                if (!bundle) {
                    reject(new Error(`[StartupResourceLoader] Bundle "${bundleName}" is empty.`));
                    return;
                }

                resolve(bundle);
            });
        });
    }

    /** 加载 prefabs 目录中的全部预制体及其依赖资源。 */
    private loadPrefabs(bundle: AssetManager.Bundle, progressHandler: StartupAssetProgressHandler): Promise<Prefab[]> {
        return new Promise((resolve, reject) => {
            bundle.loadDir(
                StartupResourceLoader.prefabDirectory,
                Prefab,
                (finished, total) => {
                    const prefabProgress = total > 0 ? finished / total : 0;
                    const totalProgress =
                        StartupResourceLoader.bundleLoadWeight +
                        prefabProgress * (1 - StartupResourceLoader.bundleLoadWeight);

                    progressHandler(totalProgress);
                },
                (error, prefabs) => {
                    if (error) {
                        reject(error);
                        return;
                    }

                    resolve(prefabs);
                },
            );
        });
    }

    /** 使用预制体名称建立索引，并阻止同名预制体造成不确定结果。 */
    private createPrefabMap(prefabs: readonly Prefab[]): ReadonlyMap<string, Prefab> {
        const prefabMap = new Map<string, Prefab>();

        for (const prefab of prefabs) {
            if (prefabMap.has(prefab.name)) {
                throw new Error(`[StartupResourceLoader] Duplicate prefab name "${prefab.name}".`);
            }

            prefabMap.set(prefab.name, prefab);
        }

        return prefabMap;
    }

    /** 读取启动流程必需的预制体；缺失时立即终止启动。 */
    private requirePrefab(prefabMap: ReadonlyMap<string, Prefab>, prefabName: string): Prefab {
        const prefab = prefabMap.get(prefabName);
        if (!prefab) {
            throw new Error(`[StartupResourceLoader] Required prefab "${prefabName}" is missing.`);
        }

        return prefab;
    }
}
